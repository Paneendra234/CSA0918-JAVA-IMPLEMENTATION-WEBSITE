package com.hospital.management.controller;

import com.hospital.management.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/admin")
public class AdminController {

    @Autowired
    private PatientService patientService;

    @Autowired
    private AppointmentService appointmentService;

    @Autowired
    private TokenService tokenService;

    @Autowired
    private EmergencyService emergencyService;

    @Autowired
    private BedService bedService;

    @Autowired
    private DoctorService doctorService;

    @Autowired
    private ConsultationService consultationService;

    @Autowired
    private AuditLogService auditLogService;

    @Autowired
    private DepartmentService departmentService;

    @GetMapping("/dashboard")
    public String adminDashboard(Model model) {
        model.addAttribute("totalPatients", patientService.getTotalPatientsCount());
        model.addAttribute("todayAppointments", appointmentService.getTodayAppointmentsCount());
        model.addAttribute("waitingPatients", tokenService.getWaitingTokensCount());
        model.addAttribute("activeTokens", tokenService.getActiveTokensCount());
        model.addAttribute("emergencyCases", emergencyService.getActiveEmergencyCount());
        model.addAttribute("availableBeds", bedService.getAvailableBedsCount());
        model.addAttribute("availableDoctors", doctorService.getAvailableDoctorsCount());
        model.addAttribute("completedConsultations", consultationService.getCompletedConsultationsCount());

        model.addAttribute("departments", departmentService.getAllDepartments());
        model.addAttribute("emergencies", emergencyService.getActiveEmergencies());
        model.addAttribute("auditLogs", auditLogService.getRecentAuditLogs());

        return "admin/dashboard";
    }
}
