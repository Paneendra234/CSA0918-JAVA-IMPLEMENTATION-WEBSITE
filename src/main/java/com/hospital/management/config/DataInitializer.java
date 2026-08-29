package com.hospital.management.config;

import com.hospital.management.entity.*;
import com.hospital.management.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private DepartmentRepository departmentRepository;

    @Autowired
    private DoctorRepository doctorRepository;

    @Autowired
    private PatientRepository patientRepository;

    @Autowired
    private BedRepository bedRepository;

    @Autowired
    private TokenRepository tokenRepository;

    @Autowired
    private EmergencyCaseRepository emergencyCaseRepository;

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private AuditLogRepository auditLogRepository;

    @Autowired
    private NotificationRepository notificationRepository;

    @Autowired
    private MedicalRecordRepository medicalRecordRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.count() > 0) {
            return; // Data already initialized
        }

        // 1. Seed Staff Users
        User admin = userRepository.save(new User("admin@hospital.com", passwordEncoder.encode("admin123"), "Dr. Sarah Jenkins", "ROLE_ADMIN"));
        User doctor = userRepository.save(new User("doctor@hospital.com", passwordEncoder.encode("doctor123"), "Dr. Arun Kumar", "ROLE_DOCTOR"));
        User reception = userRepository.save(new User("reception@hospital.com", passwordEncoder.encode("reception123"), "Robert Vance", "ROLE_RECEPTIONIST"));
        User nurse = userRepository.save(new User("nurse@hospital.com", passwordEncoder.encode("nurse123"), "Nurse Emily Watson", "ROLE_NURSE"));
        User emergency = userRepository.save(new User("emergency@hospital.com", passwordEncoder.encode("emergency123"), "David Miller", "ROLE_EMERGENCY"));

        // 2. Seed Fictional Demo Patient Accounts
        User u1 = userRepository.save(new User("patient@hospital.com", passwordEncoder.encode("patient123"), "Arun Kumar", "ROLE_PATIENT"));
        User u2 = userRepository.save(new User("priya@hospital.com", passwordEncoder.encode("patient123"), "Priya Sharma", "ROLE_PATIENT"));
        User u3 = userRepository.save(new User("rahul@hospital.com", passwordEncoder.encode("patient123"), "Rahul Kumar", "ROLE_PATIENT"));
        User u4 = userRepository.save(new User("anjali@hospital.com", passwordEncoder.encode("patient123"), "Anjali Devi", "ROLE_PATIENT"));
        User u5 = userRepository.save(new User("karthik@hospital.com", passwordEncoder.encode("patient123"), "Karthik Raj", "ROLE_PATIENT"));

        // 3. Seed 8 Departments
        Department d1 = departmentRepository.save(new Department("G", "General Medicine", "fa-user-doctor", "101-105", 15));
        Department d2 = departmentRepository.save(new Department("C", "Cardiology", "fa-heart-pulse", "201-204", 25));
        Department d3 = departmentRepository.save(new Department("O", "Orthopedics", "fa-bone", "301-303", 20));
        Department d4 = departmentRepository.save(new Department("P", "Pediatrics", "fa-baby", "106-108", 15));
        Department d5 = departmentRepository.save(new Department("N", "Neurology", "fa-brain", "401-403", 30));
        Department d6 = departmentRepository.save(new Department("E", "Emergency Care", "fa-truck-medical", "ER Block", 5));
        Department d7 = departmentRepository.save(new Department("D", "Dermatology", "fa-allergies", "205-207", 20));
        Department d8 = departmentRepository.save(new Department("ENT", "Ear, Nose & Throat", "fa-head-side-cough", "304-306", 15));

        // 4. Seed 10 Doctors
        Doctor doc1 = doctorRepository.save(new Doctor("DOC101", "Dr. Arun Kumar", "Internal Medicine Specialist", d1, "Room 101", "08:00 AM - 04:00 PM"));
        Doctor doc2 = doctorRepository.save(new Doctor("DOC102", "Dr. Priya Sharma", "General Physician", d1, "Room 102", "09:00 AM - 05:00 PM"));
        Doctor doc3 = doctorRepository.save(new Doctor("DOC103", "Dr. Rajesh Patel", "Interventional Cardiologist", d2, "Room 201", "08:00 AM - 04:00 PM"));
        Doctor doc4 = doctorRepository.save(new Doctor("DOC104", "Dr. Elena Rostova", "Cardiac Electrophysiologist", d2, "Room 202", "10:00 AM - 06:00 PM"));
        Doctor doc5 = doctorRepository.save(new Doctor("DOC105", "Dr. Marcus Vance", "Orthopedic Surgeon", d3, "Room 301", "08:00 AM - 04:00 PM"));

        // 5. Seed Fictional Patient Records linked to Users
        Patient p1 = new Patient("P1001", "Arun Kumar", 22, "Male", "9876543210", "O+");
        p1.setEmail("patient@hospital.com");
        p1.setDateOfBirth(LocalDate.of(2004, 5, 15));
        p1.setAddress("Chennai");
        p1.setEmergencyContact("9876543211");
        p1.setAllergies("None");
        p1.setMedicalHistory("Mild Seasonal Asthma");
        p1.setUser(u1);
        patientRepository.save(p1);

        Patient p2 = new Patient("P1002", "Priya Sharma", 28, "Female", "9876543220", "A+");
        p2.setEmail("priya@hospital.com");
        p2.setDateOfBirth(LocalDate.of(1998, 3, 20));
        p2.setAddress("Bangalore");
        p2.setEmergencyContact("9876543221");
        p2.setAllergies("Dust Allergy");
        p2.setMedicalHistory("Mild Asthma");
        p2.setUser(u2);
        patientRepository.save(p2);

        // 6. Seed Medical Records for Arun Kumar (P1001)
        medicalRecordRepository.save(new MedicalRecord(
                p1, doc1, "Routine Checkup", "Essential Hypertension & Vitamin D Deficiency",
                "Mild fatigue, headache following work hours", "Lifestyle modification, regular walking 30 mins daily",
                "Amlodipine 5mg OD, Cholecalciferol 60k IU weekly", "None", "BP 130/85, Vit D 18 ng/mL", "Patient advised to reduce sodium intake."
        ));
        medicalRecordRepository.save(new MedicalRecord(
                p1, doc1, "Consultation", "Acute Viral Upper Respiratory Infection",
                "Sore throat, low grade fever, runny nose", "Steam inhalation, warm saline gargle",
                "Paracetamol 650mg BD x 3 days, Cetirizine 10mg HS", "None", "Throat swab clear", "Resolved completely within 5 days."
        ));

        // 7. Seed Medical Record for Priya Sharma (P2002) - Data Isolation Test Case
        medicalRecordRepository.save(new MedicalRecord(
                p2, doc2, "Consultation", "Allergic Rhinitis",
                "Sneezing, watery eyes, nasal congestion", "Antihistamine therapy and allergen avoidance",
                "Levocetirizine 5mg OD x 7 days, Fluticasone Nasal Spray", "Dust Allergy", "IgE levels slightly elevated", "Avoid dusty environments."
        ));

        // 8. Seed Beds
        bedRepository.save(new Bed("ICU-01", "ICU", "OCCUPIED"));
        bedRepository.save(new Bed("ICU-02", "ICU", "AVAILABLE"));
        bedRepository.save(new Bed("ER-01", "Emergency", "AVAILABLE"));
        bedRepository.save(new Bed("GW-101", "General Ward", "AVAILABLE"));

        // 9. Seed Tokens & Appointments for Arun Kumar (P1001)
        tokenRepository.save(new Token("G024", p1, d1, doc1, "New Consultation", "Normal", 15));
        appointmentRepository.save(new Appointment("APT-501", p1, doc1, d1, LocalDate.now(), "09:15 AM", "New Consultation"));

        // 10. Seed Audit Logs
        auditLogRepository.save(new AuditLog("System", "Initial Demo Dataset Seeded", "Medical history records initialized"));
        notificationRepository.save(new Notification("System Ready", "MedFlow Patient Portal initialized.", "info"));
    }
}
