package com.quickcare.exceptions.prescription;

import com.quickcare.exceptions.ResourceNotFoundException;

public class PrescriptionNotFoundException extends ResourceNotFoundException {
    public PrescriptionNotFoundException(String message) {
        super(message);
    }

    public PrescriptionNotFoundException(String message, Throwable cause) {
        super(message, cause);
    }
}
