package com.quickcare.models;

import com.quickcare.enums.*;  //* importuje sve iz tog paketa
import jakarta.persistence.*;
import lombok.*;

@Entity   //obavezan
@Table(name = "users")   //naziv tabele u bazi
@Data   //pravi get i set i tostring...
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String email;

    private String password; // admin

    private String healthCardNumber; // patient

    private String license; // doctor
    private String specialization;
    private Boolean approved;

    private String image;

    @Enumerated(EnumType.STRING)
    private Role role;
}