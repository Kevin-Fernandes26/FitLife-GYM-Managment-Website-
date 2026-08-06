package com.study.fitlife.dtos;

import com.study.fitlife.enums.FitnessLevel;
import com.study.fitlife.enums.Gender;
import com.study.fitlife.enums.Goal;
import com.study.fitlife.enums.Role;

import lombok.Data;

@Data
public class RegisterRequest {

    private String firstName;

    private String lastName;

    private String email;

    private String password;

    private String phone;

    private Integer age;

    private Double height;

    private Double weight;

    private Gender gender;

    private FitnessLevel fitnessLevel;

    private Goal goal;

    private Role role;

}