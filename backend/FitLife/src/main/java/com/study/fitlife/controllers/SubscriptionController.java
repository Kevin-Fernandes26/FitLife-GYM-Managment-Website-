package com.study.fitlife.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.study.fitlife.dtos.SubscriptionDto;
import com.study.fitlife.services.SubscriptionService;
import com.study.fitlife.services.MembershipAccessService;

@RestController
@RequestMapping("/api/subscriptions")
public class SubscriptionController {

    @Autowired
    private SubscriptionService subscriptionService;
    @Autowired
    private MembershipAccessService membershipAccess;

    @PostMapping
    public ResponseEntity<SubscriptionDto> createSubscription(
            @RequestBody SubscriptionDto subscriptionDto) {

        return ResponseEntity.ok(
                subscriptionService.createSubscription(subscriptionDto));
    }

    @GetMapping
    public ResponseEntity<List<SubscriptionDto>> getAllSubscriptions() {

        return ResponseEntity.ok(
                subscriptionService.getAllSubscriptions());
    }

    @GetMapping("/{id}")
    public ResponseEntity<SubscriptionDto> getSubscriptionById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                subscriptionService.getSubscriptionById(id));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<SubscriptionDto>> getSubscriptionsByUser(
            @PathVariable Long userId) {
        membershipAccess.requireCurrentUserOrStaff(userId);

        return ResponseEntity.ok(
                subscriptionService.getSubscriptionsByUser(userId));
    }

    @PutMapping("/{id}/cancel")
    public ResponseEntity<String> cancelSubscription(
            @PathVariable Long id) {

        subscriptionService.cancelSubscription(id);

        return ResponseEntity.ok(
                "Subscription cancelled successfully");
    }
    
    @GetMapping("/active/{userId}")
    public ResponseEntity<SubscriptionDto> getActiveSubscription(
            @PathVariable Long userId) {
        membershipAccess.requireCurrentUserOrStaff(userId);

        SubscriptionDto dto =
                subscriptionService.getActiveSubscription(userId);

        return ResponseEntity.ok(dto);
    }
}
