package com.hospital.management.service;

import com.hospital.management.dto.PatientRegistrationDto;
import com.hospital.management.dto.PatientUpdateDto;
import com.hospital.management.entity.Patient;
import com.hospital.management.entity.User;
import com.hospital.management.repository.PatientRepository;
import com.hospital.management.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class PatientService {

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuditLogService auditLogService;

    public List<Patient> getAllPatients() {
        return patientRepository.findAll();
    }

    public Optional<Patient> getPatientById(Long id) {
        return patientRepository.findById(id);
    }

    public Optional<Patient> getPatientByCode(String code) {
        return patientRepository.findByPatientCode(code);
    }

    public Optional<Patient> getPatientByEmail(String email) {
        return patientRepository.findByEmail(email);
    }

    public List<Patient> searchPatients(String query) {
        if (query == null || query.trim().isEmpty()) {
            return getAllPatients();
        }
        return patientRepository.searchPatients(query.trim());
    }

    @Transactional
    public Patient registerPatient(PatientRegistrationDto dto) {
        if (userRepository.existsByEmail(dto.getEmail()) || patientRepository.findByEmail(dto.getEmail()).isPresent()) {
            throw new IllegalArgumentException("An account with this email already exists. Please log in.");
        }

        // 1. Create User account
        User user = new User();
        user.setEmail(dto.getEmail());
        user.setPassword(passwordEncoder.encode(dto.getPassword()));
        user.setFullName(dto.getFullName());
        user.setRole("ROLE_PATIENT");
        User savedUser = userRepository.save(user);

        // 2. Generate Patient ID (e.g. P1001, P1002...)
        long count = patientRepository.count() + 1001;
        String patientCode = "P" + count;

        // 3. Create Patient Record with custom registration details
        Patient patient = new Patient();
        patient.setPatientCode(patientCode);
        patient.setFullName(dto.getFullName());
        patient.setDateOfBirth(dto.getDateOfBirth());
        patient.setGender(dto.getGender());
        patient.setPhone(dto.getPhone());
        patient.setEmail(dto.getEmail());
        patient.setAddress(dto.getAddress());
        patient.setBloodGroup(dto.getBloodGroup());
        patient.setEmergencyContact(dto.getEmergencyContact());
        patient.setMedicalHistory(dto.getMedicalHistory());
        patient.setAllergies(dto.getAllergies());
        patient.setRegistrationDate(LocalDate.now());
        patient.setUser(savedUser);

        Patient savedPatient = patientRepository.save(patient);

        auditLogService.logAction("Patient Self-Registration", "New Custom Patient Account Registered", savedPatient.getPatientCode() + " - " + savedPatient.getFullName());

        return savedPatient;
    }

    @Transactional
    public Patient updatePatientProfile(String email, PatientUpdateDto dto) {
        Patient patient = patientRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Patient record not found for email: " + email));

        if (dto.getFullName() != null && !dto.getFullName().isBlank()) {
            patient.setFullName(dto.getFullName());
            if (patient.getUser() != null) {
                patient.getUser().setFullName(dto.getFullName());
            }
        }
        if (dto.getPhone() != null) patient.setPhone(dto.getPhone());
        if (dto.getAddress() != null) patient.setAddress(dto.getAddress());
        if (dto.getBloodGroup() != null) patient.setBloodGroup(dto.getBloodGroup());
        if (dto.getEmergencyContact() != null) patient.setEmergencyContact(dto.getEmergencyContact());
        if (dto.getMedicalHistory() != null) patient.setMedicalHistory(dto.getMedicalHistory());
        if (dto.getAllergies() != null) patient.setAllergies(dto.getAllergies());

        Patient updated = patientRepository.save(patient);
        auditLogService.logAction(patient.getFullName(), "Patient Profile Updated", "Updated profile details for " + patient.getPatientCode());

        return updated;
    }

    public Patient savePatient(Patient patient) {
        if (patient.getPatientCode() == null || patient.getPatientCode().isEmpty()) {
            long count = patientRepository.count() + 1001;
            patient.setPatientCode("P" + count);
        }
        return patientRepository.save(patient);
    }

    public void deletePatient(Long id) {
        patientRepository.findById(id).ifPresent(patient -> {
            patientRepository.deleteById(id);
            auditLogService.logAction("Admin", "Patient Deleted", patient.getPatientCode() + " - " + patient.getFullName());
        });
    }

    public long getTotalPatientsCount() {
        return patientRepository.count();
    }
}
