package com.hospital.management.repository;

import com.hospital.management.entity.Bed;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BedRepository extends JpaRepository<Bed, Long> {
    Optional<Bed> findByBedCode(String bedCode);
    List<Bed> findByDepartmentType(String departmentType);
    List<Bed> findByStatus(String status);
    List<Bed> findByDepartmentTypeAndStatus(String departmentType, String status);
}
