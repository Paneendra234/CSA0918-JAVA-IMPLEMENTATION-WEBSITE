package com.hospital.management.repository;

import com.hospital.management.entity.Token;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TokenRepository extends JpaRepository<Token, Long> {
    Optional<Token> findByTokenNumber(String tokenNumber);
    List<Token> findByDepartmentIdAndStatus(Long departmentId, String status);
    List<Token> findByPatientId(Long patientId);
    List<Token> findByStatus(String status);
    long countByDepartmentIdAndStatus(Long departmentId, String status);

    @Query("SELECT t FROM Token t WHERE t.department.id = :departmentId AND t.status = 'WAITING' ORDER BY CASE t.priority WHEN 'Emergency' THEN 1 WHEN 'Critical' THEN 1 WHEN 'Senior Citizen' THEN 2 WHEN 'Pregnant' THEN 2 WHEN 'Disabled' THEN 2 ELSE 3 END, t.generatedTime ASC")
    List<Token> findPrioritizedWaitingQueue(Long departmentId);
}
