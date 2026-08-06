package com.study.fitlife.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.study.fitlife.entities.Gym;

@Repository
public interface GymRepository extends JpaRepository<Gym, Long> {

}