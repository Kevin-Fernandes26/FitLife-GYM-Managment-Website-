package com.study.fitlife.entities;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "workout_exercises")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class WorkoutExercise {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String exerciseName;

    private String sets;

    private String reps;

    private Integer exerciseOrder;

    @ManyToOne
    @JoinColumn(name = "workout_id")
    private Workout workout;
}