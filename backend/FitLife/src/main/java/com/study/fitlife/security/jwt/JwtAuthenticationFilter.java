
package com.study.fitlife.security.jwt;

import java.io.IOException;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import io.jsonwebtoken.JwtException;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private static final Logger logger =
            LoggerFactory.getLogger(JwtAuthenticationFilter.class);

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserDetailsService userDetailsService;

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {

        String authorizationHeader =
                request.getHeader("Authorization");

        String token = null;
        String email = null;

        logger.debug("========== JWT DEBUG ==========");
        logger.debug("Request URL: {}", request.getRequestURI());
        logger.debug("Authorization header exists: {}",
                authorizationHeader != null);

        // Extract JWT
        if (authorizationHeader != null
                && authorizationHeader.startsWith("Bearer ")) {

            token = authorizationHeader.substring(7);

            try {
                email = jwtUtil.extractEmail(token);

                logger.debug("JWT email extracted successfully: {}", email);

            } catch (JwtException | IllegalArgumentException e) {

                logger.warn("JWT validation failed: {}", e.getMessage());
            }
        }

        // Authenticate user
        if (email != null
                && SecurityContextHolder.getContext().getAuthentication() == null) {

            try {

                UserDetails userDetails =
                        userDetailsService.loadUserByUsername(email);

                if (!userDetails.isEnabled()) {

                    logger.warn("Login blocked: Account is disabled");

                } else if (jwtUtil.isTokenValid(
                        token,
                        userDetails.getUsername())) {

                    UsernamePasswordAuthenticationToken authentication =
                            new UsernamePasswordAuthenticationToken(
                                    userDetails,
                                    null,
                                    userDetails.getAuthorities()
                            );

                    authentication.setDetails(
                            new WebAuthenticationDetailsSource()
                                    .buildDetails(request)
                    );

                    SecurityContextHolder.getContext()
                            .setAuthentication(authentication);

                    logger.info("JWT AUTHENTICATED SUCCESSFULLY");
                    logger.info("Authenticated user: {}", email);
                    logger.info("Authorities: {}",
                            userDetails.getAuthorities());

                } else {

                    logger.warn("JWT is not valid for user: {}", email);
                }

            } catch (UsernameNotFoundException e) {

                logger.warn("JWT user not found: {}", email);

            } catch (JwtException | IllegalArgumentException e) {

                logger.warn("JWT verification error: {}", e.getMessage());
            }
        }

        filterChain.doFilter(request, response);
    }
}
