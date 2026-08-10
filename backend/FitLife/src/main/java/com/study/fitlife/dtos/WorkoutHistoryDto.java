package com.study.fitlife.dtos;

import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class WorkoutHistoryDto {

    private Long id;

    private Long userId;

    private Long workoutId;

    private String workoutName;

    private Integer caloriesBurned;

    private Integer duration;

    private LocalDate completedDate;

    private Boolean completed;

}