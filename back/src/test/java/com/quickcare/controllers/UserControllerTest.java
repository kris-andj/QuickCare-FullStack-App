package com.quickcare.controllers;

import com.quickcare.models.User;
import com.quickcare.services.UserService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Optional;

import static org.mockito.BDDMockito.given;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(UserController.class) // učitava samo UserController i vezane komponente
class UserControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private UserService userService;

    @Test
    void shouldReturnUserById() throws Exception {
        
        User user = User.builder().id(1L).name("Marko Markovic").email("marko@example.com")
                .license("LIC123456").specialization("Cardiology").approved(true)
                .role(com.quickcare.enums.Role.DOCTOR).build();
        given(userService.getUserById(1L)).willReturn(Optional.of(user));

        // When & Then
        mockMvc.perform(get("/users/1")).andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.name").value("Marko Markovic"))
                .andExpect(jsonPath("$.email").value("marko@example.com"));
    }

    @Test
    void shouldReturnNotFoundWhenUserDoesNotExist() throws Exception {
        given(userService.getUserById(99L)).willReturn(Optional.empty());

        mockMvc.perform(get("/users/99")).andExpect(status().isNotFound());
    }

    /*
     * @Test
     * void shouldRegisterUser() throws Exception {
     * String userJson = """
     * {
     * "name": "petar",
     * "email": "petar@example.com",
     * "healthCardNumber": "56287123456"
     * }
     * """;
     * 
     * // Dodajemo .with(csrf()) ako je Spring Security aktivan
     * mockMvc.perform(post("/auth/register") // Proveri da li je ovo tacna putanja
     * u AuthControlleru
     * .contentType(MediaType.APPLICATION_JSON)
     * .content(userJson))
     * .andExpect(status().isOk());
     * }
     */
}
