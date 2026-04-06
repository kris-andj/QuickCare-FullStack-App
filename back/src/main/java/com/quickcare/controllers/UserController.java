package com.quickcare.controllers;

import com.quickcare.enums.Role;
import com.quickcare.models.User;
import com.quickcare.models.request.user.UserApprovalRequest;
import com.quickcare.services.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/users") 
public class UserController {

    private final UserService userService;

    @Autowired
    public UserController(final UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<User> getUser(@PathVariable Long id) {
        Optional<User> user = userService.getUserById(id);

        if (user.isEmpty())
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);

        return ResponseEntity.ok(user.get());
    }

    @GetMapping
    public ResponseEntity<List<User>> getUsers(@RequestParam(required = false) String role) {
        if (role != null)
            return ResponseEntity.ok(userService.findUsersByRole(Role.valueOf(role)));

        return ResponseEntity.ok(userService.getAllUsers());
    }

    @PatchMapping("/{id}")
    public ResponseEntity<User> updateApprovalStatus(@PathVariable Long id,
            @RequestBody UserApprovalRequest approvalUpdate) {
        User updatedUser = userService.updateApproval(id, approvalUpdate.isApproved());
        return ResponseEntity.ok(updatedUser);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }
}
