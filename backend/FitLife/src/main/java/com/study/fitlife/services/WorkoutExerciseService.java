package com.study.fitlife.services;

import java.util.List;

import com.study.fitlife.dtos.WorkoutExerciseDto;

public interface WorkoutExerciseService {

    List<WorkoutExerciseDto> getExercisesByWorkout(Long workoutId);
    WorkoutExerciseDto addExercise(WorkoutExerciseDto dto);
    void deleteExercise(Long id);

}
