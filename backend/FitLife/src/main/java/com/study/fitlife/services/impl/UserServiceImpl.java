package com.study.fitlife.services.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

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

        // ==============================
        // PERSONAL INFORMATION
        // ==============================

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

        workoutAssignmentRepository.deleteByUserId(id);

        workoutHistoryRepository.deleteByUserId(id);

        waterIntakeRepository.deleteByUserId(id);

        paymentRepository.deleteByUserId(id);

        subscriptionRepository.deleteByUserId(id);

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
}