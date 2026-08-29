package com.hospital.management.repository;

import com.hospital.management.entity.EmergencyCase;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EmergencyCaseRepository extends JpaRepository<EmergencyCase, Long> {
    Optional<EmergencyCase> findByEmergencyNumber(String emergencyNumber);
    List<EmergencyCase> findByStatus(String status);
    List<EmergencyCase> findByPriorityAndStatus(String priority, String status);
}
