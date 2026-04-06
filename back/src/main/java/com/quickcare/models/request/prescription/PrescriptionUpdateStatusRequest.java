package com.quickcare.models.request.prescription;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PrescriptionUpdateStatusRequest {
    private String status;
    private String doctorMessage;
}
