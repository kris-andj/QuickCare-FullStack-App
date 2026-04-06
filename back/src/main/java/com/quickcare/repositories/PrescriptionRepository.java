package com.quickcare.repositories;

import com.quickcare.enums.PrescriptionStatus;
import com.quickcare.models.Prescription;
import com.quickcare.models.User;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PrescriptionRepository extends JpaRepository<Prescription, Long> {
    List<Prescription> findByStatus(PrescriptionStatus status);

    List<Prescription> findByDoctor(User doctor);

    List<Prescription> findByPatient(User patient);
}
