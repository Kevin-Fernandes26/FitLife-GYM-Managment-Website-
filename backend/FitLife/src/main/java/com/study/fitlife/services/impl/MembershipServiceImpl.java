package com.study.fitlife.services.impl;

import java.util.List;

import java.util.stream.Collectors;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.study.fitlife.dtos.MembershipDto;
import com.study.fitlife.entities.Membership;
import com.study.fitlife.repositories.MembershipRepository;
import com.study.fitlife.services.MembershipService;

@Service
public class MembershipServiceImpl implements MembershipService {

    @Autowired
    private MembershipRepository membershipRepository;

    @Override
    public MembershipDto createMembership(MembershipDto dto) {

        Membership membership = new Membership();

        membership.setMembershipName(dto.getMembershipName());
        membership.setPrice(dto.getPrice());
        membership.setDurationInDays(dto.getDurationInDays());
        membership.setDescription(dto.getDescription());
        membership.setGymAccess(dto.getGymAccess());
        membership.setTrainerSupport(dto.getTrainerSupport());
        membership.setDietPlan(dto.getDietPlan());
        membership.setAiWorkoutRecommendation(dto.getAiWorkoutRecommendation());
        membership.setImageUrl(dto.getImageUrl());

        membership.setActive(dto.getActive() != null ? dto.getActive() : true);

        Membership savedMembership = membershipRepository.save(membership);

        return convertToDto(savedMembership);
    }

    @Override
    public List<MembershipDto> getAllMemberships() {

        return membershipRepository.findAll()
                .stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    public MembershipDto getMembershipById(Long id) {

        Membership membership = membershipRepository.findById(id)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Membership not found with id: " + id));

        return convertToDto(membership);
    }

    @Override
    public MembershipDto updateMembership(Long id, MembershipDto dto) {

    	Membership membership = membershipRepository.findById(id)
    	        .orElseThrow(() ->
    	                new ResponseStatusException(
    	                        HttpStatus.NOT_FOUND,
    	                        "Membership not found with id: " + id));

        membership.setMembershipName(dto.getMembershipName());
        membership.setPrice(dto.getPrice());
        membership.setDurationInDays(dto.getDurationInDays());
        membership.setDescription(dto.getDescription());
        membership.setGymAccess(dto.getGymAccess());
        membership.setTrainerSupport(dto.getTrainerSupport());
        membership.setDietPlan(dto.getDietPlan());
        membership.setAiWorkoutRecommendation(dto.getAiWorkoutRecommendation());
        membership.setImageUrl(dto.getImageUrl());

        if (dto.getActive() != null) {
            membership.setActive(dto.getActive());
        }

        Membership updatedMembership = membershipRepository.save(membership);

        return convertToDto(updatedMembership);
    }

    @Override
    public void deleteMembership(Long id) {

        if (!membershipRepository.existsById(id)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Membership not found with id: " + id);
        }

        membershipRepository.deleteById(id);
    }

    private MembershipDto convertToDto(Membership membership) {

        MembershipDto dto = new MembershipDto();

        dto.setId(membership.getId());
        dto.setMembershipName(membership.getMembershipName());
        dto.setPrice(membership.getPrice());
        dto.setDurationInDays(membership.getDurationInDays());
        dto.setDescription(membership.getDescription());
        dto.setGymAccess(membership.getGymAccess());
        dto.setTrainerSupport(membership.getTrainerSupport());
        dto.setDietPlan(membership.getDietPlan());
        dto.setAiWorkoutRecommendation(
                membership.getAiWorkoutRecommendation());
        dto.setImageUrl(membership.getImageUrl());
        dto.setActive(membership.getActive());

        return dto;
    }
}