package com.hospital.management.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "doctors")
public class Doctor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String doctorCode; // e.g. DOC101

    @Column(nullable = false)
    private String fullName;

    @Column(nullable = false)
    private String specialization;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "department_id", nullable = false)
    private Department department;

    private String roomNumber;
    private String shiftTiming;
    private String phone;
    private String email;

    @Column(nullable = false)
    private String availabilityStatus; // AVAILABLE, IN_CONSULTATION, ON_LEAVE

    private Integer todayPatientsCount = 0;

    public Doctor() {}

    public Doctor(String doctorCode, String fullName, String specialization, Department department, String roomNumber, String shiftTiming) {
        this.doctorCode = doctorCode;
        this.fullName = fullName;
        this.specialization = specialization;
        this.department = department;
        this.roomNumber = roomNumber;
        this.shiftTiming = shiftTiming;
        this.availabilityStatus = "AVAILABLE";
        this.todayPatientsCount = 0;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getDoctorCode() { return doctorCode; }
    public void setDoctorCode(String doctorCode) { this.doctorCode = doctorCode; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getSpecialization() { return specialization; }
    public void setSpecialization(String specialization) { this.specialization = specialization; }

    public Department getDepartment() { return department; }
    public void setDepartment(Department department) { this.department = department; }

    public String getRoomNumber() { return roomNumber; }
    public void setRoomNumber(String roomNumber) { this.roomNumber = roomNumber; }

    public String getShiftTiming() { return shiftTiming; }
    public void setShiftTiming(String shiftTiming) { this.shiftTiming = shiftTiming; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getAvailabilityStatus() { return availabilityStatus; }
    public void setAvailabilityStatus(String availabilityStatus) { this.availabilityStatus = availabilityStatus; }

    public Integer getTodayPatientsCount() { return todayPatientsCount; }
    public void setTodayPatientsCount(Integer todayPatientsCount) { this.todayPatientsCount = todayPatientsCount; }
}
