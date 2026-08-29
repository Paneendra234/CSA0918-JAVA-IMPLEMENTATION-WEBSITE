package com.hospital.management.service;

import com.hospital.management.entity.Consultation;
import com.hospital.management.entity.Prescription;
import com.hospital.management.repository.ConsultationRepository;
import com.hospital.management.repository.PrescriptionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ConsultationService {

    @Autowired
    private ConsultationRepository consultationRepository;

    @Autowired
    private PrescriptionRepository prescriptionRepository;

    @Autowired
    private TokenService tokenService;

    @Autowired
    private AuditLogService auditLogService;

    @Autowired
    private NotificationService notificationService;

    public List<Consultation> getAllConsultations() {
        return consultationRepository.findAll();
    }

    public List<Consultation> getConsultationsByPatient(Long patientId) {
        return consultationRepository.findByPatientId(patientId);
    }

    public Optional<Consultation> getConsultationById(Long id) {
        return consultationRepository.findById(id);
    }

    @Autowired
    private com.hospital.management.repository.MedicalRecordRepository medicalRecordRepository;

    public Consultation completeConsultation(Consultation consultation, List<Prescription> prescriptions, Long tokenId) {
        Consultation savedConsultation = consultationRepository.save(consultation);

        StringBuilder medsBuilder = new StringBuilder();
        if (prescriptions != null) {
            for (Prescription p : prescriptions) {
                p.setConsultation(savedConsultation);
                prescriptionRepository.save(p);
                if (medsBuilder.length() > 0) medsBuilder.append(", ");
                medsBuilder.append(p.getMedicationName());
                if (p.getDosageFrequency() != null) medsBuilder.append(" (").append(p.getDosageFrequency()).append(")");
            }
        }

        if (tokenId != null) {
            tokenService.updateStatus(tokenId, "COMPLETED");
        }

        // Automatically create and link MedicalRecord entry
        com.hospital.management.entity.MedicalRecord medRecord = new com.hospital.management.entity.MedicalRecord(
                savedConsultation.getPatient(),
                savedConsultation.getDoctor(),
                "Consultation",
                savedConsultation.getDiagnosis() != null ? savedConsultation.getDiagnosis() : "Outpatient Visit",
                savedConsultation.getSymptoms(),
                savedConsultation.getTreatment(),
                medsBuilder.length() > 0 ? medsBuilder.toString() : "None",
                savedConsultation.getPatient().getAllergies(),
                savedConsultation.getLabTestsRequested(),
                savedConsultation.getDoctorNotes()
        );
        medicalRecordRepository.save(medRecord);

        auditLogService.logAction("Doctor", "Consultation Completed", "Patient: " + savedConsultation.getPatient().getFullName());
        notificationService.createNotification("Consultation Completed", "Prescription & Medical Record generated for " + savedConsultation.getPatient().getFullName(), "appointment");

        return savedConsultation;
    }

    public List<Prescription> getPrescriptionsForConsultation(Long consultationId) {
        return prescriptionRepository.findByConsultationId(consultationId);
    }

    public long getCompletedConsultationsCount() {
        return consultationRepository.count();
    }
}
