package com.study.fitlife.services.impl;

import java.time.LocalDate;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import com.study.fitlife.entities.Subscription;
import com.study.fitlife.entities.User;
import com.study.fitlife.enums.Role;
import com.study.fitlife.repositories.SubscriptionRepository;
import com.study.fitlife.repositories.UserRepository;
import com.study.fitlife.repositories.TrainerRepository;
import com.study.fitlife.services.MembershipAccessService;

@Service
public class MembershipAccessServiceImpl implements MembershipAccessService {
    private final UserRepository users;
    private final SubscriptionRepository subscriptions;
    private final TrainerRepository trainers;
    public MembershipAccessServiceImpl(UserRepository users, SubscriptionRepository subscriptions, TrainerRepository trainers) { this.users = users; this.subscriptions = subscriptions; this.trainers = trainers; }
    private User currentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        if (auth == null
                || !auth.isAuthenticated()
                || "anonymousUser".equals(auth.getName())) {

            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Active membership required."
            );
        }

        return users.findByEmail(auth.getName()).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.FORBIDDEN, "Authenticated user was not found."));
    }
    private Subscription activeSubscription(User user) {
        return subscriptions.findByUserId(user.getId()).stream().filter(s -> Boolean.TRUE.equals(s.getActive()) && !s.getEndDate().isBefore(LocalDate.now())).findFirst().orElse(null);
    }
    private boolean staff(User user) { return user.getRole() == Role.ADMIN || user.getRole() == Role.TRAINER; }
    @Override public Long currentUserId() { return currentUser().getId(); }
    @Override public void requireCurrentUserOrStaff(Long userId) { User user = currentUser(); if (!staff(user) && !user.getId().equals(userId)) throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You cannot access another member's subscription."); }
    @Override public void requireCurrentTrainer(Long trainerId) { User user = currentUser(); if (user.getRole() == Role.ADMIN) return; if (user.getRole() != Role.TRAINER || trainers.findByUserId(user.getId()).map(item -> !item.getId().equals(trainerId)).orElse(true)) throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can manage only your own members."); }
    @Override public void requireAdmin() { if (currentUser().getRole() != Role.ADMIN) throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Administrator access required."); }
    @Override public void requireGymAccess() {
        User user = currentUser(); if (staff(user)) return;
        Subscription subscription = activeSubscription(user);
        if (subscription == null || !Boolean.TRUE.equals(subscription.getMembership().getGymAccess())) throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Active membership required.");
    }
    @Override public void requireTrainerAccess() {
        User user = currentUser(); if (staff(user)) return;
        Subscription subscription = activeSubscription(user);
        if (subscription == null || !Boolean.TRUE.equals(subscription.getMembership().getTrainerSupport())) throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Trainer access requires a Standard or Premium membership.");
    }
    @Override public void requireTrainerOrAdmin() {
        User user = currentUser();
        if (!staff(user)) throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Trainer or administrator access required.");
    }
    @Override public void requireDietAccess() {
        User user = currentUser(); if (staff(user)) return;
        Subscription subscription = activeSubscription(user);
        if (subscription == null || !Boolean.TRUE.equals(subscription.getMembership().getDietPlan())) throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Premium membership required.");
    }
}
