package com.hospital.management.controller;

import com.hospital.management.service.BedService;
import com.hospital.management.service.EmergencyService;
import com.hospital.management.service.PatientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class NurseController {

    @Autowired
    private BedService bedService;

    @Autowired
    private EmergencyService emergencyService;

    @Autowired
    private PatientService patientService;

    @GetMapping("/nurse/dashboard")
    public String nurseDashboard(Model model) {
        model.addAttribute("availableBeds", bedService.getAvailableBedsCount());
        model.addAttribute("occupiedBeds", bedService.getAllBeds().stream().filter(b -> "OCCUPIED".equals(b.getStatus())).count());
        model.addAttribute("emergencies", emergencyService.getActiveEmergencies());
        model.addAttribute("beds", bedService.getAllBeds());
        model.addAttribute("patients", patientService.getAllPatients());
        return "nurse/dashboard";
    }
}
