package com.quickcare.services;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;
import com.quickcare.enums.AppointmentStatus;
import com.quickcare.exceptions.appointment.AppointmentNotFoundException;
import com.quickcare.exceptions.user.UserNotFoundException;
import com.quickcare.models.Appointment;
import com.quickcare.models.User;
import com.quickcare.repositories.AppointmentRepository;
import com.quickcare.repositories.UserRepository;

@Service
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final UserRepository userRepository;

    public AppointmentService(final AppointmentRepository appointmentRepository,
            UserRepository userRepository) {
        this.appointmentRepository = appointmentRepository;
        this.userRepository = userRepository;
    }

    public List<Appointment> getAppointmentsByPatientAndDoctor(Long patientId, Long doctorId) {
        Optional<User> patient = userRepository.findById(patientId);
        Optional<User> doctor = userRepository.findById(doctorId);
        if (patient.isEmpty()) {
            throw new UserNotFoundException("Patient not found with ID: " + patientId);
        }
        if (doctor.isEmpty()) {
            throw new UserNotFoundException("Doctor not found with ID: " + doctorId);
        }

        return appointmentRepository.findByPatientAndDoctor(doctor.get(), patient.get());
    }

    public List<Appointment> getAppointmentsByPatient(Long patientId) {
        Optional<User> patient = userRepository.findById(patientId);
        if (patient.isEmpty()) {
            throw new UserNotFoundException("Patient not found with ID: " + patientId);
        }

        return appointmentRepository.findByPatient(patient.get());
    }

    public List<Appointment> getAppointmentsByDoctor(Long doctorId) {
        Optional<User> patient = userRepository.findById(doctorId);
        if (patient.isEmpty()) {
            throw new UserNotFoundException("Doctor not found with ID: " + doctorId);
        }

        return appointmentRepository.findByDoctor(patient.get());
    }

    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    public Appointment saveAppointment(Long doctorId, Long patientId, LocalDateTime date) {
        Appointment appointment = Appointment.builder()
                .doctor(userRepository.findById(doctorId).orElseThrow(
                        () -> new UserNotFoundException("Doctor not found with ID: " + doctorId)))
                .patient(userRepository.findById(patientId).orElseThrow(
                        () -> new UserNotFoundException("Patient not found with ID: " + patientId)))
                .date(date).status(AppointmentStatus.PENDING).build();

        return appointmentRepository.save(appointment);
    }

    public Appointment updateAppointmentStatus(Long id, AppointmentStatus status) {
        Optional<Appointment> appointmentOpt = appointmentRepository.findById(id);
        if (appointmentOpt.isEmpty()) {
            throw new AppointmentNotFoundException("Appointment not found with id: " + id);
        }

        Appointment appointment = appointmentOpt.get();
        appointment.setStatus(status);
        return appointmentRepository.save(appointment);
    }

    public boolean deleteAppointment(Long id) {
        if (appointmentRepository.existsById(id)) {
            appointmentRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
