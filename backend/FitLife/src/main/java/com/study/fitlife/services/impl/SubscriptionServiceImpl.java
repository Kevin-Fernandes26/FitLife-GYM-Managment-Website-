package com.study.fitlife.services.impl;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.study.fitlife.dtos.SubscriptionDto;
import com.study.fitlife.entities.Membership;
import com.study.fitlife.entities.Subscription;
import com.study.fitlife.entities.User;
import com.study.fitlife.repositories.MembershipRepository;
import com.study.fitlife.repositories.SubscriptionRepository;
import com.study.fitlife.repositories.UserRepository;
import com.study.fitlife.services.EmailService;
import com.study.fitlife.services.SubscriptionService;

@Service
public class SubscriptionServiceImpl implements SubscriptionService {

    @Autowired
    private SubscriptionRepository subscriptionRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private MembershipRepository membershipRepository;

    @Autowired
    private EmailService emailService;


    @Override
    public SubscriptionDto getActiveSubscription(Long userId) {

        Subscription subscription =
                subscriptionRepository
                        .findByUserId(userId).stream()
                        .filter(item -> Boolean.TRUE.equals(item.getActive()))
                        .filter(item -> !item.getEndDate().isBefore(LocalDate.now()))
                        .findFirst().orElse(null);

        if (subscription == null) {
            return null;
        }

        return convertToDto(subscription);
    }


    @Override
    public SubscriptionDto createSubscription(SubscriptionDto dto) {

        User user = userRepository.findById(dto.getUserId())
                .orElseThrow(() ->
                        new RuntimeException("User not found"));


        Membership membership =
                membershipRepository.findById(dto.getMembershipId())
                        .orElseThrow(() ->
                                new RuntimeException("Membership not found"));


        Subscription subscription = new Subscription();

        subscription.setUser(user);

        subscription.setMembership(membership);


        LocalDate startDate =
                dto.getStartDate() != null
                        ? dto.getStartDate()
                        : LocalDate.now();

        subscription.setStartDate(startDate);


        LocalDate endDate =
                dto.getEndDate() != null
                        ? dto.getEndDate()
                        : startDate.plusDays(
                                membership.getDurationInDays()
                        );

        subscription.setEndDate(endDate);


        subscription.setActive(
                dto.getActive() != null
                        ? dto.getActive()
                        : true
        );


        // Save subscription
        Subscription savedSubscription =
                subscriptionRepository.save(subscription);


        // ==========================================
        // SEND MEMBERSHIP UPDATE EMAIL
        // ==========================================

        emailService.sendMembershipUpdateEmail(
                user.getEmail(),
                user.getFirstName(),
                membership.getMembershipName()
        );


        return convertToDto(savedSubscription);
    }


    @Override
    public List<SubscriptionDto> getAllSubscriptions() {

        return subscriptionRepository.findAll()
                .stream()
                .map(this::convertToDto)
                .toList();
    }


    @Override
    public SubscriptionDto getSubscriptionById(Long id) {

        Subscription subscription =
                subscriptionRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Subscription not found"
                                )
                        );

        return convertToDto(subscription);
    }


    @Override
    public List<SubscriptionDto> getSubscriptionsByUser(Long userId) {

        return subscriptionRepository.findByUserId(userId)
                .stream()
                .map(this::convertToDto)
                .toList();
    }


    @Override
    public void cancelSubscription(Long id) {

        Subscription subscription =
                subscriptionRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Subscription not found"
                                )
                        );

        subscription.setActive(false);

        subscriptionRepository.save(subscription);
    }


    private SubscriptionDto convertToDto(
            Subscription subscription) {

        return new SubscriptionDto(
                subscription.getId(),
                subscription.getUser().getId(),
                subscription.getMembership().getId(),
                subscription.getMembership().getMembershipName(),
                subscription.getStartDate(),
                subscription.getEndDate(),
                subscription.getActive()
        );
    }
}
