package com.study.fitlife.services.impl;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.study.fitlife.dtos.WorkoutDto;
import com.study.fitlife.entities.Trainer;
import com.study.fitlife.entities.Workout;
import com.study.fitlife.repositories.TrainerRepository;
import com.study.fitlife.repositories.WorkoutRepository;
import com.study.fitlife.services.WorkoutService;
import com.study.fitlife.exceptions.ResourceNotFoundException;

@Service
public class WorkoutServiceImpl implements WorkoutService {

    @Autowired
    private WorkoutRepository workoutRepository;

    @Autowired
    private TrainerRepository trainerRepository;

    @Override
    public WorkoutDto createWorkout(WorkoutDto dto) {

        Trainer trainer = trainerRepository.findById(dto.getTrainerId())
                .orElseThrow(() -> new RuntimeException("Trainer not found"));

        Workout workout = new Workout();

        workout.setWorkoutName(dto.getWorkoutName());
        workout.setDescription(dto.getDescription());
        workout.setMuscleGroup(dto.getMuscleGroup());
        workout.setDuration(dto.getDuration());
        workout.setDifficulty(dto.getDifficulty());
        workout.setTrainer(trainer);
        workout.setCreatedAt(LocalDateTime.now());

        Workout savedWorkout = workoutRepository.save(workout);

        return convertToDto(savedWorkout);
    }

    @Override
    public List<WorkoutDto> getAllWorkouts() {

        return workoutRepository.findAll()
                .stream()
                .map(this::convertToDto)
                .toList();
    }

    @Override
    public WorkoutDto getWorkoutById(Long id) {

    	Workout workout = workoutRepository.findById(id)
    	        .orElseThrow(() ->
    	                new ResourceNotFoundException("Workout not found with id: " + id));

        return convertToDto(workout);
    }

    @Override
    public List<WorkoutDto> getWorkoutsByTrainer(Long trainerId) {

        return workoutRepository.findByTrainerId(trainerId)
                .stream()
                .map(this::convertToDto)
                .toList();
    }

    @Override
    public WorkoutDto updateWorkout(Long id, WorkoutDto dto) {

        Workout workout = workoutRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Workout not found"));

        workout.setWorkoutName(dto.getWorkoutName());
        workout.setDescription(dto.getDescription());
        workout.setMuscleGroup(dto.getMuscleGroup());
        workout.setDuration(dto.getDuration());
        workout.setDifficulty(dto.getDifficulty());

        if (dto.getTrainerId() != null) {

            Trainer trainer = trainerRepository.findById(dto.getTrainerId())
                    .orElseThrow(() -> new RuntimeException("Trainer not found"));

            workout.setTrainer(trainer);
        }

        Workout updatedWorkout = workoutRepository.save(workout);

        return convertToDto(updatedWorkout);
    }

    @Override
    public void deleteWorkout(Long id) {

        Workout workout = workoutRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Workout not found"));

        workoutRepository.delete(workout);
    }

    private WorkoutDto convertToDto(Workout workout) {

        return new WorkoutDto(
                workout.getId(),
                workout.getWorkoutName(),
                workout.getDescription(),
                workout.getMuscleGroup(),
                workout.getDuration(),
                workout.getDifficulty(),
                workout.getTrainer().getId(),
                workout.getCreatedAt()
        );
    }
}