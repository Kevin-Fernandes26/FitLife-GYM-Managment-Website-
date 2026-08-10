package com.study.fitlife.dtos;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class WorkoutDto {

    private Long id;
    private String workoutName;
    private String description;
    private String muscleGroup;
    
    private Integer duration;
    private String difficulty;
    private Long trainerId;
    private Boolean isDefault;
    private LocalDateTime createdAt;
}