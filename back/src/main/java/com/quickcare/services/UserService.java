package com.quickcare.services;

import com.quickcare.enums.Role;
import com.quickcare.exceptions.user.UserNotFoundException;
import com.quickcare.models.User;
import com.quickcare.repositories.UserRepository;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(final UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public List<User> findUsersByRole(Role valueOf) {
        return userRepository.findByRole(valueOf);
    }

    public Optional<User> getUserById(Long userId) {
        return userRepository.findById(userId);
    }

    public List<User> findUsersByRoleAndApproval(Role role, Boolean approved) {
        return userRepository.findByRoleAndApproved(role, approved);
    }

    public User updateApproval(Long id, boolean approved) {
        Optional<User> userOpt = userRepository.findById(id);
        if (userOpt.isEmpty()) {
            throw new UserNotFoundException("User not found with id: " + id);
        }

        User user = userOpt.get();
        user.setApproved(approved);
        return userRepository.save(user);
    }

    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
}
