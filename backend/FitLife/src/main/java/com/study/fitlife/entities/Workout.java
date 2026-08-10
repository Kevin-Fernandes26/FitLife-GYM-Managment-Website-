package com.study.fitlife.entities;

import java.time.LocalDateTime;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "workouts")
public class Workout {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String workoutName;

    @Column(length = 1000)
    private String description;

    @Column(nullable = false)
    private String muscleGroup;

    @Column(nullable = false)
    private Integer duration;

    @Column(nullable = false)
    private String difficulty;

    @ManyToOne
    @JoinColumn(name = "trainer_id", nullable = false)
    private Trainer trainer;

    @Column(name = "is_default", nullable = false)
    private Boolean isDefault = false;

    private LocalDateTime createdAt;
    
    @Column(name = "workout_day")
    private String workoutDay;
}