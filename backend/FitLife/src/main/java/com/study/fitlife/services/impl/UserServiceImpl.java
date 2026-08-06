package com.study.fitlife.services.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.study.fitlife.entities.User;
import com.study.fitlife.exceptions.ResourceNotFoundException;
import com.study.fitlife.projections.UserProjection;
import com.study.fitlife.repositories.UserRepository;
import com.study.fitlife.services.UserService;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepository;

    @Override
    public User registerUser(User user) {
        return userRepository.save(user);
    }

    @Override
    public User updateUser(Long id, User user) {

        userRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "User not found with id: " + id));

        user.setId(id);

        return userRepository.save(user);
    }

    @Override
    public UserProjection getUserById(Long id) {

        return userRepository.findProjectedById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "User not found with id: " + id));
    }

    @Override
    public List<UserProjection> getAllUsers() {
        return userRepository.findAllProjectedBy();
    }

    @Override
    public void deleteUser(Long id) {

        User existingUser = userRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "User not found with id: " + id));

        userRepository.delete(existingUser);
    }
}