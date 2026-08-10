package com.study.fitlife.repositories;

import java.util.List;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.study.fitlife.entities.Subscription;
import java.util.Optional;

@Repository
public interface SubscriptionRepository extends JpaRepository<Subscription, Long> {

    List<Subscription> findByUserId(Long userId);
    Optional<Subscription> findFirstByUserIdAndActiveTrue(Long userId);
    void deleteByUserId(Long userId);
}
