package com.quickcare.controllers;

import com.quickcare.services.AuthService;
import com.quickcare.exceptions.auth.AuthenticationException;
import com.quickcare.models.request.auth.*;
import com.quickcare.models.response.auth.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AuthService authService;

    @Autowired
    public AuthController(final AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest loginRequest) {
        if (loginRequest.getEmail() == null && loginRequest.getPassword() == null
                && loginRequest.getHealthCardNumber() == null && loginRequest.getLicense() == null) {
            throw new AuthenticationException("Invalid request body");
        }

        AuthResponse authResponse = authService.login(loginRequest);
        return ResponseEntity.ok(authResponse);
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody RegisterRequest registerRequest) {
        if (registerRequest.getName() == null ||
                registerRequest.getEmail() == null ||
                (registerRequest.getPassword() == null &&
                        registerRequest.getHealthCardNumber() == null && registerRequest.getLicense() == null)) {
            throw new AuthenticationException("Invalid request body");
        }

        AuthResponse authResponse = authService.register(registerRequest);
        return ResponseEntity.ok(authResponse);
    }
}
