package com.hospital.management.controller;

import com.hospital.management.dto.TriageRequestDto;
import com.hospital.management.entity.EmergencyCase;
import com.hospital.management.entity.TriageRecord;
import com.hospital.management.service.EmergencyService;
import com.hospital.management.service.TriageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

@Controller
@RequestMapping("/triage")
public class TriageController {

    @Autowired
    private TriageService triageService;

    @Autowired
    private EmergencyService emergencyService;

    @GetMapping
    public String triageForm(Model model) {
        model.addAttribute("triageDto", new TriageRequestDto());
        return "triage/form";
    }

    @PostMapping("/calculate")
    public String calculateAndRegister(@ModelAttribute TriageRequestDto dto, Model model) {
        String priority = triageService.calculatePriority(dto.getHeartRate(), dto.getOxygenLevel(), dto.getBodyTemperature(), dto.getConsciousnessLevel(), dto.getSymptoms());

        EmergencyCase emg = new EmergencyCase();
        emg.setPatientName(dto.getPatientName());
        emg.setAge(dto.getAge());
        emg.setGender(dto.getGender());
        emg.setPriority(priority);
        emg.setSymptoms(dto.getSymptoms());

        EmergencyCase saved = emergencyService.registerEmergency(emg);

        TriageRecord record = new TriageRecord(saved, dto.getHeartRate(), dto.getBloodPressure(), dto.getOxygenLevel(), dto.getBodyTemperature(), dto.getRespiratoryRate(), dto.getConsciousnessLevel(), priority);
        triageService.saveTriageRecord(record);

        return "redirect:/emergency/dashboard";
    }
}
