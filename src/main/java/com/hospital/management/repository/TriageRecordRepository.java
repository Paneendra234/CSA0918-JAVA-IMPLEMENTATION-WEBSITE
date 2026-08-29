package com.hospital.management.repository;

import com.hospital.management.entity.TriageRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface TriageRecordRepository extends JpaRepository<TriageRecord, Long> {
    Optional<TriageRecord> findByEmergencyCaseId(Long emergencyCaseId);
}
