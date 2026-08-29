package com.hospital.management.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "tokens")
public class Token {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String tokenNumber; // e.g. G024, C018, E009

    @ManyToOne
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    @ManyToOne
    @JoinColumn(name = "department_id", nullable = false)
    private Department department;

    @ManyToOne
    @JoinColumn(name = "doctor_id")
    private Doctor doctor;

    private String visitType; // New Consultation, Follow-up, Diagnostic, Pharmacy, Emergency
    private String priority;  // Normal, Senior Citizen, Pregnant, Disabled, Emergency

    @Column(nullable = false)
    private String status;    // WAITING, CALLED, IN_CONSULTATION, COMPLETED, SKIPPED, CANCELLED

    private Integer estimatedWaitMinutes;
    private LocalDateTime generatedTime;
    private LocalDateTime calledTime;
    private LocalDateTime completedTime;

    public Token() {
        this.generatedTime = LocalDateTime.now();
        this.status = "WAITING";
    }

    public Token(String tokenNumber, Patient patient, Department department, Doctor doctor, String visitType, String priority, Integer estimatedWaitMinutes) {
        this.tokenNumber = tokenNumber;
        this.patient = patient;
        this.department = department;
        this.doctor = doctor;
        this.visitType = visitType;
        this.priority = priority;
        this.estimatedWaitMinutes = estimatedWaitMinutes;
        this.generatedTime = LocalDateTime.now();
        this.status = "WAITING";
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTokenNumber() { return tokenNumber; }
    public void setTokenNumber(String tokenNumber) { this.tokenNumber = tokenNumber; }

    public Patient getPatient() { return patient; }
    public void setPatient(Patient patient) { this.patient = patient; }

    public Department getDepartment() { return department; }
    public void setDepartment(Department department) { this.department = department; }

    public Doctor getDoctor() { return doctor; }
    public void setDoctor(Doctor doctor) { this.doctor = doctor; }

    public String getVisitType() { return visitType; }
    public void setVisitType(String visitType) { this.visitType = visitType; }

    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Integer getEstimatedWaitMinutes() { return estimatedWaitMinutes; }
    public void setEstimatedWaitMinutes(Integer estimatedWaitMinutes) { this.estimatedWaitMinutes = estimatedWaitMinutes; }

    public LocalDateTime getGeneratedTime() { return generatedTime; }
    public void setGeneratedTime(LocalDateTime generatedTime) { this.generatedTime = generatedTime; }

    public LocalDateTime getCalledTime() { return calledTime; }
    public void setCalledTime(LocalDateTime calledTime) { this.calledTime = calledTime; }

    public LocalDateTime getCompletedTime() { return completedTime; }
    public void setCompletedTime(LocalDateTime completedTime) { this.completedTime = completedTime; }
}
