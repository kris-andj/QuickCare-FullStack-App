package com.quickcare.models.request.auth;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RegisterRequest {
    private String name;
    private String email;
    private String password;
    private String healthCardNumber;
    private String license;
    private String specialization;
}
