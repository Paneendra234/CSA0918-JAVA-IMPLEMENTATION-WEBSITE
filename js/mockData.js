/**
 * MedFlow Initial Demo Dataset
 * Contains 20+ Patients, 10 Doctors, 8 Departments, 30 Appointments,
 * 20 Tokens, 8 Emergency Cases, 30 Beds, Audit Logs, and Notifications.
 */

window.MEDFLOW_MOCK_DATA = {
  users: [
    { id: 'u1', name: 'Dr. Sarah Jenkins', email: 'admin@medflow.com', role: 'admin', avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&auto=format&fit=crop&q=80' },
    { id: 'u2', name: 'Robert Vance', email: 'reception@medflow.com', role: 'receptionist', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80' },
    { id: 'u3', name: 'Dr. Arun Kumar', email: 'dr.arun@medflow.com', role: 'doctor', deptId: 'dept1', docId: 'doc1', avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80' },
    { id: 'u4', name: 'Nurse Emily Watson', email: 'nurse.sarah@medflow.com', role: 'nurse', avatar: 'https://images.unsplash.com/photo-1594824813571-215f396469a0?w=150&auto=format&fit=crop&q=80' },
    { id: 'u5', name: 'David Miller', email: 'emergency@medflow.com', role: 'emergency', avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&auto=format&fit=crop&q=80' },
    { id: 'u6', name: 'John Doe', email: 'patient.john@medflow.com', role: 'patient', patientId: 'P1001', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80' },
  ],

  departments: [
    { id: 'dept1', code: 'G', name: 'General Medicine', icon: 'fa-user-doctor', room: '101-105', activeDoctors: 3, queueCount: 12, avgWaitMin: 18 },
    { id: 'dept2', code: 'C', name: 'Cardiology', icon: 'fa-heart-pulse', room: '201-204', activeDoctors: 2, queueCount: 8, avgWaitMin: 25 },
    { id: 'dept3', code: 'O', name: 'Orthopedics', icon: 'fa-bone', room: '301-303', activeDoctors: 2, queueCount: 6, avgWaitMin: 20 },
    { id: 'dept4', code: 'P', name: 'Pediatrics', icon: 'fa-baby', room: '106-108', activeDoctors: 2, queueCount: 9, avgWaitMin: 15 },
    { id: 'dept5', code: 'N', name: 'Neurology', icon: 'fa-brain', room: '401-403', activeDoctors: 1, queueCount: 4, avgWaitMin: 30 },
    { id: 'dept6', code: 'E', name: 'Emergency Care', icon: 'fa-truck-medical', room: 'ER Block', activeDoctors: 4, queueCount: 5, avgWaitMin: 5 },
    { id: 'dept7', code: 'D', name: 'Dermatology', icon: 'fa-allergies', room: '205-207', activeDoctors: 1, queueCount: 7, avgWaitMin: 22 },
    { id: 'dept8', code: 'ENT', name: 'Ear, Nose & Throat', icon: 'fa-head-side-cough', room: '304-306', activeDoctors: 1, queueCount: 5, avgWaitMin: 15 },
  ],

  doctors: [
    { id: 'doc1', name: 'Dr. Arun Kumar', deptId: 'dept1', deptName: 'General Medicine', spec: 'Internal Medicine Specialist', phone: '+1 555-0101', email: 'dr.arun@medflow.com', room: 'Room 101', shift: '08:00 AM - 04:00 PM', status: 'Available', todayPatients: 18, rating: 4.9 },
    { id: 'doc2', name: 'Dr. Priya Sharma', deptId: 'dept1', deptName: 'General Medicine', spec: 'General Physician', phone: '+1 555-0102', email: 'priya.sharma@medflow.com', room: 'Room 102', shift: '09:00 AM - 05:00 PM', status: 'In Consultation', todayPatients: 14, rating: 4.8 },
    { id: 'doc3', name: 'Dr. Rajesh Patel', deptId: 'dept2', deptName: 'Cardiology', spec: 'Interventional Cardiologist', phone: '+1 555-0103', email: 'rajesh.patel@medflow.com', room: 'Room 201', shift: '08:00 AM - 04:00 PM', status: 'Available', todayPatients: 11, rating: 4.9 },
    { id: 'doc4', name: 'Dr. Elena Rostova', deptId: 'dept2', deptName: 'Cardiology', spec: 'Cardiac Electrophysiologist', phone: '+1 555-0104', email: 'elena.r@medflow.com', room: 'Room 202', shift: '10:00 AM - 06:00 PM', status: 'Available', todayPatients: 9, rating: 4.7 },
    { id: 'doc5', name: 'Dr. Marcus Vance', deptId: 'dept3', deptName: 'Orthopedics', spec: 'Orthopedic Surgeon', phone: '+1 555-0105', email: 'marcus.v@medflow.com', room: 'Room 301', shift: '08:00 AM - 04:00 PM', status: 'Available', todayPatients: 12, rating: 4.9 },
    { id: 'doc6', name: 'Dr. Sophia Lin', deptId: 'dept4', deptName: 'Pediatrics', spec: 'Pediatric Specialist', phone: '+1 555-0106', email: 'sophia.lin@medflow.com', room: 'Room 106', shift: '09:00 AM - 05:00 PM', status: 'Available', todayPatients: 15, rating: 5.0 },
    { id: 'doc7', name: 'Dr. Michael Chang', deptId: 'dept5', deptName: 'Neurology', spec: 'Consultant Neurologist', phone: '+1 555-0107', email: 'michael.chang@medflow.com', room: 'Room 401', shift: '08:00 AM - 04:00 PM', status: 'Available', todayPatients: 8, rating: 4.8 },
    { id: 'doc8', name: 'Dr. Victor Hugo', deptId: 'dept6', deptName: 'Emergency Care', spec: 'Emergency Medicine Lead', phone: '+1 555-0108', email: 'victor.hugo@medflow.com', room: 'ER Trauma 1', shift: '24/7 Rotational', status: 'Available', todayPatients: 24, rating: 4.9 },
    { id: 'doc9', name: 'Dr. Sarah Al-Mansoor', deptId: 'dept7', deptName: 'Dermatology', spec: 'Consultant Dermatologist', phone: '+1 555-0109', email: 'sarah.mansoor@medflow.com', room: 'Room 205', shift: '09:00 AM - 03:00 PM', status: 'Available', todayPatients: 10, rating: 4.7 },
    { id: 'doc10', name: 'Dr. Robert Thorne', deptId: 'dept8', deptName: 'Ear, Nose & Throat', spec: 'ENT Surgeon', phone: '+1 555-0110', email: 'robert.thorne@medflow.com', room: 'Room 304', shift: '08:00 AM - 04:00 PM', status: 'Available', todayPatients: 9, rating: 4.8 }
  ],

  patients: [
    { id: 'P1001', name: 'John Doe', age: 38, gender: 'Male', dob: '1988-04-12', phone: '+1 555-9011', email: 'patient.john@medflow.com', address: '742 Evergreen Terrace, Springfield', bloodGroup: 'O+', emergencyContact: 'Mary Doe (+1 555-9012)', history: 'Hypertension, Mild Asthma', allergies: 'Penicillin', regDate: '2025-01-15' },
    { id: 'P1002', name: 'Jane Smith', age: 45, gender: 'Female', dob: '1981-08-23', phone: '+1 555-9022', email: 'jane.smith@example.com', address: '123 Elm Street, Metropolis', bloodGroup: 'A+', emergencyContact: 'Mark Smith (+1 555-9023)', history: 'Type 2 Diabetes', allergies: 'Dust, Latex', regDate: '2025-02-01' },
    { id: 'P1003', name: 'Robert Johnson', age: 62, gender: 'Male', dob: '1964-11-05', phone: '+1 555-9033', email: 'r.johnson@example.com', address: '456 Oak Avenue, Gotham', bloodGroup: 'B+', emergencyContact: 'Susan Johnson (+1 555-9034)', history: 'Coronary Artery Disease', allergies: 'Sulfa Drugs', regDate: '2025-02-10' },
    { id: 'P1004', name: 'Emily Davis', age: 29, gender: 'Female', dob: '1997-02-18', phone: '+1 555-9044', email: 'emily.d@example.com', address: '789 Maple Drive, Star City', bloodGroup: 'AB+', emergencyContact: 'Paul Davis (+1 555-9045)', history: 'None', allergies: 'None', regDate: '2025-02-15' },
    { id: 'P1005', name: 'Michael Brown', age: 53, gender: 'Male', dob: '1973-09-30', phone: '+1 555-9055', email: 'mbrown@example.com', address: '321 Pine Street, Central City', bloodGroup: 'O-', emergencyContact: 'Linda Brown (+1 555-9056)', history: 'Chronic Back Pain', allergies: 'Aspirin', regDate: '2025-02-20' },
    { id: 'P1006', name: 'Sarah Wilson', age: 31, gender: 'Female', dob: '1995-06-14', phone: '+1 555-9066', email: 'swilson@example.com', address: '654 Birch Road, Coast City', bloodGroup: 'A-', emergencyContact: 'Tom Wilson (+1 555-9067)', history: 'Migraines', allergies: 'Peanuts', regDate: '2025-03-01' },
    { id: 'P1007', name: 'David Taylor', age: 71, gender: 'Male', dob: '1955-01-25', phone: '+1 555-9077', email: 'dtaylor@example.com', address: '987 Cedar Lane, Bludhaven', bloodGroup: 'B-', emergencyContact: 'Anna Taylor (+1 555-9078)', history: 'Arthritis, Hypertension', allergies: 'Iodine', regDate: '2025-03-05' },
    { id: 'P1008', name: 'Amanda Martinez', age: 24, gender: 'Female', dob: '2002-12-08', phone: '+1 555-9088', email: 'amanda.m@example.com', address: '147 Walnut Blvd, Keystone', bloodGroup: 'O+', emergencyContact: 'Carlos Martinez (+1 555-9089)', history: 'Asthma', allergies: 'Shellfish', regDate: '2025-03-10' },
    { id: 'P1009', name: 'James Anderson', age: 50, gender: 'Male', dob: '1976-07-19', phone: '+1 555-9099', email: 'j.anderson@example.com', address: '258 Spruce St, National City', bloodGroup: 'AB-', emergencyContact: 'Karen Anderson (+1 555-9100)', history: 'High Cholesterol', allergies: 'Codeine', regDate: '2025-03-12' },
    { id: 'P1010', name: 'Olivia Thomas', age: 7, gender: 'Female', dob: '2019-03-22', phone: '+1 555-9111', email: 'parent.thomas@example.com', address: '369 Ash Ave, Smallville', bloodGroup: 'A+', emergencyContact: 'Rachel Thomas (+1 555-9112)', history: 'Frequent Tonsillitis', allergies: 'None', regDate: '2025-03-15' },
    { id: 'P1011', name: 'William Jackson', age: 68, gender: 'Male', dob: '1958-10-11', phone: '+1 555-9122', email: 'w.jackson@example.com', address: '741 Willow Ct, Hill Valley', bloodGroup: 'O+', emergencyContact: 'Betty Jackson (+1 555-9123)', history: 'Pacemaker Implantation 2021', allergies: 'Sulfa', regDate: '2025-03-18' },
    { id: 'P1012', name: 'Sophia White', age: 28, gender: 'Female', dob: '1998-05-04', phone: '+1 555-9133', email: 'sophia.w@example.com', address: '852 Poplar St, Scranton', bloodGroup: 'B+', emergencyContact: 'Ethan White (+1 555-9134)', history: 'Pregnant (2nd Trimester)', allergies: 'Lactose', regDate: '2025-03-20' },
    { id: 'P1013', name: 'Benjamin Harris', age: 41, gender: 'Male', dob: '1985-09-17', phone: '+1 555-9144', email: 'bharris@example.com', address: '963 Chestnut St, Pawnee', bloodGroup: 'A+', emergencyContact: 'Chloe Harris (+1 555-9145)', history: 'GERD', allergies: 'None', regDate: '2025-03-22' },
    { id: 'P1014', name: 'Charlotte Clark', age: 34, gender: 'Female', dob: '1992-11-29', phone: '+1 555-9155', email: 'c.clark@example.com', address: '159 Redwood Way, Stars Hollow', bloodGroup: 'O-', emergencyContact: 'Jack Clark (+1 555-9156)', history: 'Thyroiditis', allergies: 'Amoxicillin', regDate: '2025-03-25' },
    { id: 'P1015', name: 'Daniel Lewis', age: 59, gender: 'Male', dob: '1967-03-15', phone: '+1 555-9166', email: 'dlewis@example.com', address: '357 Cypress Dr, Sunnydale', bloodGroup: 'AB+', emergencyContact: 'Grace Lewis (+1 555-9167)', history: 'Osteoarthritis', allergies: 'NSAIDs', regDate: '2025-03-28' },
    { id: 'P1016', name: 'Mia Robinson', age: 12, gender: 'Female', dob: '2014-07-02', phone: '+1 555-9177', email: 'parent.robinson@example.com', address: '468 Magnolia St, Mystic Falls', bloodGroup: 'B-', emergencyContact: 'David Robinson (+1 555-9178)', history: 'Seasonal Allergies', allergies: 'Pollen', regDate: '2025-04-01' },
    { id: 'P1017', name: 'Ethan Walker', age: 48, gender: 'Male', dob: '1978-01-31', phone: '+1 555-9188', email: 'ewalker@example.com', address: '579 Sycamore St, Rosewood', bloodGroup: 'A-', emergencyContact: 'Nancy Walker (+1 555-9189)', history: 'Kidney Stones 2023', allergies: 'None', regDate: '2025-04-03' },
    { id: 'P1018', name: 'Isabella Young', age: 26, gender: 'Female', dob: '2000-09-10', phone: '+1 555-9199', email: 'iyoung@example.com', address: '680 Hickory Ln, Beacon Hills', bloodGroup: 'O+', emergencyContact: 'Chris Young (+1 555-9200)', history: 'Eczema', allergies: 'Nickel', regDate: '2025-04-05' },
    { id: 'P1019', name: 'Alexander King', age: 65, gender: 'Male', dob: '1961-04-20', phone: '+1 555-9211', email: 'aking@example.com', address: '791 Alder Ct, Riverdale', bloodGroup: 'B+', emergencyContact: 'Helen King (+1 555-9212)', history: 'Type 2 Diabetes, Diabetic Neuropathy', allergies: 'Sulfa', regDate: '2025-04-08' },
    { id: 'P1020', name: 'Abigail Scott', age: 39, gender: 'Female', dob: '1987-12-03', phone: '+1 555-9222', email: 'ascott@example.com', address: '802 Beech St, Dillon', bloodGroup: 'A+', emergencyContact: 'Mark Scott (+1 555-9223)', history: 'Hypertension', allergies: 'Codeine', regDate: '2025-04-10' }
  ],

  tokens: [
    { id: 'TK-101', tokenNum: 'G024', patientId: 'P1001', patientName: 'John Doe', deptId: 'dept1', deptName: 'General Medicine', docId: 'doc1', docName: 'Dr. Arun Kumar', visitType: 'Follow-up', priority: 'Normal', status: 'In Consultation', generatedAt: '09:15 AM', estWaitMin: 0 },
    { id: 'TK-102', tokenNum: 'G025', patientId: 'P1002', patientName: 'Jane Smith', deptId: 'dept1', deptName: 'General Medicine', docId: 'doc1', docName: 'Dr. Arun Kumar', visitType: 'New Consultation', priority: 'Normal', status: 'Waiting', generatedAt: '09:20 AM', estWaitMin: 15 },
    { id: 'TK-103', tokenNum: 'G026', patientId: 'P1007', patientName: 'David Taylor', deptId: 'dept1', deptName: 'General Medicine', docId: 'doc2', docName: 'Dr. Priya Sharma', visitType: 'Follow-up', priority: 'Senior Citizen', status: 'Waiting', generatedAt: '09:25 AM', estWaitMin: 10 },
    { id: 'TK-104', tokenNum: 'C018', patientId: 'P1003', patientName: 'Robert Johnson', deptId: 'dept2', deptName: 'Cardiology', docId: 'doc3', docName: 'Dr. Rajesh Patel', visitType: 'Diagnostic', priority: 'Senior Citizen', status: 'Waiting', generatedAt: '09:10 AM', estWaitMin: 20 },
    { id: 'TK-105', tokenNum: 'C019', patientId: 'P1009', patientName: 'James Anderson', deptId: 'dept2', deptName: 'Cardiology', docId: 'doc4', docName: 'Dr. Elena Rostova', visitType: 'New Consultation', priority: 'Normal', status: 'Waiting', generatedAt: '09:30 AM', estWaitMin: 35 },
    { id: 'TK-106', tokenNum: 'O005', patientId: 'P1005', patientName: 'Michael Brown', deptId: 'dept3', deptName: 'Orthopedics', docId: 'doc5', docName: 'Dr. Marcus Vance', visitType: 'Follow-up', priority: 'Normal', status: 'In Consultation', generatedAt: '09:00 AM', estWaitMin: 0 },
    { id: 'TK-107', tokenNum: 'O006', patientId: 'P1015', patientName: 'Daniel Lewis', deptId: 'dept3', deptName: 'Orthopedics', docId: 'doc5', docName: 'Dr. Marcus Vance', visitType: 'New Consultation', priority: 'Normal', status: 'Waiting', generatedAt: '09:35 AM', estWaitMin: 20 },
    { id: 'TK-108', tokenNum: 'P012', patientId: 'P1010', patientName: 'Olivia Thomas', deptId: 'dept4', deptName: 'Pediatrics', docId: 'doc6', docName: 'Dr. Sophia Lin', visitType: 'New Consultation', priority: 'Normal', status: 'Waiting', generatedAt: '09:15 AM', estWaitMin: 15 },
    { id: 'TK-109', tokenNum: 'P013', patientId: 'P1016', patientName: 'Mia Robinson', deptId: 'dept4', deptName: 'Pediatrics', docId: 'doc6', docName: 'Dr. Sophia Lin', visitType: 'Follow-up', priority: 'Normal', status: 'Waiting', generatedAt: '09:40 AM', estWaitMin: 30 },
    { id: 'TK-110', tokenNum: 'N004', patientId: 'P1006', patientName: 'Sarah Wilson', deptId: 'dept5', deptName: 'Neurology', docId: 'doc7', docName: 'Dr. Michael Chang', visitType: 'New Consultation', priority: 'Normal', status: 'Waiting', generatedAt: '09:05 AM', estWaitMin: 25 },
    { id: 'TK-111', tokenNum: 'E009', patientId: 'P1011', patientName: 'William Jackson', deptId: 'dept6', deptName: 'Emergency Care', docId: 'doc8', docName: 'Dr. Victor Hugo', visitType: 'Emergency', priority: 'Emergency', status: 'Called', generatedAt: '09:45 AM', estWaitMin: 2 },
    { id: 'TK-112', tokenNum: 'E010', patientId: 'P1017', patientName: 'Ethan Walker', deptId: 'dept6', deptName: 'Emergency Care', docId: 'doc8', docName: 'Dr. Victor Hugo', visitType: 'Emergency', priority: 'Emergency', status: 'Waiting', generatedAt: '09:50 AM', estWaitMin: 5 },
    { id: 'TK-113', tokenNum: 'D008', patientId: 'P1018', patientName: 'Isabella Young', deptId: 'dept7', deptName: 'Dermatology', docId: 'doc9', docName: 'Dr. Sarah Al-Mansoor', visitType: 'New Consultation', priority: 'Normal', status: 'Waiting', generatedAt: '09:22 AM', estWaitMin: 18 },
    { id: 'TK-114', tokenNum: 'ENT005', patientId: 'P1020', patientName: 'Abigail Scott', deptId: 'dept8', deptName: 'Ear, Nose & Throat', docId: 'doc10', docName: 'Dr. Robert Thorne', visitType: 'Follow-up', priority: 'Normal', status: 'Waiting', generatedAt: '09:28 AM', estWaitMin: 12 },
    { id: 'TK-115', tokenNum: 'G023', patientId: 'P1004', patientName: 'Emily Davis', deptId: 'dept1', deptName: 'General Medicine', docId: 'doc1', docName: 'Dr. Arun Kumar', visitType: 'New Consultation', priority: 'Normal', status: 'Completed', generatedAt: '08:30 AM', estWaitMin: 0 },
    { id: 'TK-116', tokenNum: 'G022', patientId: 'P1013', patientName: 'Benjamin Harris', deptId: 'dept1', deptName: 'General Medicine', docId: 'doc2', docName: 'Dr. Priya Sharma', visitType: 'Follow-up', priority: 'Normal', status: 'Completed', generatedAt: '08:15 AM', estWaitMin: 0 },
    { id: 'TK-117', tokenNum: 'C017', patientId: 'P1019', patientName: 'Alexander King', deptId: 'dept2', deptName: 'Cardiology', docId: 'doc3', docName: 'Dr. Rajesh Patel', visitType: 'Follow-up', priority: 'Senior Citizen', status: 'Completed', generatedAt: '08:45 AM', estWaitMin: 0 },
    { id: 'TK-118', tokenNum: 'P011', patientId: 'P1012', patientName: 'Sophia White', deptId: 'dept4', deptName: 'Pediatrics', docId: 'doc6', docName: 'Dr. Sophia Lin', visitType: 'New Consultation', priority: 'Pregnant', status: 'Completed', generatedAt: '08:50 AM', estWaitMin: 0 },
    { id: 'TK-119', tokenNum: 'G027', patientId: 'P1014', patientName: 'Charlotte Clark', deptId: 'dept1', deptName: 'General Medicine', docId: 'doc1', docName: 'Dr. Arun Kumar', visitType: 'New Consultation', priority: 'Normal', status: 'Waiting', generatedAt: '09:55 AM', estWaitMin: 45 },
    { id: 'TK-120', tokenNum: 'O007', patientId: 'P1008', patientName: 'Amanda Martinez', deptId: 'dept3', deptName: 'Orthopedics', docId: 'doc5', docName: 'Dr. Marcus Vance', visitType: 'New Consultation', priority: 'Normal', status: 'Waiting', generatedAt: '09:58 AM', estWaitMin: 35 }
  ],

  emergencies: [
    { id: 'E001', emergencyNum: 'EMG-901', patientId: 'P1011', patientName: 'William Jackson', age: 68, gender: 'Male', arrivalTime: '09:45 AM', arrivalMethod: 'Ambulance', priority: 'CRITICAL', vitals: { hr: 135, bp: '185/110', o2: 88, temp: 37.8, rr: 28, gcs: 'E3V4M5 (Alert)' }, symptoms: 'Acute Chest Pain, Dyspnea, Diaphoresis', assignedDoc: 'Dr. Victor Hugo', assignedDept: 'Emergency Care', bedId: 'bed-icu-01', stage: 'Treatment', status: 'Active' },
    { id: 'E002', emergencyNum: 'EMG-902', patientId: 'P1017', patientName: 'Ethan Walker', age: 48, gender: 'Male', arrivalTime: '09:50 AM', arrivalMethod: 'Walk-in', priority: 'HIGH', vitals: { hr: 110, bp: '150/95', o2: 94, temp: 38.5, rr: 22, gcs: '15 (Full)' }, symptoms: 'Severe Abdominal Pain (Possible Appendicitis)', assignedDoc: 'Dr. Victor Hugo', assignedDept: 'Emergency Care', bedId: 'bed-er-02', stage: 'Doctor Assignment', status: 'Active' },
    { id: 'E003', emergencyNum: 'EMG-903', patientId: 'P1003', patientName: 'Robert Johnson', age: 62, gender: 'Male', arrivalTime: '08:30 AM', arrivalMethod: 'Ambulance', priority: 'CRITICAL', vitals: { hr: 142, bp: '190/115', o2: 89, temp: 37.2, rr: 26, gcs: 'Somnolent' }, symptoms: 'Hypertensive Crisis, Syncope', assignedDoc: 'Dr. Rajesh Patel', assignedDept: 'Cardiology', bedId: 'bed-icu-02', stage: 'Observation', status: 'Active' },
    { id: 'E004', emergencyNum: 'EMG-904', patientId: 'P1005', patientName: 'Michael Brown', age: 53, gender: 'Male', arrivalTime: '07:50 AM', arrivalMethod: 'Police', priority: 'HIGH', vitals: { hr: 98, bp: '140/88', o2: 96, temp: 36.9, rr: 18, gcs: '15' }, symptoms: 'Laceration Trauma, Fractured Ribs', assignedDoc: 'Dr. Marcus Vance', assignedDept: 'Orthopedics', bedId: 'bed-er-03', stage: 'Treatment', status: 'Active' },
    { id: 'E005', emergencyNum: 'EMG-905', patientId: 'P1008', patientName: 'Amanda Martinez', age: 24, gender: 'Female', arrivalTime: '07:15 AM', arrivalMethod: 'Walk-in', priority: 'MEDIUM', vitals: { hr: 92, bp: '125/80', o2: 95, temp: 37.0, rr: 19, gcs: '15' }, symptoms: 'Acute Asthma Attack (Responding to Nebulizer)', assignedDoc: 'Dr. Victor Hugo', assignedDept: 'Emergency Care', bedId: 'bed-er-04', stage: 'Observation', status: 'Active' },
    { id: 'E006', emergencyNum: 'EMG-906', patientId: 'P1019', patientName: 'Alexander King', age: 65, gender: 'Male', arrivalTime: '06:40 AM', arrivalMethod: 'Ambulance', priority: 'HIGH', vitals: { hr: 115, bp: '165/100', o2: 93, temp: 37.4, rr: 24, gcs: '15' }, symptoms: 'Hyperglycemic Crisis (BS > 450 mg/dL)', assignedDoc: 'Dr. Arun Kumar', assignedDept: 'General Medicine', bedId: 'bed-icu-03', stage: 'Admission', status: 'Active' },
    { id: 'E007', emergencyNum: 'EMG-907', patientId: 'P1002', patientName: 'Jane Smith', age: 45, gender: 'Female', arrivalTime: 'Yesterday', arrivalMethod: 'Referral', priority: 'LOW', vitals: { hr: 78, bp: '120/80', o2: 98, temp: 36.8, rr: 16, gcs: '15' }, symptoms: 'Mild Allergic Rash', assignedDoc: 'Dr. Sarah Al-Mansoor', assignedDept: 'Dermatology', bedId: 'bed-gen-01', stage: 'Discharge', status: 'Completed' },
    { id: 'E008', emergencyNum: 'EMG-908', patientId: 'P1014', patientName: 'Charlotte Clark', age: 34, gender: 'Female', arrivalTime: 'Yesterday', arrivalMethod: 'Walk-in', priority: 'MEDIUM', vitals: { hr: 84, bp: '118/76', o2: 97, temp: 38.8, rr: 18, gcs: '15' }, symptoms: 'High Grade Fever & Dehydration', assignedDoc: 'Dr. Priya Sharma', assignedDept: 'General Medicine', bedId: 'bed-gen-02', stage: 'Discharge', status: 'Completed' }
  ],

  beds: [
    // ICU Beds
    { id: 'bed-icu-01', code: 'ICU-01', dept: 'ICU', status: 'Occupied', patientName: 'William Jackson', patientId: 'P1011', assignedDate: '2025-04-12 09:50' },
    { id: 'bed-icu-02', code: 'ICU-02', dept: 'ICU', status: 'Occupied', patientName: 'Robert Johnson', patientId: 'P1003', assignedDate: '2025-04-12 08:35' },
    { id: 'bed-icu-03', code: 'ICU-03', dept: 'ICU', status: 'Occupied', patientName: 'Alexander King', patientId: 'P1019', assignedDate: '2025-04-12 06:45' },
    { id: 'bed-icu-04', code: 'ICU-04', dept: 'ICU', status: 'Available', patientName: '', patientId: '', assignedDate: '' },
    { id: 'bed-icu-05', code: 'ICU-05', dept: 'ICU', status: 'Reserved', patientName: 'Pending Transfer P1009', patientId: 'P1009', assignedDate: '2025-04-12 10:00' },

    // Emergency Beds
    { id: 'bed-er-01', code: 'ER-01', dept: 'Emergency', status: 'Available', patientName: '', patientId: '', assignedDate: '' },
    { id: 'bed-er-02', code: 'ER-02', dept: 'Emergency', status: 'Occupied', patientName: 'Ethan Walker', patientId: 'P1017', assignedDate: '2025-04-12 09:55' },
    { id: 'bed-er-03', code: 'ER-03', dept: 'Emergency', status: 'Occupied', patientName: 'Michael Brown', patientId: 'P1005', assignedDate: '2025-04-12 08:00' },
    { id: 'bed-er-04', code: 'ER-04', dept: 'Emergency', status: 'Occupied', patientName: 'Amanda Martinez', patientId: 'P1008', assignedDate: '2025-04-12 07:20' },
    { id: 'bed-er-05', code: 'ER-05', dept: 'Emergency', status: 'Maintenance', patientName: '', patientId: '', assignedDate: '' },

    // General Ward
    { id: 'bed-gen-01', code: 'GW-101', dept: 'General Ward', status: 'Available', patientName: '', patientId: '', assignedDate: '' },
    { id: 'bed-gen-02', code: 'GW-102', dept: 'General Ward', status: 'Available', patientName: '', patientId: '', assignedDate: '' },
    { id: 'bed-gen-03', code: 'GW-103', dept: 'General Ward', status: 'Occupied', patientName: 'Emily Davis', patientId: 'P1004', assignedDate: '2025-04-11 14:00' },
    { id: 'bed-gen-04', code: 'GW-104', dept: 'General Ward', status: 'Occupied', patientName: 'Benjamin Harris', patientId: 'P1013', assignedDate: '2025-04-11 16:30' },
    { id: 'bed-gen-05', code: 'GW-105', dept: 'General Ward', status: 'Reserved', patientName: 'Post-Op P1015', patientId: 'P1015', assignedDate: '' },

    // Private Ward
    { id: 'bed-pvt-01', code: 'PVT-201', dept: 'Private Ward', status: 'Occupied', patientName: 'Sarah Wilson', patientId: 'P1006', assignedDate: '2025-04-11 10:00' },
    { id: 'bed-pvt-02', code: 'PVT-202', dept: 'Private Ward', status: 'Available', patientName: '', patientId: '', assignedDate: '' },
    { id: 'bed-pvt-03', code: 'PVT-203', dept: 'Private Ward', status: 'Available', patientName: '', patientId: '', assignedDate: '' },

    // Pediatric Ward
    { id: 'bed-ped-01', code: 'PED-301', dept: 'Pediatric Ward', status: 'Occupied', patientName: 'Olivia Thomas', patientId: 'P1010', assignedDate: '2025-04-12 09:20' },
    { id: 'bed-ped-02', code: 'PED-302', dept: 'Pediatric Ward', status: 'Available', patientName: '', patientId: '', assignedDate: '' },
    { id: 'bed-ped-03', code: 'PED-303', dept: 'Pediatric Ward', status: 'Available', patientName: '', patientId: '', assignedDate: '' },

    // Maternity Ward
    { id: 'bed-mat-01', code: 'MAT-401', dept: 'Maternity', status: 'Occupied', patientName: 'Sophia White', patientId: 'P1012', assignedDate: '2025-04-11 18:00' },
    { id: 'bed-mat-02', code: 'MAT-402', dept: 'Maternity', status: 'Available', patientName: '', patientId: '', assignedDate: '' }
  ],

  appointments: [
    { id: 'APT-501', patientId: 'P1001', patientName: 'John Doe', docId: 'doc1', docName: 'Dr. Arun Kumar', deptId: 'dept1', deptName: 'General Medicine', date: '2025-04-12', time: '09:15 AM', type: 'Follow-up', status: 'In Consultation' },
    { id: 'APT-502', patientId: 'P1002', patientName: 'Jane Smith', docId: 'doc1', docName: 'Dr. Arun Kumar', deptId: 'dept1', deptName: 'General Medicine', date: '2025-04-12', time: '09:30 AM', type: 'New Consultation', status: 'Waiting' },
    { id: 'APT-503', patientId: 'P1003', patientName: 'Robert Johnson', docId: 'doc3', docName: 'Dr. Rajesh Patel', deptId: 'dept2', deptName: 'Cardiology', date: '2025-04-12', time: '10:00 AM', type: 'Diagnostic', status: 'Scheduled' },
    { id: 'APT-504', patientId: 'P1004', patientName: 'Emily Davis', docId: 'doc1', docName: 'Dr. Arun Kumar', deptId: 'dept1', deptName: 'General Medicine', date: '2025-04-12', time: '08:30 AM', type: 'New Consultation', status: 'Completed' },
    { id: 'APT-505', patientId: 'P1005', patientName: 'Michael Brown', docId: 'doc5', docName: 'Dr. Marcus Vance', deptId: 'dept3', deptName: 'Orthopedics', date: '2025-04-12', time: '09:00 AM', type: 'Follow-up', status: 'In Consultation' },
    { id: 'APT-506', patientId: 'P1006', patientName: 'Sarah Wilson', docId: 'doc7', docName: 'Dr. Michael Chang', deptId: 'dept5', deptName: 'Neurology', date: '2025-04-12', time: '10:30 AM', type: 'New Consultation', status: 'Confirmed' },
    { id: 'APT-507', patientId: 'P1007', patientName: 'David Taylor', docId: 'doc2', docName: 'Dr. Priya Sharma', deptId: 'dept1', deptName: 'General Medicine', date: '2025-04-12', time: '11:00 AM', type: 'Follow-up', status: 'Confirmed' },
    { id: 'APT-508', patientId: 'P1008', patientName: 'Amanda Martinez', docId: 'doc5', docName: 'Dr. Marcus Vance', deptId: 'dept3', deptName: 'Orthopedics', date: '2025-04-12', time: '11:30 AM', type: 'New Consultation', status: 'Scheduled' },
    { id: 'APT-509', patientId: 'P1009', patientName: 'James Anderson', docId: 'doc4', docName: 'Dr. Elena Rostova', deptId: 'dept2', deptName: 'Cardiology', date: '2025-04-12', time: '02:00 PM', type: 'New Consultation', status: 'Scheduled' },
    { id: 'APT-510', patientId: 'P1010', patientName: 'Olivia Thomas', docId: 'doc6', docName: 'Dr. Sophia Lin', deptId: 'dept4', deptName: 'Pediatrics', date: '2025-04-12', time: '02:30 PM', type: 'New Consultation', status: 'Confirmed' }
  ],

  consultations: [
    {
      id: 'CONS-801',
      tokenNum: 'G023',
      patientId: 'P1004',
      patientName: 'Emily Davis',
      docId: 'doc1',
      docName: 'Dr. Arun Kumar',
      deptName: 'General Medicine',
      visitDate: '2025-04-12 08:45 AM',
      chiefComplaint: 'Persistent dry cough and mild fever for 3 days.',
      symptoms: ['Dry Cough', 'Low-grade Fever (100.2 F)', 'Fatigue', 'Sore Throat'],
      diagnosis: 'Acute Viral Upper Respiratory Tract Infection',
      vitals: { hr: 82, bp: '118/78', o2: 98, temp: 37.9, rr: 16 },
      treatment: 'Symptomatic management, hydration, warm saline gargle.',
      prescription: [
        { medication: 'Paracetamol 500mg', dosage: '1 tablet 3 times a day after meals', duration: '5 days' },
        { medication: 'Cetirizine 10mg', dosage: '1 tablet at bedtime', duration: '5 days' },
        { medication: 'Cough Syrup (Dextromethorphan)', dosage: '10 ml twice daily', duration: '5 days' }
      ],
      labTests: ['Complete Blood Count (CBC)'],
      doctorNotes: 'Patient advised rest for 3 days. Re-evaluate if fever > 102F or shortness of breath occurs.',
      followUpDate: '2025-04-19'
    }
  ],

  auditLogs: [
    { id: 'LOG-301', timestamp: '2025-04-12 09:50 AM', user: 'David Miller (Emergency Staff)', action: 'Emergency Registration', record: 'EMG-902 / Ethan Walker', priority: 'HIGH' },
    { id: 'LOG-302', timestamp: '2025-04-12 09:45 AM', user: 'Nurse Emily Watson', action: 'Triage Assessment Completed', record: 'EMG-901 / William Jackson', priority: 'CRITICAL' },
    { id: 'LOG-303', timestamp: '2025-04-12 09:35 AM', user: 'Robert Vance (Receptionist)', action: 'Token Generated', record: 'Token O006 for Daniel Lewis', priority: 'Normal' },
    { id: 'LOG-304', timestamp: '2025-04-12 09:20 AM', user: 'Dr. Arun Kumar', action: 'Token Called', record: 'Token G024 / John Doe', priority: 'Normal' },
    { id: 'LOG-305', timestamp: '2025-04-12 09:15 AM', user: 'Dr. Arun Kumar', action: 'Consultation Completed', record: 'Token G023 / Emily Davis', priority: 'Normal' },
    { id: 'LOG-306', timestamp: '2025-04-12 09:00 AM', user: 'Robert Vance (Receptionist)', action: 'New Patient Registered', record: 'P1020 / Abigail Scott', priority: 'Normal' },
    { id: 'LOG-307', timestamp: '2025-04-12 08:35 AM', user: 'Nurse Emily Watson', action: 'Bed Assigned', record: 'Bed ICU-02 to Robert Johnson', priority: 'CRITICAL' }
  ],

  notifications: [
    { id: 'NOTIF-1', title: 'Critical Emergency Alert', message: 'EMG-901 William Jackson arrived via Ambulance (CRITICAL). ICU Bed assigned.', timestamp: '10 mins ago', type: 'emergency', unread: true },
    { id: 'NOTIF-2', title: 'Token Called', message: 'Token G024 (John Doe) called to Room 101 by Dr. Arun Kumar.', timestamp: '25 mins ago', type: 'token', unread: true },
    { id: 'NOTIF-3', title: 'Bed Capacity Warning', message: 'ICU Ward reaches 75% occupancy (3 of 4 occupied).', timestamp: '40 mins ago', type: 'warning', unread: false },
    { id: 'NOTIF-4', title: 'New Appointment Booked', message: 'Jane Smith booked appointment with Dr. Arun Kumar for 09:30 AM.', timestamp: '1 hour ago', type: 'appointment', unread: false }
  ]
};
