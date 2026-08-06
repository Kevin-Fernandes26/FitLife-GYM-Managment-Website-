package com.study.fitlife.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MembershipDto {

    private Long id;

    private String membershipName;

    private Double price;

    private Integer durationInDays;

    private String description;

    private Boolean gymAccess;

    private Boolean trainerSupport;

    private Boolean dietPlan;

    private Boolean aiWorkoutRecommendation;

    private String imageUrl;

    private Boolean active;
}