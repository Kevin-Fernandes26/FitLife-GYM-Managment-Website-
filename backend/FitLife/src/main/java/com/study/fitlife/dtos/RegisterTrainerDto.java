package com.study.fitlife.dtos;

import com.study.fitlife.enums.Specialization;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RegisterTrainerDto {

    private String firstName;
    private String lastName;
    private String email;
    private String password;
    private String phone;

    @NotNull(message = "Age is required")
    @Min(value = 12, message = "Age must be at least 12")
    @Max(value = 100, message = "Age must not exceed 100")
    private Integer age;

    private Specialization specialization;
    private Integer yearsOfExperience;
    private String qualification;
    private String bio;
}
