package com.hospital.management.controller;

import com.hospital.management.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/reports")
public class ReportController {

    @Autowired
    private PatientService patientService;

    @Autowired
    private TokenService tokenService;

    @Autowired
    private BedService bedService;

    @Autowired
    private EmergencyService emergencyService;

    @GetMapping
    public String reportsDashboard(Model model) {
        model.addAttribute("totalPatients", patientService.getTotalPatientsCount());
        model.addAttribute("totalBeds", bedService.getAllBeds().size());
        model.addAttribute("availableBeds", bedService.getAvailableBedsCount());
        model.addAttribute("occupiedBeds", bedService.getAllBeds().stream().filter(b -> "OCCUPIED".equals(b.getStatus())).count());
        model.addAttribute("emergencyCount", emergencyService.getAllEmergencies().size());
        return "reports/index";
    }
}
