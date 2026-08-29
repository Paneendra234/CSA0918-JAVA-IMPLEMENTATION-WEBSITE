package com.hospital.management.service;

import com.hospital.management.entity.MedicalRecord;
import com.hospital.management.repository.MedicalRecordRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class MedicalRecordService {

    @Autowired
    private MedicalRecordRepository medicalRecordRepository;

    @Autowired
    private AuditLogService auditLogService;

    public List<MedicalRecord> getRecordsForPatient(Long patientId) {
        return medicalRecordRepository.findByPatientIdOrderByRecordDateDesc(patientId);
    }

    public List<MedicalRecord> searchRecordsForPatient(Long patientId, String query) {
        if (query == null || query.trim().isEmpty()) {
            return getRecordsForPatient(patientId);
        }
        return medicalRecordRepository.searchRecords(patientId, query.trim());
    }

    public Optional<MedicalRecord> getRecordById(Long id) {
        return medicalRecordRepository.findById(id);
    }

    @Transactional
    public MedicalRecord saveRecord(MedicalRecord record) {
        MedicalRecord saved = medicalRecordRepository.save(record);
        auditLogService.logAction(
            record.getPatient() != null ? record.getPatient().getFullName() : "System",
            "Medical Record Created/Updated",
            "Record ID #" + saved.getId() + " — " + saved.getDiagnosis()
        );
        return saved;
    }

    @Transactional
    public void deleteRecord(Long id, Long requestingPatientId) {
        MedicalRecord record = medicalRecordRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Medical Record not found: " + id));

        // Enforce Patient Isolation security check
        if (requestingPatientId != null && !record.getPatient().getId().equals(requestingPatientId)) {
            throw new SecurityException("Unauthorized: Cannot delete medical records belonging to another patient!");
        }

        medicalRecordRepository.deleteById(id);
        auditLogService.logAction(
            record.getPatient().getFullName(),
            "Medical Record Deleted",
            "Deleted Record ID #" + id + " (" + record.getDiagnosis() + ")"
        );
    }

    public long countRecordsByPatient(Long patientId) {
        return medicalRecordRepository.findByPatientId(patientId).size();
    }
}
