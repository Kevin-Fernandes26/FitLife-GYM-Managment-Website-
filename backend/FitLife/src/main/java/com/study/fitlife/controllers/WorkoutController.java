package com.study.fitlife.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.study.fitlife.dtos.WorkoutDto;
import com.study.fitlife.services.WorkoutService;

@RestController
@RequestMapping("/api/workouts")
public class WorkoutController {

    @Autowired
    private WorkoutService workoutService;

    // Create workout
    @PostMapping
    public ResponseEntity<WorkoutDto> createWorkout(
            @RequestBody WorkoutDto workoutDto) {

        return ResponseEntity.ok(
                workoutService.createWorkout(workoutDto));
    }

    // Get all workouts
    @GetMapping
    public ResponseEntity<List<WorkoutDto>> getAllWorkouts() {

        return ResponseEntity.ok(
                workoutService.getAllWorkouts());
    }

    // Get workout by ID
    @GetMapping("/{id}")
    public ResponseEntity<WorkoutDto> getWorkoutById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                workoutService.getWorkoutById(id));
    }

    // Get workouts belonging to a trainer
    @GetMapping("/trainer/{trainerId}")
    public ResponseEntity<List<WorkoutDto>> getWorkoutsByTrainer(
            @PathVariable Long trainerId) {

        return ResponseEntity.ok(
                workoutService.getWorkoutsByTrainer(trainerId));
    }

    // Update workout
    @PutMapping("/{id}")
    public ResponseEntity<WorkoutDto> updateWorkout(
            @PathVariable Long id,
            @RequestBody WorkoutDto workoutDto) {

        return ResponseEntity.ok(
                workoutService.updateWorkout(id, workoutDto));
    }

    // Delete workout
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteWorkout(
            @PathVariable Long id) {

        workoutService.deleteWorkout(id);

        return ResponseEntity.ok(
                "Workout deleted successfully");
    }
}