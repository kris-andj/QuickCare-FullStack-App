package com.quickcare.models.request.user;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserApprovalRequest {
    private boolean approved;
}
