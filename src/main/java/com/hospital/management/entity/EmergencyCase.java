package com.hospital.management.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "emergency_cases")
public class EmergencyCase {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String emergencyNumber; // e.g. EMG-901

    private String patientName;
    private Integer age;
    private String gender;
    private String phone;

    private LocalDateTime arrivalTime;
    private String arrivalMethod; // Ambulance, Walk-in, Police, Referral

    @Column(nullable = false)
    private String priority; // CRITICAL, HIGH, MEDIUM, LOW

    @Column(columnDefinition = "TEXT")
    private String symptoms;

    private String assignedDoctorName;
    private String assignedDepartmentName;

    @ManyToOne
    @JoinColumn(name = "bed_id")
    private Bed bed;

    @Column(nullable = false)
    private String stage; // Arrival, Triage Assessment, Doctor Assignment, Bed Assignment, Treatment, Observation, Discharge, Admission

    @Column(nullable = false)
    private String status; // Active, Completed

    public EmergencyCase() {
        this.arrivalTime = LocalDateTime.now();
        this.stage = "Triage Assessment";
        this.status = "Active";
    }

    public EmergencyCase(String emergencyNumber, String patientName, Integer age, String gender, String arrivalMethod, String priority, String symptoms) {
        this.emergencyNumber = emergencyNumber;
        this.patientName = patientName;
        this.age = age;
        this.gender = gender;
        this.arrivalMethod = arrivalMethod;
        this.priority = priority;
        this.symptoms = symptoms;
        this.arrivalTime = LocalDateTime.now();
        this.stage = "Triage Assessment";
        this.status = "Active";
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getEmergencyNumber() { return emergencyNumber; }
    public void setEmergencyNumber(String emergencyNumber) { this.emergencyNumber = emergencyNumber; }

    public String getPatientName() { return patientName; }
    public void setPatientName(String patientName) { this.patientName = patientName; }

    public Integer getAge() { return age; }
    public void setAge(Integer age) { this.age = age; }

    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public LocalDateTime getArrivalTime() { return arrivalTime; }
    public void setArrivalTime(LocalDateTime arrivalTime) { this.arrivalTime = arrivalTime; }

    public String getArrivalMethod() { return arrivalMethod; }
    public void setArrivalMethod(String arrivalMethod) { this.arrivalMethod = arrivalMethod; }

    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }

    public String getSymptoms() { return symptoms; }
    public void setSymptoms(String symptoms) { this.symptoms = symptoms; }

    public String getAssignedDoctorName() { return assignedDoctorName; }
    public void setAssignedDoctorName(String assignedDoctorName) { this.assignedDoctorName = assignedDoctorName; }

    public String getAssignedDepartmentName() { return assignedDepartmentName; }
    public void setAssignedDepartmentName(String assignedDepartmentName) { this.assignedDepartmentName = assignedDepartmentName; }

    public Bed getBed() { return bed; }
    public void setBed(Bed bed) { this.bed = bed; }

    public String getStage() { return stage; }
    public void setStage(String stage) { this.stage = stage; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
