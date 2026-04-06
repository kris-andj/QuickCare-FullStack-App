package com.quickcare.repositories;

import com.quickcare.enums.Role;
import com.quickcare.models.User;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    List<User> findByRoleAndApproved(Role role, Boolean approved);

    Optional<User> findByHealthCardNumber(String healthCardNumber);

    Optional<User> findByLicense(String license);

    List<User> findByRole(Role valueOf);

}
