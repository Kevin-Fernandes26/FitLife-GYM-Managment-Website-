package com.study.fitlife.dtos;

import com.study.fitlife.enums.Specialization;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RegisterTrainerDto {

    private String firstName;
    private String lastName;
    private String email;
    private String password;
    private String phone;

    private Specialization specialization;
    private Integer yearsOfExperience;
    private String qualification;
    private String bio;
}