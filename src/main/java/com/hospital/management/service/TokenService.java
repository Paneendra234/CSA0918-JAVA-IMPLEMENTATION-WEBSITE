package com.hospital.management.service;

import com.hospital.management.entity.Department;
import com.hospital.management.entity.Doctor;
import com.hospital.management.entity.Patient;
import com.hospital.management.entity.Token;
import com.hospital.management.repository.TokenRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class TokenService {

    @Autowired
    private TokenRepository tokenRepository;

    @Autowired
    private PatientService patientService;

    @Autowired
    private DepartmentService departmentService;

    @Autowired
    private DoctorService doctorService;

    @Autowired
    private AuditLogService auditLogService;

    @Autowired
    private NotificationService notificationService;

    public List<Token> getAllTokens() {
        return tokenRepository.findAll();
    }

    public Optional<Token> getTokenById(Long id) {
        return tokenRepository.findById(id);
    }

    public List<Token> getPrioritizedWaitingQueue(Long departmentId) {
        return tokenRepository.findPrioritizedWaitingQueue(departmentId);
    }

    public Token generateToken(Long patientId, Long departmentId, Long doctorId, String visitType, String priority) {
        Patient patient = patientService.getPatientById(patientId)
                .orElseThrow(() -> new IllegalArgumentException("Patient not found with ID: " + patientId));

        Department department = departmentService.getDepartmentById(departmentId)
                .orElseThrow(() -> new IllegalArgumentException("Department not found with ID: " + departmentId));

        Doctor doctor = null;
        if (doctorId != null) {
            doctor = doctorService.getDoctorById(doctorId).orElse(null);
        }

        // Generate token number prefix sequence
        long existingCount = tokenRepository.findAll().stream()
                .filter(t -> t.getDepartment().getId().equals(departmentId))
                .count() + 1;

        String tokenNumber = String.format("%s%03d", department.getCode(), existingCount);

        long waitingCount = tokenRepository.countByDepartmentIdAndStatus(departmentId, "WAITING");
        int estWait = (int) ((waitingCount + 1) * (department.getAverageWaitMinutes() != null ? department.getAverageWaitMinutes() : 15));

        Token token = new Token(tokenNumber, patient, department, doctor, visitType, priority, estWait);
        Token savedToken = tokenRepository.save(token);

        auditLogService.logAction("System", "Token Generated", "Token " + tokenNumber + " for " + patient.getFullName() + " (" + department.getName() + ")");
        notificationService.createNotification("Token Generated", "Token " + tokenNumber + " created for " + patient.getFullName(), "token");

        return savedToken;
    }

    public Token callNextToken(Long departmentId, Long doctorId) {
        List<Token> waitingQueue = tokenRepository.findPrioritizedWaitingQueue(departmentId);
        if (waitingQueue.isEmpty()) {
            return null;
        }

        Token nextToken = waitingQueue.get(0);
        nextToken.setStatus("IN_CONSULTATION");
        nextToken.setCalledTime(LocalDateTime.now());

        if (doctorId != null) {
            doctorService.getDoctorById(doctorId).ifPresent(nextToken::setDoctor);
        }

        Token saved = tokenRepository.save(nextToken);

        auditLogService.logAction("Doctor", "Token Called", "Token " + nextToken.getTokenNumber() + " called to room");
        notificationService.createNotification("Token Called", "Token " + nextToken.getTokenNumber() + " (" + nextToken.getPatient().getFullName() + ") called", "token");

        return saved;
    }

    public Token updateStatus(Long tokenId, String newStatus) {
        Token token = tokenRepository.findById(tokenId)
                .orElseThrow(() -> new IllegalArgumentException("Token not found: " + tokenId));

        token.setStatus(newStatus);
        if ("COMPLETED".equalsIgnoreCase(newStatus)) {
            token.setCompletedTime(LocalDateTime.now());
        }

        Token saved = tokenRepository.save(token);
        auditLogService.logAction("Staff", "Token Status Changed", "Token " + token.getTokenNumber() + " -> " + newStatus);
        return saved;
    }

    public Token cancelToken(Long tokenId, Long patientId) {
        Token token = tokenRepository.findById(tokenId)
                .orElseThrow(() -> new IllegalArgumentException("Token not found: " + tokenId));
        if (patientId != null && !token.getPatient().getId().equals(patientId)) {
            throw new SecurityException("Unauthorized: Cannot cancel another patient's token.");
        }
        token.setStatus("CANCELLED");
        Token saved = tokenRepository.save(token);
        auditLogService.logAction("Patient", "Token Cancelled", "Token " + token.getTokenNumber() + " cancelled.");
        notificationService.createNotification("Token Cancelled", "Token " + token.getTokenNumber() + " was cancelled.", "token");
        return saved;
    }

    public int getQueuePosition(Token token) {
        if (token == null || !"WAITING".equals(token.getStatus())) {
            return 0;
        }
        List<Token> queue = tokenRepository.findPrioritizedWaitingQueue(token.getDepartment().getId());
        for (int i = 0; i < queue.size(); i++) {
            if (queue.get(i).getId().equals(token.getId())) {
                return i + 1;
            }
        }
        return 1;
    }

    public long getWaitingTokensCount() {
        return tokenRepository.findAll().stream().filter(t -> "WAITING".equals(t.getStatus())).count();
    }

    public long getActiveTokensCount() {
        return tokenRepository.findAll().stream()
                .filter(t -> "WAITING".equals(t.getStatus()) || "IN_CONSULTATION".equals(t.getStatus()) || "CALLED".equals(t.getStatus()))
                .count();
    }
}
