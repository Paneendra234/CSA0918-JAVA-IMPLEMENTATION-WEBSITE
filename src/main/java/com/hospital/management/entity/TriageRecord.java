package com.hospital.management.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "triage_records")
public class TriageRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "emergency_case_id")
    private EmergencyCase emergencyCase;

    private Integer heartRate;
    private String bloodPressure;
    private Integer oxygenLevel;
    private Double bodyTemperature;
    private Integer respiratoryRate;
    private String consciousnessLevel;

    @Column(nullable = false)
    private String calculatedPriority; // CRITICAL, HIGH, MEDIUM, LOW

    private LocalDateTime assessedTime;

    public TriageRecord() {
        this.assessedTime = LocalDateTime.now();
    }

    public TriageRecord(EmergencyCase emergencyCase, Integer heartRate, String bloodPressure, Integer oxygenLevel, Double bodyTemperature, Integer respiratoryRate, String consciousnessLevel, String calculatedPriority) {
        this.emergencyCase = emergencyCase;
        this.heartRate = heartRate;
        this.bloodPressure = bloodPressure;
        this.oxygenLevel = oxygenLevel;
        this.bodyTemperature = bodyTemperature;
        this.respiratoryRate = respiratoryRate;
        this.consciousnessLevel = consciousnessLevel;
        this.calculatedPriority = calculatedPriority;
        this.assessedTime = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public EmergencyCase getEmergencyCase() { return emergencyCase; }
    public void setEmergencyCase(EmergencyCase emergencyCase) { this.emergencyCase = emergencyCase; }

    public Integer getHeartRate() { return heartRate; }
    public void setHeartRate(Integer heartRate) { this.heartRate = heartRate; }

    public String getBloodPressure() { return bloodPressure; }
    public void setBloodPressure(String bloodPressure) { this.bloodPressure = bloodPressure; }

    public Integer getOxygenLevel() { return oxygenLevel; }
    public void setOxygenLevel(Integer oxygenLevel) { this.oxygenLevel = oxygenLevel; }

    public Double getBodyTemperature() { return bodyTemperature; }
    public void setBodyTemperature(Double bodyTemperature) { this.bodyTemperature = bodyTemperature; }

    public Integer getRespiratoryRate() { return respiratoryRate; }
    public void setRespiratoryRate(Integer respiratoryRate) { this.respiratoryRate = respiratoryRate; }

    public String getConsciousnessLevel() { return consciousnessLevel; }
    public void setConsciousnessLevel(String consciousnessLevel) { this.consciousnessLevel = consciousnessLevel; }

    public String getCalculatedPriority() { return calculatedPriority; }
    public void setCalculatedPriority(String calculatedPriority) { this.calculatedPriority = calculatedPriority; }

    public LocalDateTime getAssessedTime() { return assessedTime; }
    public void setAssessedTime(LocalDateTime assessedTime) { this.assessedTime = assessedTime; }
}
