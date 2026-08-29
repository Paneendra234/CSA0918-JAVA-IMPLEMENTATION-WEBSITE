package com.hospital.management.controller;

import com.hospital.management.entity.Consultation;
import com.hospital.management.entity.Doctor;
import com.hospital.management.entity.Patient;
import com.hospital.management.entity.Token;
import com.hospital.management.security.CustomUserDetails;
import com.hospital.management.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Controller
@RequestMapping("/doctor")
public class DoctorController {

    @Autowired
    private DoctorService doctorService;

    @Autowired
    private TokenService tokenService;

    @Autowired
    private ConsultationService consultationService;

    @Autowired
    private PatientService patientService;

    @Autowired
    private DepartmentService departmentService;

    @Autowired
    private EmergencyService emergencyService;

    @GetMapping("/dashboard")
    public String doctorDashboard(Model model) {
        Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        Doctor defaultDoctor = doctorService.getAllDoctors().isEmpty() ? null : doctorService.getAllDoctors().get(0);
        Doctor matchedDoctor = defaultDoctor;

        if (principal instanceof CustomUserDetails) {
            String email = ((CustomUserDetails) principal).getUsername();
            matchedDoctor = doctorService.getAllDoctors().stream()
                    .filter(d -> d.getEmail() != null && d.getEmail().equalsIgnoreCase(email))
                    .findFirst().orElse(defaultDoctor);
        }

        final Doctor doctor = matchedDoctor;

        List<Token> waitingQueue = tokenService.getPrioritizedWaitingQueue(doctor.getDepartment().getId());
        List<Token> allTokens = tokenService.getAllTokens().stream().filter(t -> t.getDepartment().getId().equals(doctor.getDepartment().getId())).toList();

        Token inConsult = allTokens.stream().filter(t -> "IN_CONSULTATION".equals(t.getStatus()) || "CALLED".equals(t.getStatus())).findFirst().orElse(null);

        model.addAttribute("doctor", doctor);
        model.addAttribute("waitingQueue", waitingQueue);
        model.addAttribute("inConsult", inConsult);
        model.addAttribute("completedCount", allTokens.stream().filter(t -> "COMPLETED".equals(t.getStatus())).count());
        model.addAttribute("emergencies", emergencyService.getActiveEmergencies());

        return "doctors/dashboard";
    }

    @GetMapping("/list")
    public String listDoctors(Model model) {
        model.addAttribute("doctors", doctorService.getAllDoctors());
        model.addAttribute("departments", departmentService.getAllDepartments());
        return "doctors/list";
    }

    @PostMapping("/save")
    public String saveDoctor(@ModelAttribute Doctor doctor, @RequestParam Long departmentId) {
        departmentService.getDepartmentById(departmentId).ifPresent(doctor::setDepartment);
        doctorService.saveDoctor(doctor);
        return "redirect:/doctor/list";
    }

    @GetMapping("/consultation/{tokenId}")
    public String consultationForm(@PathVariable Long tokenId, Model model) {
        Token token = tokenService.getTokenById(tokenId)
                .orElseThrow(() -> new IllegalArgumentException("Token not found: " + tokenId));

        model.addAttribute("token", token);
        model.addAttribute("patient", token.getPatient());
        model.addAttribute("doctor", token.getDoctor() != null ? token.getDoctor() : doctorService.getAllDoctors().get(0));
        model.addAttribute("consultation", new Consultation());

        return "consultations/form";
    }

    @PostMapping("/consultation/save")
    public String saveConsultation(@ModelAttribute Consultation consultation, @RequestParam Long patientId, @RequestParam Long doctorId, @RequestParam(required = false) Long tokenId, @RequestParam(required = false) String medicationsStr) {
        Patient p = patientService.getPatientById(patientId).orElseThrow();
        Doctor d = doctorService.getDoctorById(doctorId).orElseThrow();

        consultation.setPatient(p);
        consultation.setDoctor(d);

        consultationService.completeConsultation(consultation, null, tokenId);
        return "redirect:/doctor/dashboard";
    }
}
