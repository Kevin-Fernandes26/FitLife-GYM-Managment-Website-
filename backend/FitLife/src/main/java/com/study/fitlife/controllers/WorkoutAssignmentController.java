package com.study.fitlife.controllers;

import java.util.*;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.*;

import com.study.fitlife.entities.*;
import com.study.fitlife.repositories.*;
import com.study.fitlife.dtos.*;
import com.study.fitlife.services.EmailService;
import com.study.fitlife.services.MembershipAccessService;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/workout-assignments")
public class WorkoutAssignmentController {

    @Autowired
    WorkoutAssignmentRepository assignments;

    @Autowired
    WorkoutRepository workouts;

    @Autowired
    UserRepository users;

    @Autowired
    EmailService emailService;
    @Autowired
    MembershipAccessService membershipAccess;
    @Autowired
    TrainerRepository trainers;
    @Autowired
    TrainerRequestRepository trainerRequests;

    private void requireTargetMember(Long userId) {
        Long currentUserId = membershipAccess.currentUserId();
        Trainer trainer = trainers.findByUserId(currentUserId).orElse(null);
        if (trainer == null) {
            membershipAccess.requireAdmin();
            return;
        }
        if (!trainerRequests.existsByUserIdAndTrainerIdAndStatus(userId, trainer.getId(), "ACCEPTED")) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can only assign workouts to your own members.");
        }
    }


    private WorkoutAssignmentDto dto(WorkoutAssignment a) {

        return new WorkoutAssignmentDto(
                a.getId(),
                a.getWorkout().getId(),
                a.getUser().getId(),
                a.getAssignedDay()
        );
    }


    @GetMapping("/{workoutId}")
    public List<WorkoutAssignmentDto> list(
            @PathVariable Long workoutId) {

        return assignments.findByWorkoutId(workoutId)
                .stream()
                .map(this::dto)
                .toList();
    }


    @GetMapping("/user/{userId}")
    public List<WorkoutAssignmentDto> user(
            @PathVariable Long userId) {
        if (membershipAccess.currentUserId().equals(userId)) membershipAccess.requireGymAccess();
        else requireTargetMember(userId);
        return assignments.findByUserId(userId)
                .stream()
                .map(this::dto)
                .toList();
    }


    @PostMapping
    public WorkoutAssignmentDto assign(
            @RequestBody WorkoutAssignmentDto d) {
        requireTargetMember(d.getUserId());

        // Remove an existing workout assigned
        // to this user for the same day.
        assignments.findByUserId(d.getUserId())
                .stream()
                .filter(a ->
                        a.getAssignedDay()
                                .equals(d.getAssignedDay()))
                .forEach(assignments::delete);


        // Find workout
        Workout w =
                workouts.findById(d.getWorkoutId())
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Workout not found"));


        // Find member
        User u =
                users.findById(d.getUserId())
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "User not found"));


        // Save assignment
        WorkoutAssignment savedAssignment =
                assignments.save(
                        new WorkoutAssignment(
                                null,
                                w,
                                u,
                                d.getAssignedDay()
                        )
                );


        // ==========================================
        // SEND WORKOUT ASSIGNMENT EMAIL
        // ==========================================

        emailService.sendWorkoutAssignmentEmail(
                u.getEmail(),
                u.getFirstName(),
                w.getWorkoutName()
        );


        // Return saved assignment
        return dto(savedAssignment);
    }
}
