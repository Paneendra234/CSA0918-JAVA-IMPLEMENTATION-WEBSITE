package com.hospital.management.controller;

import com.hospital.management.dto.PatientRegistrationDto;
import com.hospital.management.entity.Patient;
import com.hospital.management.service.PatientService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@Controller
public class PatientRegistrationController {

    @Autowired
    private PatientService patientService;

    @GetMapping({"/register", "/patient/register"})
    public String showRegistrationForm(Model model) {
        if (!model.containsAttribute("patientDto")) {
            model.addAttribute("patientDto", new PatientRegistrationDto());
        }
        return "patients/register";
    }

    @PostMapping("/patient/register")
    public String handleRegistration(@Valid @ModelAttribute("patientDto") PatientRegistrationDto dto, BindingResult bindingResult, RedirectAttributes redirectAttributes, Model model) {
        if (bindingResult.hasErrors()) {
            model.addAttribute("errorMessage", bindingResult.getAllErrors().get(0).getDefaultMessage());
            return "patients/register";
        }

        try {
            Patient patient = patientService.registerPatient(dto);
            redirectAttributes.addFlashAttribute("registrationSuccess", true);
            redirectAttributes.addFlashAttribute("generatedPatientCode", patient.getPatientCode());
            redirectAttributes.addFlashAttribute("registeredEmail", patient.getEmail());
            return "redirect:/login";
        } catch (IllegalArgumentException ex) {
            model.addAttribute("errorMessage", ex.getMessage());
            return "patients/register";
        }
    }
}
