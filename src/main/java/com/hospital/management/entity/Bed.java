package com.hospital.management.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "beds")
public class Bed {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String bedCode; // e.g. ICU-01, ER-02, GW-101

    @Column(nullable = false)
    private String departmentType; // ICU, Emergency, General Ward, Private Ward, Pediatric Ward, Maternity

    @Column(nullable = false)
    private String status; // AVAILABLE, RESERVED, OCCUPIED, MAINTENANCE

    private String assignedPatientName;
    private String assignedPatientCode;
    private String assignedDate;

    public Bed() {
        this.status = "AVAILABLE";
    }

    public Bed(String bedCode, String departmentType, String status) {
        this.bedCode = bedCode;
        this.departmentType = departmentType;
        this.status = status;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getBedCode() { return bedCode; }
    public void setBedCode(String bedCode) { this.bedCode = bedCode; }

    public String getDepartmentType() { return departmentType; }
    public void setDepartmentType(String departmentType) { this.departmentType = departmentType; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getAssignedPatientName() { return assignedPatientName; }
    public void setAssignedPatientName(String assignedPatientName) { this.assignedPatientName = assignedPatientName; }

    public String getAssignedPatientCode() { return assignedPatientCode; }
    public void setAssignedPatientCode(String assignedPatientCode) { this.assignedPatientCode = assignedPatientCode; }

    public String getAssignedDate() { return assignedDate; }
    public void setAssignedDate(String assignedDate) { this.assignedDate = assignedDate; }
}
