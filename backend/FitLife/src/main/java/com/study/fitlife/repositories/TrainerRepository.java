package com.study.fitlife.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.study.fitlife.entities.Trainer;
import com.study.fitlife.enums.Role;
import com.study.fitlife.enums.Specialization;

@Repository
public interface TrainerRepository extends JpaRepository<Trainer, Long> {

    Optional<Trainer> findByUserId(Long userId);

    List<Trainer> findBySpecialization(Specialization specialization);

    List<Trainer> findByAvailableTrue();

    List<Trainer> findByUserRole(Role role);
}