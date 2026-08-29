package com.hospital.management.service;

import com.hospital.management.entity.EmergencyCase;
import com.hospital.management.repository.EmergencyCaseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EmergencyService {

    @Autowired
    private EmergencyCaseRepository emergencyCaseRepository;

    @Autowired
    private AuditLogService auditLogService;

    @Autowired
    private NotificationService notificationService;

    public List<EmergencyCase> getAllEmergencies() {
        return emergencyCaseRepository.findAll();
    }

    public List<EmergencyCase> getActiveEmergencies() {
        return emergencyCaseRepository.findByStatus("Active");
    }

    public Optional<EmergencyCase> getEmergencyById(Long id) {
        return emergencyCaseRepository.findById(id);
    }

    public EmergencyCase registerEmergency(EmergencyCase emergencyCase) {
        if (emergencyCase.getEmergencyNumber() == null || emergencyCase.getEmergencyNumber().isEmpty()) {
            long count = emergencyCaseRepository.count() + 1;
            emergencyCase.setEmergencyNumber(String.format("EMG-%03d", 900 + count));
        }

        EmergencyCase saved = emergencyCaseRepository.save(emergencyCase);

        auditLogService.logAction("Emergency Staff", "Emergency Registered", saved.getEmergencyNumber() + " - " + saved.getPatientName() + " (" + saved.getPriority() + ")");
        notificationService.createNotification("CRITICAL EMERGENCY ALERT", "Emergency case " + saved.getEmergencyNumber() + " (" + saved.getPatientName() + ") registered!", "emergency");

        return saved;
    }

    public EmergencyCase updateStage(Long id, String newStage) {
        EmergencyCase emg = emergencyCaseRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Emergency case not found: " + id));

        emg.setStage(newStage);
        if ("Discharge".equalsIgnoreCase(newStage) || "Completed".equalsIgnoreCase(newStage)) {
            emg.setStatus("Completed");
        }

        EmergencyCase saved = emergencyCaseRepository.save(emg);
        auditLogService.logAction("Emergency Staff", "Emergency Stage Advanced", emg.getEmergencyNumber() + " -> " + newStage);
        return saved;
    }

    public long getActiveEmergencyCount() {
        return emergencyCaseRepository.findByStatus("Active").size();
    }
}
