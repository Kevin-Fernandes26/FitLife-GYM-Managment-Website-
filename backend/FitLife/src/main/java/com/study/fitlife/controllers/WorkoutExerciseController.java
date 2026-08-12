package com.study.fitlife.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.study.fitlife.dtos.WorkoutExerciseDto;
import com.study.fitlife.services.WorkoutExerciseService;
import com.study.fitlife.services.MembershipAccessService;

@RestController
@RequestMapping("/api/workout-exercises")
@CrossOrigin(origins = "http://localhost:5173")
public class WorkoutExerciseController {

    @Autowired
    private WorkoutExerciseService workoutExerciseService;
    @Autowired
    private MembershipAccessService membershipAccess;

    @GetMapping("/{workoutId}")
    public ResponseEntity<List<WorkoutExerciseDto>> getExercises(
            @PathVariable Long workoutId) {
        membershipAccess.requireGymAccess();

        return ResponseEntity.ok(
                workoutExerciseService.getExercisesByWorkout(workoutId)
        );
    }

    @PostMapping
    public ResponseEntity<WorkoutExerciseDto> addExercise(@RequestBody WorkoutExerciseDto dto) { membershipAccess.requireTrainerOrAdmin(); return ResponseEntity.ok(workoutExerciseService.addExercise(dto)); }
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteExercise(@PathVariable Long id) { membershipAccess.requireTrainerOrAdmin(); workoutExerciseService.deleteExercise(id); return ResponseEntity.noContent().build(); }
}
