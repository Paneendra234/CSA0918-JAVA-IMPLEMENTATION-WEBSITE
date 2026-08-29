package com.hospital.management.repository;

import com.hospital.management.entity.MedicalRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MedicalRecordRepository extends JpaRepository<MedicalRecord, Long> {

    List<MedicalRecord> findByPatientIdOrderByRecordDateDesc(Long patientId);

    List<MedicalRecord> findByPatientId(Long patientId);

    @Query("SELECT m FROM MedicalRecord m WHERE m.patient.id = :patientId AND (" +
           "LOWER(m.diagnosis) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(m.prescribedMedications) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(m.treatment) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(m.visitType) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(m.labReports) LIKE LOWER(CONCAT('%', :query, '%')))")
    List<MedicalRecord> searchRecords(@Param("patientId") Long patientId, @Param("query") String query);
}
