package com.study.fitlife.services;

import com.study.fitlife.dtos.ForgotPasswordRequest;
import com.study.fitlife.dtos.LoginRequest;
import com.study.fitlife.dtos.LoginResponse;
import com.study.fitlife.dtos.RegisterRequest;
import com.study.fitlife.dtos.ResetPasswordRequest;

public interface AuthService {

    String register(RegisterRequest request);

    LoginResponse login(LoginRequest request);

    void logout(Long userId);

    String forgotPassword(ForgotPasswordRequest request);

    String resetPassword(ResetPasswordRequest request);
}