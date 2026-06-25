package com.medimarket.backend.service;

import com.medimarket.backend.entity.MedicalEquipment;
import com.medimarket.backend.repository.MedicalEquipmentRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class MedicalEquipmentService {

    private final MedicalEquipmentRepository repository;

    public MedicalEquipmentService(MedicalEquipmentRepository repository) {
        this.repository = repository;
    }

    public MedicalEquipment addEquipment(MedicalEquipment equipment) {
        return repository.save(equipment);
    }

    public List<MedicalEquipment> getAllEquipment() {
        return repository.findAll();
    }
}