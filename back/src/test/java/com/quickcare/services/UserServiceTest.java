package com.quickcare.services;

import com.quickcare.models.User;
import com.quickcare.repositories.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.BDDMockito.given;
import static org.mockito.Mockito.verify;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private UserService userService;

    private User testDoctor1, testPatient2;

    @BeforeEach
    void setUp() {
        testDoctor1 = User.builder()
                .id(1L)
                .name("Marko Markovic")
                .email("marko@example.com")
                .license("LIC123456")
                .specialization("Cardiology")
                .approved(true)
                .role(com.quickcare.enums.Role.DOCTOR)
                .build();

        testPatient2 = User.builder()
                .id(2L)
                .name("Jelena Jovanovic")
                .email("jelena@example.com")
                .healthCardNumber("HC789012")
                .role(com.quickcare.enums.Role.PATIENT)
                .build();
    }

    @Test
    void shouldReturnUserWhenFoundById() {
        // Given
        given(userRepository.findById(1L)).willReturn(Optional.of(testDoctor1));
        given(userRepository.findById(2L)).willReturn(Optional.of(testPatient2));

        // When
        Optional<User> result1 = userService.getUserById(1L);
        Optional<User> result2 = userService.getUserById(2L);

        // Then
        assertTrue(result1.isPresent());
        assertEquals("marko@example.com", result1.get().getEmail());

        assertTrue(result2.isPresent());
        assertEquals("jelena@example.com", result2.get().getEmail());

        verify(userRepository).findById(1L);
        verify(userRepository).findById(2L);
    }

    @Test
    void shouldReturnEmptyWhenUserNotFound() {

        given(userRepository.findById(99L)).willReturn(Optional.empty());

        Optional<User> result = userService.getUserById(99L);

        assertFalse(result.isPresent(), "Očekuje se da Optional bude prazan ako korisnik ne postoji");
        verify(userRepository).findById(99L);
    }
}