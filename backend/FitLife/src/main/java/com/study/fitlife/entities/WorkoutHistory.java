package com.study.fitlife.entities;

import java.time.LocalDate;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "workout_history")
public class WorkoutHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // User who completed the workout
    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    // Workout that was completed
    @ManyToOne
    @JoinColumn(name = "workout_id", nullable = false)
    private Workout workout;

    // Calories burned
    @Column(nullable = false)
    private Integer caloriesBurned;

    // Workout duration (minutes)
    @Column(nullable = false)
    private Integer duration;

    // Completion date
    @Column(nullable = false)
    private LocalDate completedDate;

    // Whether workout is completed
    @Column(nullable = false)
    private Boolean completed = true;
}