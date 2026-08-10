package com.study.fitlife.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.study.fitlife.entities.User;
import com.study.fitlife.projections.UserProjection;
import com.study.fitlife.services.UserService;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public User registerUser(@RequestBody User user) {
        return userService.registerUser(user);
    }

    @PutMapping("/{id}")
    public User updateUser(
            @PathVariable Long id,
            @RequestBody User user) {

        return userService.updateUser(id, user);
    }

    @GetMapping("/{id}")
    public UserProjection getUserById(@PathVariable Long id) {

        return userService.getUserById(id);
    }

    @GetMapping
    public List<UserProjection> getAllUsers() {

        return userService.getAllUsers();
    }

    @DeleteMapping("/{id}")
    public String deleteUser(@PathVariable Long id) {

        userService.deleteUser(id);

        return "User deleted successfully";
    }
    
    @PutMapping("/{id}/promote-admin")
    public String promoteToAdmin(@PathVariable Long id) {

        userService.promoteToAdmin(id);

        return "User promoted to administrator successfully";
    }
}