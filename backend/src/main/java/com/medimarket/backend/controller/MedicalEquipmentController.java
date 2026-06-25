package com.medimarket.backend.controller;

import com.medimarket.backend.entity.MedicalEquipment;
import com.medimarket.backend.service.MedicalEquipmentService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/api/equipment")
public class MedicalEquipmentController {

    private final MedicalEquipmentService service;

    public MedicalEquipmentController(MedicalEquipmentService service) {
        this.service = service;
    }

    @PostMapping
    public MedicalEquipment addEquipment(@RequestBody MedicalEquipment equipment) {
        return service.addEquipment(equipment);
    }

    @GetMapping
    public List<MedicalEquipment> getAllEquipment() {
        return service.getAllEquipment();
    }
}