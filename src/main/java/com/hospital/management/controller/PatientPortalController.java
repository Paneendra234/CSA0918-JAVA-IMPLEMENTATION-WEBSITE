package com.hospital.management.controller;

import com.hospital.management.dto.PatientUpdateDto;
import com.hospital.management.entity.Appointment;
import com.hospital.management.entity.Consultation;
import com.hospital.management.entity.Patient;
import com.hospital.management.entity.Token;
import com.hospital.management.security.CustomUserDetails;
import com.hospital.management.service.AppointmentService;
import com.hospital.management.service.ConsultationService;
import com.hospital.management.service.PatientService;
import com.hospital.management.service.TokenService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.util.List;

@Controller
@RequestMapping("/patient")
public class PatientPortalController {

    @Autowired
    private PatientService patientService;

    @Autowired
    private TokenService tokenService;

    @Autowired
    private AppointmentService appointmentService;

    @Autowired
    private ConsultationService consultationService;

    private Patient getAuthenticatedPatient() {
        Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        String email = null;

        if (principal instanceof CustomUserDetails) {
            email = ((CustomUserDetails) principal).getUsername();
        } else if (principal instanceof UserDetails) {
            email = ((UserDetails) principal).getUsername();
        } else if (principal instanceof String) {
            email = (String) principal;
        }

        if ((email == null || email.isBlank()) && SecurityContextHolder.getContext().getAuthentication() != null) {
            email = SecurityContextHolder.getContext().getAuthentication().getName();
        }

        if (email == null) {
            throw new IllegalStateException("User not authenticated!");
        }

        String targetEmail = email;
        return patientService.getPatientByEmail(targetEmail)
                .orElseGet(() -> patientService.getAllPatients().stream()
                        .filter(p -> p.getUser() != null && targetEmail.equalsIgnoreCase(p.getUser().getEmail()))
                        .findFirst()
                        .orElseThrow(() -> new IllegalStateException("No patient record found for user: " + targetEmail)));
    }

    @Autowired
    private com.hospital.management.service.MedicalRecordService medicalRecordService;

    @Autowired
    private com.hospital.management.service.NotificationService notificationService;

    @GetMapping({"/dashboard", "/portal"})
    public String patientDashboard(Model model) {
        Patient patient = getAuthenticatedPatient();

        List<Token> myTokens = tokenService.getAllTokens().stream()
                .filter(t -> t.getPatient().getId().equals(patient.getId()))
                .toList();

        Token activeToken = myTokens.stream()
                .filter(t -> "WAITING".equals(t.getStatus()) || "IN_CONSULTATION".equals(t.getStatus()) || "CALLED".equals(t.getStatus()))
                .findFirst().orElse(null);

        int queuePosition = activeToken != null ? tokenService.getQueuePosition(activeToken) : 0;
        List<Appointment> myAppointments = appointmentService.getAppointmentsByPatient(patient.getId());
        List<Consultation> myConsultations = consultationService.getConsultationsByPatient(patient.getId());
        List<com.hospital.management.entity.MedicalRecord> myRecords = medicalRecordService.getRecordsForPatient(patient.getId());
        List<com.hospital.management.entity.Notification> notifications = notificationService.getRecentNotifications();

        model.addAttribute("patient", patient);
        model.addAttribute("activeToken", activeToken);
        model.addAttribute("queuePosition", queuePosition);
        model.addAttribute("appointments", myAppointments);
        model.addAttribute("consultations", myConsultations);
        model.addAttribute("medicalRecords", myRecords);
        model.addAttribute("notifications", notifications);

        return "patients/portal";
    }

    @GetMapping("/profile")
    public String viewMyProfile(Model model) {
        Patient patient = getAuthenticatedPatient();
        model.addAttribute("patient", patient);
        return "patients/my-profile";
    }

    @GetMapping("/profile/edit")
    public String editMyProfile(Model model) {
        Patient patient = getAuthenticatedPatient();
        PatientUpdateDto dto = new PatientUpdateDto();
        dto.setFullName(patient.getFullName());
        dto.setPhone(patient.getPhone());
        dto.setAddress(patient.getAddress());
        dto.setBloodGroup(patient.getBloodGroup());
        dto.setEmergencyContact(patient.getEmergencyContact());
        dto.setMedicalHistory(patient.getMedicalHistory());
        dto.setAllergies(patient.getAllergies());

        model.addAttribute("patient", patient);
        model.addAttribute("patientDto", dto);
        return "patients/edit-profile";
    }

    @PostMapping("/profile/update")
    public String updateMyProfile(@ModelAttribute PatientUpdateDto dto, RedirectAttributes redirectAttributes) {
        Patient patient = getAuthenticatedPatient();
        patientService.updatePatientProfile(patient.getEmail(), dto);

        redirectAttributes.addFlashAttribute("successMessage", "Profile updated successfully.");
        return "redirect:/patient/profile";
    }

    @GetMapping("/appointments")
    public String viewMyAppointments(Model model) {
        return "redirect:/appointments";
    }

    @GetMapping("/tokens")
    public String viewMyTokens(Model model) {
        return "redirect:/tokens";
    }

    @GetMapping("/medical-history")
    public String viewMyHistory(Model model) {
        return "redirect:/medical-records";
    }
}
