package com.study.fitlife.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    private final String FROM_EMAIL = "fitlife2264@gmail.com";

    private void sendEmail(String to, String subject, String text) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setFrom(FROM_EMAIL);
        message.setTo(to);
        message.setSubject(subject);
        message.setText(text);

        mailSender.send(message);
    }

    // Registration
    public void sendWelcomeEmail(
            String to,
            String firstName) {

        sendEmail(
                to,
                "Welcome to FitLife",
                "Hello " + firstName + ",\n\n" +
                "Welcome to FitLife!\n\n" +
                "Your account has been successfully created.\n\n" +
                "Start your fitness journey with FitLife today.\n\n" +
                "Regards,\n" +
                "FitLife Team"
        );
    }

    // Login
    public void sendLoginEmail(
            String to,
            String firstName) {

        sendEmail(
                to,
                "New Login to Your FitLife Account",
                "Hello " + firstName + ",\n\n" +
                "Your FitLife account was just used to log in.\n\n" +
                "If this was you, no action is required.\n\n" +
                "If you do not recognize this login, please secure your account.\n\n" +
                "Regards,\n" +
                "FitLife Team"
        );
    }

    // Logout
    public void sendLogoutEmail(
            String to,
            String firstName) {

        sendEmail(
                to,
                "You Have Logged Out of FitLife",
                "Hello " + firstName + ",\n\n" +
                "Your FitLife session has been logged out successfully.\n\n" +
                "Thank you for using FitLife.\n\n" +
                "Regards,\n" +
                "FitLife Team"
        );
    }

    // Membership purchase
    public void sendMembershipPurchaseEmail(
            String to,
            String firstName,
            String planName) {

        sendEmail(
                to,
                "FitLife Membership Activated",
                "Hello " + firstName + ",\n\n" +
                "Your FitLife membership has been successfully activated.\n\n" +
                "Membership Plan: " + planName + "\n\n" +
                "You can now access the features included in your membership.\n\n" +
                "Thank you for choosing FitLife!\n\n" +
                "Regards,\n" +
                "FitLife Team"
        );
    }

    // Membership update
    public void sendMembershipUpdateEmail(
            String to,
            String firstName,
            String planName) {

        sendEmail(
                to,
                "FitLife Membership Updated",
                "Hello " + firstName + ",\n\n" +
                "Your FitLife membership has been updated.\n\n" +
                "New Membership Plan: " + planName + "\n\n" +
                "Your account now has access to the features included in this plan.\n\n" +
                "Regards,\n" +
                "FitLife Team"
        );
    }

    // Workout assignment
    public void sendWorkoutAssignmentEmail(
            String to,
            String firstName,
            String workoutName) {

        sendEmail(
                to,
                "New Workout Assigned - FitLife",
                "Hello " + firstName + ",\n\n" +
                "A new workout has been assigned to your FitLife account.\n\n" +
                "Workout: " + workoutName + "\n\n" +
                "Log in to FitLife to view your workout details.\n\n" +
                "Regards,\n" +
                "FitLife Team"
        );
    }
    
    public void sendPasswordResetEmail(
            String to,
            String firstName,
            String token) {

        String resetLink =
                "http://localhost:5173/reset-password?token="
                        + token;

        sendEmail(
                to,
                "Reset Your FitLife Password",
                "Hello " + firstName + ",\n\n" +
                "We received a request to reset your FitLife password.\n\n" +
                "Click the link below to create a new password:\n\n" +
                resetLink + "\n\n" +
                "This link will expire in 15 minutes.\n\n" +
                "If you did not request a password reset, you can safely ignore this email.\n\n" +
                "Regards,\n" +
                "FitLife Team"
        );
    }
}