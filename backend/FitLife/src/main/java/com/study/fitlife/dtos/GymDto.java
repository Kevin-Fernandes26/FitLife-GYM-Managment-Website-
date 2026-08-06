package com.study.fitlife.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class GymDto {

    private Long id;
    private String gymName;
    private String ownerName;
    private String address;
    private String city;
    private String phone;
    private String email;
    private String openingTime;
    private String closingTime;
    private String description;
}