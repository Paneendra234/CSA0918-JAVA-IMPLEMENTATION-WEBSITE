package com.hospital.management.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "prescriptions")
public class Prescription {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "consultation_id", nullable = false)
    private Consultation consultation;

    @Column(nullable = false)
    private String medicationName;

    private String dosageFrequency; // e.g. 1 tablet 3x daily
    private String duration;        // e.g. 5 days
    private String instructions;

    public Prescription() {}

    public Prescription(Consultation consultation, String medicationName, String dosageFrequency, String duration) {
        this.consultation = consultation;
        this.medicationName = medicationName;
        this.dosageFrequency = dosageFrequency;
        this.duration = duration;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Consultation getConsultation() { return consultation; }
    public void setConsultation(Consultation consultation) { this.consultation = consultation; }

    public String getMedicationName() { return medicationName; }
    public void setMedicationName(String medicationName) { this.medicationName = medicationName; }

    public String getDosageFrequency() { return dosageFrequency; }
    public void setDosageFrequency(String dosageFrequency) { this.dosageFrequency = dosageFrequency; }

    public String getDuration() { return duration; }
    public void setDuration(String duration) { this.duration = duration; }

    public String getInstructions() { return instructions; }
    public void setInstructions(String instructions) { this.instructions = instructions; }
}
