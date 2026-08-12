package com.study.fitlife.dtos;

import com.study.fitlife.enums.FitnessLevel;
import com.study.fitlife.enums.Gender;
import com.study.fitlife.enums.Goal;
import com.study.fitlife.enums.Role;

import lombok.Data;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

@Data
public class RegisterRequest {

    private String firstName;

    private String lastName;

    private String email;

    private String password;

    private String phone;

    @NotNull(message = "Age is required")
    @Min(value = 12, message = "Age must be at least 12")
    @Max(value = 100, message = "Age must not exceed 100")
    private Integer age;

    private Double height;

    private Double weight;

    private Gender gender;

    private FitnessLevel fitnessLevel;

    private Goal goal;

    private Role role;

}
