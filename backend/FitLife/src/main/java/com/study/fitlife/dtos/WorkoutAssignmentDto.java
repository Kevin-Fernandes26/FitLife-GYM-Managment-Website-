package com.study.fitlife.dtos;
import lombok.*;
@Data @NoArgsConstructor @AllArgsConstructor public class WorkoutAssignmentDto { private Long id; private Long workoutId; private Long userId; private String assignedDay; }
