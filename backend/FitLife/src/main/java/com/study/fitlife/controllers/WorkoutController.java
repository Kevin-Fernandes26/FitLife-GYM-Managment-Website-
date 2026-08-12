package com.study.fitlife.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.study.fitlife.dtos.WorkoutDto;
import com.study.fitlife.services.WorkoutService;
import com.study.fitlife.services.MembershipAccessService;

@RestController
@RequestMapping("/api/workouts")
public class WorkoutController {

    @Autowired
    private WorkoutService workoutService;
    @Autowired
    private MembershipAccessService membershipAccess;

    // Create workout
    @PostMapping
    public ResponseEntity<WorkoutDto> createWorkout(
            @RequestBody WorkoutDto workoutDto) {
        membershipAccess.requireTrainerOrAdmin();
        return ResponseEntity.ok(
                workoutService.createWorkout(workoutDto));
    }

    // Get all workouts
    @GetMapping
    public ResponseEntity<List<WorkoutDto>> getAllWorkouts() {
        membershipAccess.requireGymAccess();

        System.out.println("Workout Controller HIT");

        return ResponseEntity.ok(
                workoutService.getAllWorkouts()
        );
    }

    // Get workout by ID
    @GetMapping("/{id}")
    public ResponseEntity<WorkoutDto> getWorkoutById(
            @PathVariable Long id) {
        membershipAccess.requireGymAccess();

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
    
    @GetMapping("/trainer/{trainerId}/available")
    public ResponseEntity<List<WorkoutDto>> getAvailableWorkoutsForTrainer(
            @PathVariable Long trainerId) {

        return ResponseEntity.ok(
                workoutService.getAvailableWorkoutsForTrainer(trainerId)
        );
    }

    // Update workout
    @PutMapping("/{id}")
    public ResponseEntity<WorkoutDto> updateWorkout(
            @PathVariable Long id,
            @RequestBody WorkoutDto workoutDto) {
        membershipAccess.requireTrainerOrAdmin();
        return ResponseEntity.ok(
                workoutService.updateWorkout(id, workoutDto));
    }

    // Delete workout
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteWorkout(
            @PathVariable Long id) {
        membershipAccess.requireTrainerOrAdmin();
        workoutService.deleteWorkout(id);

        return ResponseEntity.ok(
                "Workout deleted successfully");
    }
    
    @GetMapping("/today")
    public ResponseEntity<WorkoutDto> getTodayWorkout() {
        membershipAccess.requireGymAccess();
        return ResponseEntity.ok(workoutService.getTodayWorkout());
    }
}
