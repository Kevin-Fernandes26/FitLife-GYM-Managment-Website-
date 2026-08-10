package com.study.fitlife.services;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.study.fitlife.dtos.WorkoutHistoryDto;
import com.study.fitlife.entities.User;
import com.study.fitlife.entities.Workout;
import com.study.fitlife.entities.WorkoutHistory;
import com.study.fitlife.repositories.UserRepository;
import com.study.fitlife.repositories.WorkoutHistoryRepository;
import com.study.fitlife.repositories.WorkoutRepository;

@Service
public class WorkoutHistoryService {

    @Autowired
    private WorkoutHistoryRepository workoutHistoryRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private WorkoutRepository workoutRepository;

    // Save completed workout
    public WorkoutHistoryDto saveWorkout(WorkoutHistoryDto dto) {

        User user = userRepository.findById(dto.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Workout workout = workoutRepository.findById(dto.getWorkoutId())
                .orElseThrow(() -> new RuntimeException("Workout not found"));

        WorkoutHistory history = new WorkoutHistory();

        history.setUser(user);
        history.setWorkout(workout);
        history.setCaloriesBurned(dto.getCaloriesBurned());
        history.setDuration(dto.getDuration());
        history.setCompletedDate(LocalDate.now());
        history.setCompleted(true);

        WorkoutHistory saved = workoutHistoryRepository.save(history);

        return convertToDto(saved);
    }

    // Get workout history of a user
    public List<WorkoutHistoryDto> getUserHistory(Long userId) {

        return workoutHistoryRepository.findByUserId(userId)
                .stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    // Admin reporting: every completed workout across FitLife
    public List<WorkoutHistoryDto> getAllCompletedWorkouts() {
        return workoutHistoryRepository.findByCompletedTrue()
                .stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    // Calculate total calories burned
    public Integer getTotalCalories(Long userId) {

        return workoutHistoryRepository.findByUserId(userId)
                .stream()
                .mapToInt(WorkoutHistory::getCaloriesBurned)
                .sum();
    }

    // Convert Entity → DTO
    private WorkoutHistoryDto convertToDto(WorkoutHistory history) {

        WorkoutHistoryDto dto = new WorkoutHistoryDto();

        dto.setId(history.getId());
        dto.setUserId(history.getUser().getId());
        dto.setWorkoutId(history.getWorkout().getId());
        dto.setWorkoutName(history.getWorkout().getWorkoutName());
        dto.setCaloriesBurned(history.getCaloriesBurned());
        dto.setDuration(history.getDuration());
        dto.setCompletedDate(history.getCompletedDate());
        dto.setCompleted(history.getCompleted());

        return dto;
    }
    public Integer getCompletedWorkoutCount(Long userId) {

        LocalDate today = LocalDate.now();

        LocalDate startOfWeek = today.with(java.time.DayOfWeek.MONDAY);
        LocalDate endOfWeek = today.with(java.time.DayOfWeek.SUNDAY);

        return workoutHistoryRepository
                .findByUserIdAndCompletedDateBetween(
                        userId,
                        startOfWeek,
                        endOfWeek)
                .size();
    }
    public List<Long> getCompletedWorkoutIdsThisWeek(Long userId) {

        LocalDate today = LocalDate.now();

        LocalDate startOfWeek = today.with(java.time.DayOfWeek.MONDAY);
        LocalDate endOfWeek = today.with(java.time.DayOfWeek.SUNDAY);

        return workoutHistoryRepository
                .findByUserIdAndCompletedDateBetween(
                        userId,
                        startOfWeek,
                        endOfWeek)
                .stream()
                .map(history -> history.getWorkout().getId())
                .distinct()
                .collect(Collectors.toList());
    }
    

}
