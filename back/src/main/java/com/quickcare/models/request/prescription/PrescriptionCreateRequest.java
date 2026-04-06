package com.quickcare.models.request.prescription;

import java.time.LocalDate;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PrescriptionCreateRequest {
    private long doctorId;
    private long patientId;
    private String medication;
    private String dosage;
    private LocalDate expirationDate;
    private String doctorMessage;
}
