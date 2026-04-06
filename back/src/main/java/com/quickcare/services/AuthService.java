package com.quickcare.services;

import com.quickcare.models.request.auth.LoginRequest;
import com.quickcare.models.request.auth.RegisterRequest;
import com.quickcare.models.response.auth.AuthResponse;
import com.quickcare.enums.Role;
import com.quickcare.exceptions.auth.AuthenticationException;
import com.quickcare.exceptions.auth.EmailAlreadyRegisteredException;
import com.quickcare.models.User;
import com.quickcare.repositories.UserRepository;
import com.quickcare.utils.JwtUtils;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtils jwtUtils;

    public AuthService(final UserRepository userRepository, JwtUtils jwtUtils,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtils = jwtUtils;
    }

    public AuthResponse login(LoginRequest request) {
        // 1. Provera da li je email poslat
        if (request.getEmail() == null || request.getEmail().isEmpty()) {
            throw new AuthenticationException("Email mora biti unet");
        }

        // 2. Pronalaženje korisnika u bazi
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new AuthenticationException("Korisnik sa ovim email-om ne postoji"));

        // 3. Provera identiteta na osnovu uloge (Role)
        if (user.getRole() == Role.ADMIN) {
            // Admin se prijavljuje lozinkom
            if (request.getPassword() == null || user.getPassword() == null) {
                throw new AuthenticationException("Lozinka nije uneta ili ne postoji u bazi");
            }
            if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
                throw new AuthenticationException("Neispravna lozinka za administratora");
            }
        } else if (user.getRole() == Role.PATIENT) {
            // Pacijent se prijavljuje brojem zdravstvene knjižice
            if (request.getHealthCardNumber() == null
                    || !request.getHealthCardNumber().equals(user.getHealthCardNumber())) {
                throw new AuthenticationException("Neispravan broj zdravstvene knjižice");
            }
        } else if (user.getRole() == Role.DOCTOR) {
            // Doktor se prijavljuje brojem licence
            if (request.getLicense() == null || !request.getLicense().equals(user.getLicense())) {
                throw new AuthenticationException("Neispravan broj licence");
            }
        }

        // 4. Generisanje JWT tokena
        String token = jwtUtils.generateToken(user.getEmail(), user.getRole());

        // 5. Sakrivanje lozinke pre slanja odgovora klijentu (React-u)
        user.setPassword(null);

        return new AuthResponse(token, user);
    }

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new EmailAlreadyRegisteredException("Email je već registrovan");
        }

        
        Role role = Role.PATIENT;
        if (request.getLicense() != null && !request.getLicense().isEmpty()) {
            role = Role.DOCTOR;
        } else if (request.getPassword() != null && !request.getPassword().isEmpty()
                && request.getHealthCardNumber() == null) {
            // Ako ima password a nema zdravstvenu knjižicu, tretiramo ga kao Admina pri
            // registraciji
            role = Role.ADMIN;
        }

        User user = User.builder()
                .email(request.getEmail())
                .name(request.getName())
                .healthCardNumber(request.getHealthCardNumber())
                .password(request.getPassword() != null ? passwordEncoder.encode(request.getPassword()) : null)
                .role(role)
                .specialization(request.getSpecialization())
                .approved(role == Role.DOCTOR ? false : null)
                .build();

        User savedUser = userRepository.save(user);
        String token = jwtUtils.generateToken(savedUser.getEmail(), savedUser.getRole());

        return new AuthResponse(token, savedUser);
    }
}