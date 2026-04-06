package com.quickcare.controllers;

import java.util.List;
import com.quickcare.enums.AppointmentStatus;
import com.quickcare.models.Appointment;
import com.quickcare.models.request.appointment.AppointmentCreateRequest;
import com.quickcare.models.request.appointment.AppointmentStatusRequest;
import com.quickcare.services.AppointmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/appointments")
public class AppointmentController {

    private final AppointmentService appointmentService;

    @Autowired
    public AppointmentController(final AppointmentService appointmentService) {
        this.appointmentService = appointmentService;
    }

    @GetMapping
    public ResponseEntity<List<Appointment>> getAppointments(
            @RequestParam(required = false) Long patientId,
            @RequestParam(required = false) Long doctorId) {
        if (patientId != null && doctorId != null) {
            return ResponseEntity.ok(appointmentService.getAppointmentsByPatientAndDoctor(patientId, doctorId));
        }
        if (patientId != null) {
            return ResponseEntity.ok(appointmentService.getAppointmentsByPatient(patientId));
        }
        if (doctorId != null) {
            return ResponseEntity.ok(appointmentService.getAppointmentsByDoctor(doctorId));
        }
        return ResponseEntity.ok(appointmentService.getAllAppointments());

    }

    @PostMapping
    public ResponseEntity<Appointment> createAppointment(
            @RequestBody AppointmentCreateRequest appointment) {
        Appointment created = appointmentService.saveAppointment(appointment.getDoctorId(),
                appointment.getPatientId(), appointment.getDate());
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @PatchMapping("/{id}")
    public ResponseEntity<Appointment> updateStatus(@PathVariable Long id,
            @RequestBody AppointmentStatusRequest statusUpdate) {
        Appointment updated = appointmentService.updateAppointmentStatus(id,
                AppointmentStatus.valueOf(statusUpdate.getStatus()));
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAppointment(@PathVariable Long id) {
        appointmentService.deleteAppointment(id);
        return ResponseEntity.noContent().build();
    }
}
