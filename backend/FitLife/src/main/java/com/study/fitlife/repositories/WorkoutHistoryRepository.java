package com.study.fitlife.repositories;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.study.fitlife.entities.WorkoutHistory;

@Repository
public interface WorkoutHistoryRepository extends JpaRepository<WorkoutHistory, Long> {

    // All workouts completed by a user
    List<WorkoutHistory> findByUserId(Long userId);

    // Workouts completed by a user on a specific date
    List<WorkoutHistory> findByUserIdAndCompletedDate(Long userId, LocalDate completedDate);

    // All completed workouts
    List<WorkoutHistory> findByCompletedTrue();
    
    List<WorkoutHistory> findByUserIdAndCompletedDateBetween(
            Long userId,
            LocalDate start,
            LocalDate end
    );
    void deleteByUserId(Long userId);

}
