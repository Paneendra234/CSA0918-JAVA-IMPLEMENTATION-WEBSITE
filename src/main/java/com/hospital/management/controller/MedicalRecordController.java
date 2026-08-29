package com.hospital.management.controller;

import com.hospital.management.entity.Doctor;
import com.hospital.management.entity.MedicalRecord;
import com.hospital.management.entity.Patient;
import com.hospital.management.service.DoctorService;
import com.hospital.management.service.MedicalRecordService;
import com.hospital.management.service.PatientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.util.List;

@Controller
@RequestMapping("/medical-records")
public class MedicalRecordController {

    @Autowired
    private MedicalRecordService medicalRecordService;

    @Autowired
    private PatientService patientService;

    @Autowired
    private DoctorService doctorService;

    private Patient getAuthenticatedPatient() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return patientService.getAllPatients().stream()
                .filter(p -> p.getEmail().equalsIgnoreCase(username))
                .findFirst()
                .orElseGet(() -> patientService.getAllPatients().stream().findFirst().orElse(null));
    }

    @GetMapping
    public String viewMedicalHistory(@RequestParam(required = false) String query, Model model) {
        Patient patient = getAuthenticatedPatient();
        if (patient == null) {
            return "redirect:/login";
        }

        List<MedicalRecord> records = (query != null && !query.trim().isEmpty())
                ? medicalRecordService.searchRecordsForPatient(patient.getId(), query)
                : medicalRecordService.getRecordsForPatient(patient.getId());

        model.addAttribute("patient", patient);
        model.addAttribute("medicalRecords", records);
        model.addAttribute("searchQuery", query != null ? query : "");
        return "medical-records/list";
    }

    @GetMapping("/new")
    public String showAddForm(Model model) {
        Patient patient = getAuthenticatedPatient();
        if (patient == null) {
            return "redirect:/login";
        }

        MedicalRecord record = new MedicalRecord();
        record.setPatient(patient);

        model.addAttribute("medicalRecord", record);
        model.addAttribute("patient", patient);
        model.addAttribute("doctors", doctorService.getAllDoctors());
        return "medical-records/form";
    }

    @PostMapping("/save")
    public String saveRecord(@ModelAttribute("medicalRecord") MedicalRecord medicalRecord, RedirectAttributes redirectAttributes) {
        Patient patient = getAuthenticatedPatient();
        if (patient != null) {
            medicalRecord.setPatient(patient);
        }

        medicalRecordService.saveRecord(medicalRecord);
        redirectAttributes.addFlashAttribute("successMessage", "Medical Record saved successfully!");
        return "redirect:/medical-records";
    }

    @GetMapping("/edit/{id}")
    public String showEditForm(@PathVariable Long id, Model model, RedirectAttributes redirectAttributes) {
        Patient patient = getAuthenticatedPatient();
        MedicalRecord record = medicalRecordService.getRecordById(id)
                .orElseThrow(() -> new IllegalArgumentException("Invalid Record ID: " + id));

        // Enforce patient security check
        if (patient != null && !record.getPatient().getId().equals(patient.getId())) {
            redirectAttributes.addFlashAttribute("errorMessage", "Access Denied: You can only edit your own medical records.");
            return "redirect:/medical-records";
        }

        model.addAttribute("medicalRecord", record);
        model.addAttribute("patient", patient != null ? patient : record.getPatient());
        model.addAttribute("doctors", doctorService.getAllDoctors());
        return "medical-records/form";
    }

    @PostMapping("/update/{id}")
    public String updateRecord(@PathVariable Long id, @ModelAttribute("medicalRecord") MedicalRecord updatedRecord, RedirectAttributes redirectAttributes) {
        Patient patient = getAuthenticatedPatient();
        MedicalRecord existing = medicalRecordService.getRecordById(id)
                .orElseThrow(() -> new IllegalArgumentException("Invalid Record ID: " + id));

        if (patient != null && !existing.getPatient().getId().equals(patient.getId())) {
            redirectAttributes.addFlashAttribute("errorMessage", "Access Denied: You cannot modify records for other patients.");
            return "redirect:/medical-records";
        }

        existing.setVisitType(updatedRecord.getVisitType());
        existing.setDiagnosis(updatedRecord.getDiagnosis());
        existing.setSymptoms(updatedRecord.getSymptoms());
        existing.setTreatment(updatedRecord.getTreatment());
        existing.setPrescribedMedications(updatedRecord.getPrescribedMedications());
        existing.setAllergies(updatedRecord.getAllergies());
        existing.setLabReports(updatedRecord.getLabReports());
        existing.setDoctorNotes(updatedRecord.getDoctorNotes());
        if (updatedRecord.getDoctor() != null) {
            existing.setDoctor(updatedRecord.getDoctor());
        }

        medicalRecordService.saveRecord(existing);
        redirectAttributes.addFlashAttribute("successMessage", "Medical Record updated successfully!");
        return "redirect:/medical-records";
    }

    @GetMapping("/delete/{id}")
    public String deleteRecord(@PathVariable Long id, RedirectAttributes redirectAttributes) {
        Patient patient = getAuthenticatedPatient();
        try {
            medicalRecordService.deleteRecord(id, patient != null ? patient.getId() : null);
            redirectAttributes.addFlashAttribute("successMessage", "Medical record deleted successfully.");
        } catch (Exception ex) {
            redirectAttributes.addFlashAttribute("errorMessage", ex.getMessage());
        }
        return "redirect:/medical-records";
    }
}
