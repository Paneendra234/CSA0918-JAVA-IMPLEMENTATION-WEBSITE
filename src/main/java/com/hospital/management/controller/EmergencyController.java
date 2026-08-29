package com.hospital.management.controller;

import com.hospital.management.dto.EmergencyRequestDto;
import com.hospital.management.entity.EmergencyCase;
import com.hospital.management.service.BedService;
import com.hospital.management.service.DoctorService;
import com.hospital.management.service.EmergencyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
@RequestMapping("/emergency")
public class EmergencyController {

    @Autowired
    private EmergencyService emergencyService;

    @Autowired
    private BedService bedService;

    @Autowired
    private DoctorService doctorService;

    @GetMapping({"", "/dashboard"})
    public String emergencyDashboard(Model model) {
        model.addAttribute("activeEmergencies", emergencyService.getActiveEmergencies());
        model.addAttribute("availableBeds", bedService.getAvailableBedsCount());
        model.addAttribute("erDoctors", doctorService.getAvailableDoctorsCount());
        model.addAttribute("emergencies", emergencyService.getAllEmergencies());
        return "emergency/dashboard";
    }

    @GetMapping("/register")
    public String registerEmergencyForm(Model model) {
        model.addAttribute("emergencyDto", new EmergencyRequestDto());
        model.addAttribute("doctors", doctorService.getAllDoctors());
        model.addAttribute("availableBeds", bedService.getAllBeds().stream().filter(b -> "AVAILABLE".equals(b.getStatus())).toList());
        return "emergency/register";
    }

    @PostMapping("/register")
    public String saveEmergency(@ModelAttribute EmergencyRequestDto dto) {
        EmergencyCase emg = new EmergencyCase();
        emg.setPatientName(dto.getPatientName());
        emg.setAge(dto.getAge());
        emg.setGender(dto.getGender());
        emg.setArrivalMethod(dto.getArrivalMethod());
        emg.setPriority(dto.getPriority());
        emg.setSymptoms(dto.getSymptoms());
        emg.setAssignedDoctorName(dto.getAssignedDoctorName());

        if (dto.getBedId() != null) {
            bedService.getBedById(dto.getBedId()).ifPresent(emg::setBed);
        }

        emergencyService.registerEmergency(emg);
        return "redirect:/emergency/dashboard";
    }

    @PostMapping("/stage/{id}")
    public String advanceStage(@PathVariable Long id, @RequestParam String stage) {
        emergencyService.updateStage(id, stage);
        return "redirect:/emergency/dashboard";
    }
}
