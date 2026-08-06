package com.study.fitlife.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.study.fitlife.entities.User;
import com.study.fitlife.projections.UserProjection;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    List<UserProjection> findAllProjectedBy();

    Optional<UserProjection> findProjectedById(Long id);
}