package com.study.fitlife.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.study.fitlife.dtos.MembershipDto;
import com.study.fitlife.services.MembershipService;

@RestController
@RequestMapping("/api/memberships")
public class MembershipController {

    @Autowired
    private MembershipService membershipService;

    @PostMapping
    public MembershipDto createMembership(
            @RequestBody MembershipDto membershipDto) {

        return membershipService.createMembership(membershipDto);
    }

    @GetMapping
    public List<MembershipDto> getAllMemberships() {

        return membershipService.getAllMemberships();
    }

    @GetMapping("/{id}")
    public MembershipDto getMembershipById(@PathVariable Long id) {

        return membershipService.getMembershipById(id);
    }

    @PutMapping("/{id}")
    public MembershipDto updateMembership(
            @PathVariable Long id,
            @RequestBody MembershipDto membershipDto) {

        return membershipService.updateMembership(id, membershipDto);
    }

    @DeleteMapping("/{id}")
    public String deleteMembership(@PathVariable Long id) {

        membershipService.deleteMembership(id);

        return "Membership deleted successfully";
    }
}