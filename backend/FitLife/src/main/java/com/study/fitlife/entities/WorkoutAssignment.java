package com.study.fitlife.entities;
import jakarta.persistence.*;
import lombok.*;
@Entity @Data @NoArgsConstructor @AllArgsConstructor @Table(name="workout_assignments", uniqueConstraints=@UniqueConstraint(columnNames={"user_id","assigned_day"}))
public class WorkoutAssignment { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id; @ManyToOne @JoinColumn(name="workout_id",nullable=false) private Workout workout; @ManyToOne @JoinColumn(name="user_id",nullable=false) private User user; private String assignedDay; }
