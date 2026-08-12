package com.study.fitlife.controllers;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.study.fitlife.entities.User;
import com.study.fitlife.projections.UserProjection;
import com.study.fitlife.services.UserService;
import com.study.fitlife.services.MembershipAccessService;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private MembershipAccessService membershipAccess;

    @PostMapping("/register")
    public User registerUser(@RequestBody User user) {
        return userService.registerUser(user);
    }

    @PutMapping("/{id}")
    public User updateUser(
            @PathVariable Long id,
            @RequestBody User user) {
        if (isStatusOnlyUpdate(user)) {
            membershipAccess.requireAdmin();
        } else {
            membershipAccess.requireCurrentUserOrStaff(id);
        }
        return userService.updateUser(id, user);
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

    @GetMapping("/{id}")
    public UserProjection getUserById(@PathVariable Long id) {
        membershipAccess.requireCurrentUserOrStaff(id);
        return userService.getUserById(id);
    }

    @GetMapping
    public List<UserProjection> getAllUsers() {
        membershipAccess.requireAdmin();
        return userService.getAllUsers();
    }

    @DeleteMapping("/{id}")
    public String deleteUser(@PathVariable Long id) {
        membershipAccess.requireAdmin();
        userService.deleteUser(id);

        return "User deleted successfully";
    }

    @PatchMapping("/{id}/active")
    public User setActiveStatus(@PathVariable Long id, @RequestBody Map<String, Boolean> payload) {
        membershipAccess.requireAdmin();
        Boolean active = payload.get("active");
        if (active == null) {
            throw new IllegalArgumentException("The active status is required.");
        }
        return userService.setActiveStatus(id, active);
    }
    
    @PutMapping("/{id}/promote-admin")
    public String promoteToAdmin(@PathVariable Long id) {
        membershipAccess.requireAdmin();
        userService.promoteToAdmin(id);

        return "User promoted to administrator successfully";
    }
}
