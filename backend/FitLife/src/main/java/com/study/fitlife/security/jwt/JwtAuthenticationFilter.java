package com.study.fitlife.security.jwt;

import java.io.IOException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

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

        String authorizationHeader = request.getHeader("Authorization");

        String token = null;
        String email = null;

        // Check whether JWT exists in Authorization header
        if (authorizationHeader != null
                && authorizationHeader.startsWith("Bearer ")) {

            token = authorizationHeader.substring(7);

            try {
                email = jwtUtil.extractEmail(token);
                System.out.println("JWT Email: " + email);
            } catch (Exception e) {
                // Invalid or expired token
                email = null;
            }
        }

        // Authenticate only if user is not already authenticated
        if (email != null
                && SecurityContextHolder.getContext().getAuthentication() == null) {

            UserDetails userDetails =
                    userDetailsService.loadUserByUsername(email);
            System.out.println("Loaded User: " + userDetails.getUsername());
            System.out.println("Authorities: " + userDetails.getAuthorities());

            if (jwtUtil.isTokenValid(token, userDetails.getUsername())) {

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
                
                System.out.println("Token Valid: " + jwtUtil.isTokenValid(token, userDetails.getUsername()));

                SecurityContextHolder.getContext()
                        .setAuthentication(authentication);
                System.out.println("AUTH SUCCESS");
                System.out.println("AUTH OBJECT: " +
                        SecurityContextHolder.getContext().getAuthentication());

                System.out.println("IS AUTHENTICATED: " +
                        SecurityContextHolder.getContext().getAuthentication().isAuthenticated());
            }
        }

        System.out.println("BEFORE CONTROLLER: " + request.getRequestURI());

        filterChain.doFilter(request, response);

        System.out.println("AFTER CONTROLLER: " + request.getRequestURI()
                + " | STATUS: " + response.getStatus());
    }
}