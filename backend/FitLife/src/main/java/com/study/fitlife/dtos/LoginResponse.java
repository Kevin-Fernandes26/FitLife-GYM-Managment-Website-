package com.study.fitlife.dtos;

import com.study.fitlife.enums.Role;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class LoginResponse {

    private String token;

    private String message;

    private Long userId;

    private String firstName;

    private Role role;
}