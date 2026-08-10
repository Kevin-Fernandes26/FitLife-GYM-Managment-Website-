package com.study.fitlife.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.study.fitlife.dtos.WorkoutHistoryDto;
import com.study.fitlife.services.WorkoutHistoryService;
import com.study.fitlife.services.MembershipAccessService;

@RestController
@RequestMapping("/api/workout-history")
@CrossOrigin(origins = "http://localhost:5173")
public class WorkoutHistoryController {

    @Autowired
    private WorkoutHistoryService workoutHistoryService;
    @Autowired
    private MembershipAccessService membershipAccess;

    // Save completed workout
    @PostMapping
    public ResponseEntity<WorkoutHistoryDto> saveWorkout(
            @RequestBody WorkoutHistoryDto dto) {
        membershipAccess.requireGymAccess();

        return ResponseEntity.ok(
                workoutHistoryService.saveWorkout(dto));
    }

    // Get history of a user
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<WorkoutHistoryDto>> getUserHistory(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                workoutHistoryService.getUserHistory(userId));
    }

    @GetMapping("/completed")
    public ResponseEntity<List<WorkoutHistoryDto>> getAllCompletedWorkouts() {
        return ResponseEntity.ok(workoutHistoryService.getAllCompletedWorkouts());
    }

    // Total calories
    @GetMapping("/calories/{userId}")
    public ResponseEntity<Integer> getTotalCalories(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                workoutHistoryService.getTotalCalories(userId));
    }
    @GetMapping("/count/{userId}")
    public ResponseEntity<Integer> getCompletedWorkoutCount(
            @PathVariable Long userId){

        return ResponseEntity.ok(
                workoutHistoryService.getCompletedWorkoutCount(userId)
        );
    }
    @GetMapping("/completed-this-week/{userId}")
    public ResponseEntity<List<Long>> getCompletedThisWeek(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                workoutHistoryService.getCompletedWorkoutIdsThisWeek(userId)
        );
    }
    

}
