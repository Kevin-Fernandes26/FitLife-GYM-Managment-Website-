package com.study.fitlife.repositories;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.study.fitlife.entities.WaterIntake;

public interface WaterIntakeRepository extends JpaRepository<WaterIntake, Long> {

    List<WaterIntake> findByUserIdAndIntakeDate(Long userId, LocalDate intakeDate);
    void deleteByUserId(Long userId);

}
