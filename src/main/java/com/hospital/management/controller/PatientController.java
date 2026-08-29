package com.hospital.management.controller;

import com.hospital.management.entity.Patient;
import com.hospital.management.service.ConsultationService;
import com.hospital.management.service.PatientService;
import com.hospital.management.service.TokenService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Controller
@RequestMapping("/patients")
public class PatientController {

    @Autowired
    private PatientService patientService;

    @Autowired
    private TokenService tokenService;

    @Autowired
    private ConsultationService consultationService;

    @GetMapping
    public String listPatients(@RequestParam(required = false) String query, Model model) {
        List<Patient> patients = patientService.searchPatients(query);
        model.addAttribute("patients", patients);
        model.addAttribute("query", query);
        return "patients/list";
    }

    @GetMapping("/new")
    public String newPatientForm(Model model) {
        model.addAttribute("patient", new Patient());
        return "patients/form";
    }

    @PostMapping("/save")
    public String savePatient(@ModelAttribute Patient patient) {
        patientService.savePatient(patient);
        return "redirect:/patients";
    }

    @GetMapping("/profile/{id}")
    public String patientProfile(@PathVariable Long id, Model model) {
        Patient patient = patientService.getPatientById(id)
                .orElseThrow(() -> new IllegalArgumentException("Invalid patient ID: " + id));

        model.addAttribute("patient", patient);
        model.addAttribute("tokens", tokenService.getAllTokens().stream().filter(t -> t.getPatient().getId().equals(id)).toList());
        model.addAttribute("consultations", consultationService.getConsultationsByPatient(id));
        return "patients/profile";
    }

    @GetMapping("/delete/{id}")
    public String deletePatient(@PathVariable Long id) {
        patientService.deletePatient(id);
        return "redirect:/patients";
    }
}
