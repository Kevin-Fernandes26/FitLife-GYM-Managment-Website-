package com.study.fitlife.services.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.study.fitlife.dtos.WorkoutExerciseDto;
import com.study.fitlife.entities.WorkoutExercise;
import com.study.fitlife.repositories.WorkoutExerciseRepository;
import com.study.fitlife.repositories.WorkoutRepository;
import com.study.fitlife.entities.Workout;
import com.study.fitlife.services.WorkoutExerciseService;

@Service
public class WorkoutExerciseServiceImpl implements WorkoutExerciseService {

    @Autowired
    private WorkoutExerciseRepository workoutExerciseRepository;
    @Autowired private WorkoutRepository workoutRepository;

    @Override
    public List<WorkoutExerciseDto> getExercisesByWorkout(Long workoutId) {

        return workoutExerciseRepository
                .findByWorkoutIdOrderByExerciseOrder(workoutId)
                .stream()
                .map(this::convertToDto)
                .toList();
    }

    @Override public WorkoutExerciseDto addExercise(WorkoutExerciseDto dto) {
        if (dto.getWorkoutId() == null) throw new IllegalArgumentException("Workout ID is required");
        Workout workout = workoutRepository.findById(dto.getWorkoutId())
                .orElseThrow(() -> new RuntimeException("Workout not found"));
        WorkoutExercise exercise = new WorkoutExercise();
        exercise.setWorkout(workout);
        exercise.setExerciseName(dto.getExerciseName());
        exercise.setSets(dto.getSets());
        exercise.setReps(dto.getReps());
        exercise.setExerciseOrder(dto.getExerciseOrder() == null ? 1 : dto.getExerciseOrder());
        return convertToDto(workoutExerciseRepository.save(exercise));
    }
    @Override public void deleteExercise(Long id) { workoutExerciseRepository.deleteById(id); }

    private WorkoutExerciseDto convertToDto(WorkoutExercise exercise) {

        return new WorkoutExerciseDto(
                exercise.getId(),
                exercise.getExerciseName(),
                exercise.getSets(),
                exercise.getReps(),
                exercise.getExerciseOrder(),
                exercise.getWorkout().getId()
        );
    }
}
