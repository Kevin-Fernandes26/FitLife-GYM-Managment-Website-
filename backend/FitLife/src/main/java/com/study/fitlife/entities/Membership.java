package com.study.fitlife.entities;

import jakarta.persistence.*;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "memberships")
public class Membership {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String membershipName;

    @Column(nullable = false)
    private Double price;

    @Column(nullable = false)
    private Integer durationInDays;

    @Column(length = 500)
    private String description;

    private Boolean gymAccess;

    private Boolean trainerSupport;

    private Boolean dietPlan;

    private Boolean aiWorkoutRecommendation;

    private String imageUrl;

    private Boolean active = true;
}