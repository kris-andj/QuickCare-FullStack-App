package com.quickcare.repositories;

import com.quickcare.models.Appointment;
import com.quickcare.models.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

// kao templejti u C++ ono sa ::
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByPatient(User patient);

    List<Appointment> findByDoctor(User doctor);

    List<Appointment> findByPatientAndDoctor(User patient, User doctor);
}
// Jpa repozitorijum je paket iz springa koji se koristi kao alat za pristupanje
// bazi on ima predefinisane metode za pristupanje bazi
