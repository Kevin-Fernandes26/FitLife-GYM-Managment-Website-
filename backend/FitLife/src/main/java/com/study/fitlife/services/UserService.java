package com.study.fitlife.services;

import java.util.List;

import com.study.fitlife.entities.User;
import com.study.fitlife.projections.UserProjection;

public interface UserService {

    User registerUser(User user);

    User updateUser(Long id, User user);

    UserProjection getUserById(Long id);

    List<UserProjection> getAllUsers();

    void deleteUser(Long id);
    
    void promoteToAdmin(Long id);
}