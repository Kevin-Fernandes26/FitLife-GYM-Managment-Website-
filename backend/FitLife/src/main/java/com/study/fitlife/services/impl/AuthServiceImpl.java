package com.study.fitlife.services.impl;

import java.time.LocalDateTime;
import java.util.UUID;

import com.study.fitlife.dtos.ForgotPasswordRequest;
import com.study.fitlife.dtos.ResetPasswordRequest;
import com.study.fitlife.entities.PasswordResetToken;
import com.study.fitlife.repositories.PasswordResetTokenRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.study.fitlife.dtos.LoginRequest;
import com.study.fitlife.dtos.LoginResponse;
import com.study.fitlife.dtos.RegisterRequest;
import com.study.fitlife.entities.User;
import com.study.fitlife.repositories.UserRepository;
import com.study.fitlife.security.jwt.JwtUtil;
import com.study.fitlife.services.AuthService;
import com.study.fitlife.enums.Role;
import com.study.fitlife.services.EmailService;

@Service
public class AuthServiceImpl implements AuthService {
	
	@Autowired
	private PasswordResetTokenRepository passwordResetTokenRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private EmailService emailService;

    @Override
    public String register(RegisterRequest request) {

        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            return "Email already exists!";
        }

        User user = new User();

        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setEmail(request.getEmail());
        user.setPassword(
                passwordEncoder.encode(request.getPassword())
        );
        user.setPhone(request.getPhone());
        user.setAge(request.getAge());
        user.setHeight(request.getHeight());
        user.setWeight(request.getWeight());
        user.setGender(request.getGender());
        user.setFitnessLevel(request.getFitnessLevel());
        user.setGoal(request.getGoal());
        user.setRole(Role.USER);

        userRepository.save(user);

        // Registration email
        emailService.sendWelcomeEmail(
                user.getEmail(),
                user.getFirstName()
        );

        return "User Registered Successfully";
    }

    @Override
    public LoginResponse login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.UNAUTHORIZED,
                                "Invalid Email or Password"
                        )
                );

        if (Boolean.FALSE.equals(user.getActive())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "This account is inactive.");
        }

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword())) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Invalid Email or Password"
            );
        }

        String token = jwtUtil.generateToken(user.getEmail());

     // Login email - don't block authentication if email fails
        try {
            emailService.sendLoginEmail(
                    user.getEmail(),
                    user.getFirstName()
            );
        } catch (Exception e) {
            System.err.println("Login email failed: " + e.getMessage());
        }

        return new LoginResponse(
                token,
                "Login Successful",
                user.getId(),
                user.getFirstName(),
                user.getRole()
        );
    }

    @Override
    public void logout(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "User not found"
                        )
                );

        emailService.sendLogoutEmail(
                user.getEmail(),
                user.getFirstName()
        );
    }   // <-- THIS WAS MISSING


    @Override
    public String forgotPassword(ForgotPasswordRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElse(null);

            // Do not reveal whether an email exists.
            if (user == null) {
                return "If the email is registered, a password reset link has been sent.";
            }

            // Delete any previous reset tokens for this user.
            passwordResetTokenRepository.deleteByUserId(user.getId());

            // Generate secure random token.
            String token = UUID.randomUUID().toString();

            PasswordResetToken resetToken = new PasswordResetToken();

            resetToken.setToken(token);
            resetToken.setUser(user);

            // Token expires after 15 minutes.
            resetToken.setExpiryDate(
                    LocalDateTime.now().plusMinutes(15)
            );

            passwordResetTokenRepository.save(resetToken);

            emailService.sendPasswordResetEmail(
                    user.getEmail(),
                    user.getFirstName(),
                    token
            );

            return "If the email is registered, a password reset link has been sent.";
        }


        @Override
        public String resetPassword(ResetPasswordRequest request) {

            PasswordResetToken resetToken =
                    passwordResetTokenRepository
                            .findByToken(request.getToken())
                            .orElseThrow(() ->
                                    new ResponseStatusException(
                                            HttpStatus.BAD_REQUEST,
                                            "Invalid or expired reset link"
                                    )
                            );

            if (resetToken.getExpiryDate()
                    .isBefore(LocalDateTime.now())) {

                passwordResetTokenRepository.delete(resetToken);

                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Reset link has expired"
                );
            }

            if (request.getNewPassword() == null ||
                    request.getNewPassword().length() < 6) {

                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Password must be at least 6 characters"
                );
            }

            User user = resetToken.getUser();

            user.setPassword(
                    passwordEncoder.encode(
                            request.getNewPassword()
                    )
            );

            userRepository.save(user);

            // Make the token single-use.
            passwordResetTokenRepository.delete(resetToken);

            return "Password reset successfully";
        
   
       
    }
}
