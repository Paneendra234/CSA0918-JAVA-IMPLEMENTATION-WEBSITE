package com.hospital.management.service;

import com.hospital.management.entity.Doctor;
import com.hospital.management.repository.DoctorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DoctorService {

    @Autowired
    private DoctorRepository doctorRepository;

    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }

    public Optional<Doctor> getDoctorById(Long id) {
        return doctorRepository.findById(id);
    }

    public List<Doctor> getDoctorsByDepartment(Long deptId) {
        return doctorRepository.findByDepartmentId(deptId);
    }

    public List<Doctor> getAvailableDoctors() {
        return doctorRepository.findByAvailabilityStatus("AVAILABLE");
    }

    public Doctor saveDoctor(Doctor doctor) {
        return doctorRepository.save(doctor);
    }

    public void deleteDoctor(Long id) {
        doctorRepository.deleteById(id);
    }

    public long getAvailableDoctorsCount() {
        return doctorRepository.findByAvailabilityStatus("AVAILABLE").size();
    }
}
