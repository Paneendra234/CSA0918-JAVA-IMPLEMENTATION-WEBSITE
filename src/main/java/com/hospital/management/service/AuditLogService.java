package com.hospital.management.service;

import com.hospital.management.entity.AuditLog;
import com.hospital.management.repository.AuditLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AuditLogService {

    @Autowired
    private AuditLogRepository auditLogRepository;

    public List<AuditLog> getRecentAuditLogs() {
        return auditLogRepository.findTop20ByOrderByIdDesc();
    }

    public void logAction(String user, String action, String recordDescription) {
        AuditLog log = new AuditLog(user, action, recordDescription);
        auditLogRepository.save(log);
    }
}
