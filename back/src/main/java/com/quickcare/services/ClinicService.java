package com.quickcare.services;

import java.util.List;
import org.springframework.stereotype.Service;
import com.quickcare.models.Clinic;
import com.quickcare.repositories.ClinicRepository;

@Service
public class ClinicService {

    private final ClinicRepository clinicRepository;

    public ClinicService(ClinicRepository clinicRepository) {
        this.clinicRepository = clinicRepository;
    }

    public List<Clinic> getAllClinics() {
        return clinicRepository.findAll();
    }
}
