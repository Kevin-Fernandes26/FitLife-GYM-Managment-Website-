package com.study.fitlife.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import com.study.fitlife.dtos.ForgotPasswordRequest;
import com.study.fitlife.dtos.ResetPasswordRequest;

import com.study.fitlife.dtos.LoginRequest;
import com.study.fitlife.dtos.LoginResponse;
import com.study.fitlife.dtos.RegisterRequest;
import com.study.fitlife.services.AuthService;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public String register(
            @Valid @RequestBody RegisterRequest request) {

        return authService.register(request);
    }

    @PostMapping("/login")
    public LoginResponse login(
            @RequestBody LoginRequest request) {

        return authService.login(request);
    }

    @PostMapping("/logout/{userId}")
    public String logout(
            @PathVariable Long userId) {

        authService.logout(userId);

        return "Logout email sent successfully";
    }
    
    @PostMapping("/forgot-password")
    public String forgotPassword(
            @RequestBody ForgotPasswordRequest request) {

        return authService.forgotPassword(request);
    }


    @PostMapping("/reset-password")
    public String resetPassword(
            @RequestBody ResetPasswordRequest request) {

        return authService.resetPassword(request);
    }
}
