package com.quickcare.services;

import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;
import com.quickcare.enums.PrescriptionStatus;
import com.quickcare.exceptions.auth.AuthenticationException;
import com.quickcare.exceptions.prescription.PrescriptionNotFoundException;
import com.quickcare.exceptions.user.UserNotFoundException;
import com.quickcare.models.Prescription;
import com.quickcare.models.User;
import com.quickcare.models.request.prescription.PrescriptionCreateRequest;
import com.quickcare.repositories.PrescriptionRepository;
import com.quickcare.repositories.UserRepository;

@Service
public class PrescriptionService {

    private final PrescriptionRepository prescriptionRepository;
    private final UserRepository userRepository;

    public PrescriptionService(final PrescriptionRepository prescriptionRepository,
            UserRepository userRepository) {
        this.prescriptionRepository = prescriptionRepository;
        this.userRepository = userRepository;
    }

    public List<Prescription> findByDoctor(Long doctorId) {
        Optional<User> doctor = userRepository.findById(doctorId);
        if (doctor.isEmpty()) {
            throw new UserNotFoundException("Doctor not found with ID: " + doctorId);
        }

        return prescriptionRepository.findByDoctor(doctor.get());
    }

    public List<Prescription> findByPatient(long patientId) {
        Optional<User> patient = userRepository.findById(patientId);
        if (patient.isEmpty()) {
            throw new UserNotFoundException("Patient not found with ID: " + patientId);
        }

        return prescriptionRepository.findByPatient(patient.get());
    }

    public List<Prescription> findByStatus(PrescriptionStatus status) {
        return prescriptionRepository.findByStatus(status);
    }

    public List<Prescription> findAll() {
        return prescriptionRepository.findAll();
    }

    public Prescription savePrescription(PrescriptionCreateRequest prescriptionCreate) {
        Prescription prescription = Prescription.builder()
                .doctor(userRepository.findById(prescriptionCreate.getDoctorId())
                        .orElseThrow(() -> new UserNotFoundException(
                                "Doctor not found with ID: " + prescriptionCreate.getDoctorId())))
                .patient(userRepository.findById(prescriptionCreate.getPatientId())
                        .orElseThrow(() -> new UserNotFoundException(
                                "Patient not found with ID: " + prescriptionCreate.getPatientId())))
                .medication(prescriptionCreate.getMedication())
                .dosage(prescriptionCreate.getDosage()).status(PrescriptionStatus.ACTIVE)
                .expirationDate(prescriptionCreate.getExpirationDate())
                .doctorMessage(prescriptionCreate.getDoctorMessage()).build();

        return prescriptionRepository.save(prescription);
    }

    public Prescription updateStatus(Long id, PrescriptionStatus status, String doctorMessage, Long doctorId) {
        // 1. Proveri da li doktor postoji
        User doctor = userRepository.findById(doctorId)
                .orElseThrow(() -> new UserNotFoundException("Doctor not found"));

        // 2. Proveri da li je on "General Practitioner"
        if (!"General Practitioner".equalsIgnoreCase(doctor.getSpecialization())) {
            throw new AuthenticationException("Samo doktori opšte prakse mogu upravljati receptima.");
        }

        Prescription prescription = prescriptionRepository.findById(id)
                .orElseThrow(() -> new PrescriptionNotFoundException("Prescription not found"));

        prescription.setStatus(status);
        prescription.setDoctorMessage(doctorMessage);
        return prescriptionRepository.save(prescription);
    }

    public void deleteById(Long id) {
        prescriptionRepository.deleteById(id);
    }
}
