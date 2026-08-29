package com.hospital.management.controller;

import com.hospital.management.entity.Appointment;
import com.hospital.management.service.AppointmentService;
import com.hospital.management.service.DepartmentService;
import com.hospital.management.service.DoctorService;
import com.hospital.management.service.PatientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@Controller
@RequestMapping("/appointments")
public class AppointmentController {

    @Autowired
    private AppointmentService appointmentService;

    @Autowired
    private PatientService patientService;

    @Autowired
    private DoctorService doctorService;

    @Autowired
    private DepartmentService departmentService;

    @GetMapping
    public String listAppointments(Model model) {
        model.addAttribute("appointments", appointmentService.getAllAppointments());
        model.addAttribute("patients", patientService.getAllPatients());
        model.addAttribute("doctors", doctorService.getAllDoctors());
        model.addAttribute("departments", departmentService.getAllDepartments());
        return "appointments/list";
    }

    @PostMapping("/book")
    public String bookAppointment(@RequestParam Long patientId, @RequestParam Long doctorId, @RequestParam Long departmentId, @RequestParam String date, @RequestParam String timeSlot, @RequestParam String type) {
        LocalDate aptDate = LocalDate.parse(date);
        appointmentService.bookAppointment(patientId, doctorId, departmentId, aptDate, timeSlot, type);
        return "redirect:/appointments";
    }

    @PostMapping("/status/{id}")
    public String updateStatus(@PathVariable Long id, @RequestParam String status) {
        appointmentService.updateStatus(id, status);
        return "redirect:/appointments";
    }
}
