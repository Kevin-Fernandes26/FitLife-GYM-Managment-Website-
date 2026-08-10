package com.study.fitlife.dtos;

import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SubscriptionDto {

    private Long id;
    private Long userId;
    private Long membershipId;
    private String membershipName;
    private LocalDate startDate;
    private LocalDate endDate;

    private Boolean active;
}