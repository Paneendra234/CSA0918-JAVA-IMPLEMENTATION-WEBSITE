package com.hospital.management.dto;

import jakarta.validation.constraints.NotNull;

public class TokenRequestDto {

    @NotNull(message = "Patient selection is required")
    private Long patientId;

    @NotNull(message = "Department selection is required")
    private Long departmentId;

    private Long doctorId;
    private String visitType = "New Consultation";
    private String priority = "Normal";

    public Long getPatientId() { return patientId; }
    public void setPatientId(Long patientId) { this.patientId = patientId; }

    public Long getDepartmentId() { return departmentId; }
    public void setDepartmentId(Long departmentId) { this.departmentId = departmentId; }

    public Long getDoctorId() { return doctorId; }
    public void setDoctorId(Long doctorId) { this.doctorId = doctorId; }

    public String getVisitType() { return visitType; }
    public void setVisitType(String visitType) { this.visitType = visitType; }

    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }
}
