package com.quickcare.controllers;

import com.quickcare.enums.PrescriptionStatus;
import com.quickcare.models.Prescription;
import com.quickcare.models.request.prescription.PrescriptionCreateRequest;
import com.quickcare.models.request.prescription.PrescriptionUpdateStatusRequest;
import com.quickcare.services.PrescriptionService;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/prescriptions")
public class PrescriptionController {

    private final PrescriptionService prescriptionService;

    @Autowired
    public PrescriptionController(final PrescriptionService prescriptionService) {
        this.prescriptionService = prescriptionService;
    }

    @GetMapping
    public ResponseEntity<List<Prescription>> getPrescriptions(
            @RequestParam(required = false) Long doctorId,
            @RequestParam(required = false) Long patientId,
            @RequestParam(required = false) String status) {
        if (doctorId != null) {
            return ResponseEntity.ok(prescriptionService.findByDoctor(doctorId));
        }
        if (patientId != null) {
            return ResponseEntity.ok(prescriptionService.findByPatient(patientId));
        }
        if (status != null) {
            return ResponseEntity
                    .ok(prescriptionService.findByStatus(PrescriptionStatus.valueOf(status)));
        }
        return ResponseEntity.ok(prescriptionService.findAll());
    }

    @PostMapping
    public ResponseEntity<Prescription> createPrescription(
            @RequestBody PrescriptionCreateRequest prescription) {
        Prescription created = prescriptionService.savePrescription(prescription);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @PatchMapping("/{id}")
    public ResponseEntity<Prescription> updatePrescriptionStatus(@PathVariable Long id,
            @RequestBody PrescriptionUpdateStatusRequest updateRequest) {
        Prescription updated = prescriptionService.updateStatus(id,
                PrescriptionStatus.valueOf(updateRequest.getStatus()),
                updateRequest.getDoctorMessage());
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePrescription(@PathVariable Long id) {
        prescriptionService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
