package com.study.fitlife.repositories;
import java.util.*;import org.springframework.data.jpa.repository.JpaRepository;import com.study.fitlife.entities.WorkoutAssignment;
public interface WorkoutAssignmentRepository extends JpaRepository<WorkoutAssignment,Long>{List<WorkoutAssignment> findByWorkoutId(Long workoutId);List<WorkoutAssignment> findByUserId(Long userId);void deleteByWorkoutIdAndUserId(Long workoutId,Long userId);void deleteByUserId(Long userId);}
