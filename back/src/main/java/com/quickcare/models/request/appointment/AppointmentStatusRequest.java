package com.quickcare.models.request.appointment;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AppointmentStatusRequest {

    private String status;
}
