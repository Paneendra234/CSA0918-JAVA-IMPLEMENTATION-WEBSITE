package com.hospital.management.service;

import com.hospital.management.entity.Bed;
import com.hospital.management.repository.BedRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class BedService {

    @Autowired
    private BedRepository bedRepository;

    @Autowired
    private AuditLogService auditLogService;

    @Autowired
    private NotificationService notificationService;

    public List<Bed> getAllBeds() {
        return bedRepository.findAll();
    }

    public List<Bed> getBedsByDepartment(String deptType) {
        return bedRepository.findByDepartmentType(deptType);
    }

    public Optional<Bed> getBedById(Long id) {
        return bedRepository.findById(id);
    }

    public Bed assignPatientToBed(Long bedId, String patientCode, String patientName) {
        Bed bed = bedRepository.findById(bedId)
                .orElseThrow(() -> new IllegalArgumentException("Bed not found: " + bedId));

        bed.setStatus("OCCUPIED");
        bed.setAssignedPatientCode(patientCode);
        bed.setAssignedPatientName(patientName);
        bed.setAssignedDate(LocalDateTime.now().toString());

        Bed saved = bedRepository.save(bed);
        auditLogService.logAction("Nurse", "Bed Assigned", bed.getBedCode() + " -> " + patientName);
        notificationService.createNotification("Bed Assigned", "Bed " + bed.getBedCode() + " assigned to " + patientName, "bed");
        return saved;
    }

    public Bed updateBedStatus(Long bedId, String status) {
        Bed bed = bedRepository.findById(bedId)
                .orElseThrow(() -> new IllegalArgumentException("Bed not found: " + bedId));

        bed.setStatus(status);
        if ("AVAILABLE".equalsIgnoreCase(status)) {
            bed.setAssignedPatientName(null);
            bed.setAssignedPatientCode(null);
            bed.setAssignedDate(null);
        }

        Bed saved = bedRepository.save(bed);
        auditLogService.logAction("Staff", "Bed Status Changed", bed.getBedCode() + " -> " + status);
        return saved;
    }

    public long getAvailableBedsCount() {
        return bedRepository.findByStatus("AVAILABLE").size();
    }

    public Bed saveBed(Bed bed) {
        return bedRepository.save(bed);
    }
}
