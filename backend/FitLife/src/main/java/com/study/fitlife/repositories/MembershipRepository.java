package com.study.fitlife.repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.study.fitlife.entities.Membership;

public interface MembershipRepository extends JpaRepository<Membership, Long> {

    Optional<Membership> findByMembershipName(String membershipName);
}