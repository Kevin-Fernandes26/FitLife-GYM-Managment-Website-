package com.study.fitlife.services;

import java.util.List;

import com.study.fitlife.dtos.SubscriptionDto;

public interface SubscriptionService {

    SubscriptionDto createSubscription(SubscriptionDto subscriptionDto);

    List<SubscriptionDto> getAllSubscriptions();

    SubscriptionDto getSubscriptionById(Long id);

    List<SubscriptionDto> getSubscriptionsByUser(Long userId);

    void cancelSubscription(Long id);
}