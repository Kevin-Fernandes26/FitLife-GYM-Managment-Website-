package com.study.fitlife.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.study.fitlife.entities.Workout;

@Repository
public interface WorkoutRepository extends JpaRepository<Workout, Long> {

    Optional<Workout> findByWorkoutDay(String workoutDay);

    List<Workout> findByTrainerId(Long trainerId);

    List<Workout> findByIsDefaultTrue();

    List<Workout> findByTrainer_IdOrIsDefaultTrue(Long trainerId);

    List<Workout> findByMuscleGroup(String muscleGroup);

    List<Workout> findByDifficulty(String difficulty);
}
