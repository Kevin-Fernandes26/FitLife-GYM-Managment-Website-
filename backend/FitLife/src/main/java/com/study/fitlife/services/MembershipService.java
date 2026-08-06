package com.study.fitlife.services;

import java.util.List;

import com.study.fitlife.dtos.MembershipDto;

public interface MembershipService {

    MembershipDto createMembership(MembershipDto membershipDto);

    List<MembershipDto> getAllMemberships();

    MembershipDto getMembershipById(Long id);

    MembershipDto updateMembership(Long id, MembershipDto membershipDto);

    void deleteMembership(Long id);
}