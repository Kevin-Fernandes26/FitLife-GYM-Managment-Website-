package com.study.fitlife.services.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

import com.study.fitlife.entities.User;
import com.study.fitlife.enums.Role;
import com.study.fitlife.exceptions.ResourceNotFoundException;
import com.study.fitlife.projections.UserProjection;
import com.study.fitlife.repositories.UserRepository;
import com.study.fitlife.repositories.PaymentRepository;
import com.study.fitlife.repositories.SubscriptionRepository;
import com.study.fitlife.repositories.WaterIntakeRepository;
import com.study.fitlife.repositories.WorkoutHistoryRepository;
import com.study.fitlife.repositories.WorkoutAssignmentRepository;
import com.study.fitlife.repositories.TrainerRequestRepository;
import com.study.fitlife.repositories.PasswordResetTokenRepository;
import com.study.fitlife.services.UserService;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private SubscriptionRepository subscriptionRepository;

    @Autowired
    private WaterIntakeRepository waterIntakeRepository;

    @Autowired
    private WorkoutHistoryRepository workoutHistoryRepository;

    @Autowired
    private WorkoutAssignmentRepository workoutAssignmentRepository;

    @Autowired
    private TrainerRequestRepository trainerRequestRepository;

    @Autowired
    private PasswordResetTokenRepository passwordResetTokenRepository;

    @PersistenceContext
    private EntityManager entityManager;


    @Override
    public User registerUser(User user) {
        return userRepository.save(user);
    }


    @Override
    public User updateUser(Long id, User user) {

        User existingUser = userRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "User not found with id: " + id
                        )
                );

        // The status control intentionally sends only { active }.  Handle it
        // separately so it cannot erase required profile fields with nulls.
        if (isStatusOnlyUpdate(user)) {
            existingUser.setActive(user.getActive());
            return userRepository.save(existingUser);
        }

        existingUser.setFirstName(user.getFirstName());
        existingUser.setLastName(user.getLastName());
        existingUser.setPhone(user.getPhone());
        existingUser.setAge(user.getAge());
        existingUser.setHeight(user.getHeight());
        existingUser.setWeight(user.getWeight());
        existingUser.setGender(user.getGender());


        // ==============================
        // FITNESS INFORMATION
        // ==============================

        existingUser.setFitnessLevel(user.getFitnessLevel());
        existingUser.setGoal(user.getGoal());


        // ==============================
        // DO NOT CHANGE
        // ==============================
        // email
        // password
        // role
        // active
        // createdAt
        //
        // Membership is NOT handled here.
        // Membership is handled through Subscription.


        return userRepository.save(existingUser);
    }

    @Override
    public User setActiveStatus(Long id, boolean active) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        user.setActive(active);
        return userRepository.save(user);
    }


    @Override
    public UserProjection getUserById(Long id) {

        return userRepository.findProjectedById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "User not found with id: " + id
                        )
                );
    }


    @Override
    public List<UserProjection> getAllUsers() {

        return userRepository.findAllProjectedBy();
    }


    @Override
    @Transactional
    public void deleteUser(Long id) {

        User existingUser = userRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "User not found with id: " + id
                        )
                );

        // Remove dependent records first
        // so an admin can remove a member cleanly.

        trainerRequestRepository.deleteByUserId(id);

        workoutAssignmentRepository.deleteByUserId(id);

        workoutHistoryRepository.deleteByUserId(id);

        // workout_log is a legacy table already present in the FitLife MySQL
        // schema. It still has a user_id foreign key, so its rows must be
        // removed even though it is not represented by a JPA entity.
        entityManager.createNativeQuery("DELETE FROM workout_log WHERE user_id = :userId")
                .setParameter("userId", id)
                .executeUpdate();

        waterIntakeRepository.deleteByUserId(id);

        paymentRepository.deleteByUserId(id);

        subscriptionRepository.deleteByUserId(id);

        passwordResetTokenRepository.deleteByUserId(id);

        // Execute every child-row delete before deleting the user.  This is
        // important for MySQL foreign-key checks, which otherwise can reject
        // the parent delete while Hibernate still has child deletes queued.
        userRepository.flush();

        userRepository.delete(existingUser);
    }


    @Override
    public void promoteToAdmin(Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "User not found with id: " + id
                        )
                );

        user.setRole(Role.ADMIN);

        userRepository.save(user);
    }

    private boolean isStatusOnlyUpdate(User user) {
        return user.getActive() != null
                && user.getFirstName() == null
                && user.getLastName() == null
                && user.getEmail() == null
                && user.getPhone() == null
                && user.getAge() == null
                && user.getHeight() == null
                && user.getWeight() == null
                && user.getGender() == null
                && user.getFitnessLevel() == null
                && user.getGoal() == null
                && user.getRole() == null
                && user.getPassword() == null
                && user.getProfileImage() == null
                && user.getCreatedAt() == null;
    }
}
