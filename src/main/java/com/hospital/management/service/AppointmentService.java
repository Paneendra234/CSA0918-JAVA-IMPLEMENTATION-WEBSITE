package com.hospital.management.service;

import com.hospital.management.entity.Appointment;
import com.hospital.management.entity.Department;
import com.hospital.management.entity.Doctor;
import com.hospital.management.entity.Patient;
import com.hospital.management.repository.AppointmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class AppointmentService {

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private PatientService patientService;

    @Autowired
    private DoctorService doctorService;

    @Autowired
    private DepartmentService departmentService;

    @Autowired
    private AuditLogService auditLogService;

    @Autowired
    private NotificationService notificationService;

    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    public Optional<Appointment> getAppointmentById(Long id) {
        return appointmentRepository.findById(id);
    }

    public List<Appointment> getAppointmentsByPatient(Long patientId) {
        return appointmentRepository.findByPatientId(patientId);
    }

    public Appointment bookAppointment(Long patientId, Long doctorId, Long departmentId, LocalDate date, String timeSlot, String type) {
        Patient patient = patientService.getPatientById(patientId)
                .orElseThrow(() -> new IllegalArgumentException("Patient not found: " + patientId));
        Doctor doctor = doctorService.getDoctorById(doctorId)
                .orElseThrow(() -> new IllegalArgumentException("Doctor not found: " + doctorId));
        Department dept = departmentService.getDepartmentById(departmentId)
                .orElseThrow(() -> new IllegalArgumentException("Department not found: " + departmentId));

        String code = "APT-" + (500 + appointmentRepository.count() + 1);

        Appointment appointment = new Appointment(code, patient, doctor, dept, date, timeSlot, type);
        Appointment saved = appointmentRepository.save(appointment);

        auditLogService.logAction("Patient/Staff", "Appointment Booked", code + " for " + patient.getFullName() + " on " + date);
        notificationService.createNotification("Appointment Booked", "Appointment confirmed for " + patient.getFullName() + " on " + date + " at " + timeSlot, "appointment");

        return saved;
    }

    public Appointment updateStatus(Long appointmentId, String newStatus) {
        Appointment apt = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new IllegalArgumentException("Appointment not found: " + appointmentId));

        apt.setStatus(newStatus);
        Appointment saved = appointmentRepository.save(apt);
        auditLogService.logAction("Staff", "Appointment Status Changed", apt.getAppointmentCode() + " -> " + newStatus);
        return saved;
    }

    public long getTodayAppointmentsCount() {
        return appointmentRepository.count();
    }
}
