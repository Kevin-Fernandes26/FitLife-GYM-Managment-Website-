package com.study.fitlife.services;

public interface MembershipAccessService {
    void requireGymAccess();
    void requireTrainerAccess();
    void requireDietAccess();
    Long currentUserId();
    void requireCurrentUserOrStaff(Long userId);
    void requireCurrentTrainer(Long trainerId);
    void requireAdmin();
}
