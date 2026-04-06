package com.quickcare.models.request.appointment;

import lombok.*;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AppointmentCreateRequest {

    private Long doctorId;
    private Long patientId;
    private LocalDateTime date;
}
