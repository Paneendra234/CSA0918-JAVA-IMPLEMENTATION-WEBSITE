package com.hospital.management.controller;

import com.hospital.management.entity.Bed;
import com.hospital.management.service.BedService;
import com.hospital.management.service.PatientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Controller
@RequestMapping("/beds")
public class BedController {

    @Autowired
    private BedService bedService;

    @Autowired
    private PatientService patientService;

    @GetMapping
    public String listBeds(@RequestParam(required = false, defaultValue = "ALL") String dept, Model model) {
        List<Bed> beds = "ALL".equalsIgnoreCase(dept) ? bedService.getAllBeds() : bedService.getBedsByDepartment(dept);

        model.addAttribute("beds", beds);
        model.addAttribute("activeDept", dept);
        model.addAttribute("totalCount", bedService.getAllBeds().size());
        model.addAttribute("availableCount", bedService.getAvailableBedsCount());
        model.addAttribute("patients", patientService.getAllPatients());

        return "beds/list";
    }

    @PostMapping("/assign")
    public String assignBed(@RequestParam Long bedId, @RequestParam Long patientId) {
        patientService.getPatientById(patientId).ifPresent(patient -> {
            bedService.assignPatientToBed(bedId, patient.getPatientCode(), patient.getFullName());
        });
        return "redirect:/beds";
    }

    @PostMapping("/status/{id}")
    public String updateBedStatus(@PathVariable Long id, @RequestParam String status) {
        bedService.updateBedStatus(id, status);
        return "redirect:/beds";
    }
}
