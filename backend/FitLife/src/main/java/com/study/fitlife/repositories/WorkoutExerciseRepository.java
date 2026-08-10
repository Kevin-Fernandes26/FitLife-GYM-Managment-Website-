package com.study.fitlife.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.study.fitlife.entities.WorkoutExercise;

public interface WorkoutExerciseRepository
        extends JpaRepository<WorkoutExercise, Long> {

    List<WorkoutExercise> findByWorkoutIdOrderByExerciseOrder(Long workoutId);

}