package com.study.fitlife.services;

import java.util.List;

import com.study.fitlife.dtos.WorkoutDto;

public interface WorkoutService {

    WorkoutDto createWorkout(WorkoutDto workoutDto);

    List<WorkoutDto> getAllWorkouts();

    WorkoutDto getWorkoutById(Long id);

    List<WorkoutDto> getWorkoutsByTrainer(Long trainerId);

    List<WorkoutDto> getAvailableWorkoutsForTrainer(Long trainerId);

    WorkoutDto updateWorkout(Long id, WorkoutDto workoutDto);

    void deleteWorkout(Long id);

    WorkoutDto getTodayWorkout();
}