package com.medimarket.backend.repository;

import com.medimarket.backend.entity.MedicalEquipment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MedicalEquipmentRepository extends JpaRepository<MedicalEquipment, Long> {
}