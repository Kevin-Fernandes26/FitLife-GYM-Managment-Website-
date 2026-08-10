package com.study.fitlife.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class WorkoutExerciseDto {

    private Long id;
    private String exerciseName;
    private String sets;
    private String reps;
    private Integer exerciseOrder;
    private Long workoutId;

}