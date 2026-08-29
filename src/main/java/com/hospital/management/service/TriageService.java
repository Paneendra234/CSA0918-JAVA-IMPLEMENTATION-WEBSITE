package com.hospital.management.service;

import com.hospital.management.entity.TriageRecord;
import com.hospital.management.repository.TriageRecordRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class TriageService {

    @Autowired
    private TriageRecordRepository triageRecordRepository;

    /**
     * Calculates educational triage priority score based on physiological parameters.
     * Software demo disclaimer: Not for real medical diagnostic decisions.
     */
    public String calculatePriority(Integer hr, Integer o2, Double temp, String gcs, String symptoms) {
        if (hr == null) hr = 80;
        if (o2 == null) o2 = 98;
        if (temp == null) temp = 37.0;

        String symLower = symptoms != null ? symptoms.toLowerCase() : "";
        boolean isCriticalSym = symLower.contains("chest pain") || symLower.contains("stroke") || symLower.contains("unconscious") || symLower.contains("trauma");

        if (o2 < 90 || hr > 130 || "Unresponsive".equalsIgnoreCase(gcs) || isCriticalSym) {
            return "CRITICAL";
        } else if (o2 < 95 || hr > 110 || temp > 38.5 || "Pain".equalsIgnoreCase(gcs) || "Voice".equalsIgnoreCase(gcs)) {
            return "HIGH";
        } else if (temp > 37.8 || hr > 95) {
            return "MEDIUM";
        } else {
            return "LOW";
        }
    }

    public TriageRecord saveTriageRecord(TriageRecord record) {
        return triageRecordRepository.save(record);
    }
}
