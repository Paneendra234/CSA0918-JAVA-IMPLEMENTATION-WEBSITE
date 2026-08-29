/**
 * MedFlow Reactive State Management Engine
 * Handles application state, localStorage sync, subscribers, live queue tick simulation,
 * and CRUD actions.
 */

class MedFlowState {
  constructor() {
    this.storageKey = 'medflow_app_state_v1';
    this.listeners = [];
    this.init();
  }

  init() {
    const saved = localStorage.getItem(this.storageKey);
    if (saved) {
      try {
        this.data = JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved state, reloading default data:', e);
        this.data = this.getDefaultData();
      }
    } else {
      this.data = this.getDefaultData();
    }

    // Ensure session current user exists
    if (!this.data.currentUser) {
      this.data.currentUser = this.data.users[0]; // Admin by default
    }

    this.save();
    this.startLiveSimulation();
  }

  getDefaultData() {
    return JSON.parse(JSON.stringify(window.MEDFLOW_MOCK_DATA));
  }

  save() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.data));
    this.notify();
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach(listener => {
      try {
        listener(this.data);
      } catch (err) {
        console.error('State subscriber error:', err);
      }
    });
  }

  // --- Auth & User Actions ---
  setCurrentUser(user) {
    this.data.currentUser = user;
    this.addAuditLog(`User Logged In`, `Role: ${user.role} (${user.name})`);
    this.save();
  }

  logout() {
    const userName = this.data.currentUser ? this.data.currentUser.name : 'User';
    this.addAuditLog(`User Logged Out`, `${userName}`);
    this.data.currentUser = null;
    this.save();
  }

  toggleDarkMode() {
    this.data.darkMode = !this.data.darkMode;
    this.save();
  }

  // --- Patient Actions ---
  addPatient(patientData) {
    const newId = `P${1000 + this.data.patients.length + 1}`;
    const newPatient = {
      id: newId,
      ...patientData,
      regDate: new Date().toISOString().split('T')[0]
    };
    this.data.patients.unshift(newPatient);
    this.addAuditLog('Patient Registered', `${newId} - ${newPatient.name}`);
    this.addNotification('New Patient Registered', `Patient ${newPatient.name} (${newId}) added to directory.`, 'patient');
    this.save();
    return newPatient;
  }

  updatePatient(id, updatedFields) {
    const index = this.data.patients.findIndex(p => p.id === id);
    if (index !== -1) {
      this.data.patients[index] = { ...this.data.patients[index], ...updatedFields };
      this.addAuditLog('Patient Updated', `${id} - ${this.data.patients[index].name}`);
      this.save();
    }
  }

  deletePatient(id) {
    const patient = this.data.patients.find(p => p.id === id);
    if (patient) {
      this.data.patients = this.data.patients.filter(p => p.id !== id);
      this.addAuditLog('Patient Deleted', `${id} - ${patient.name}`);
      this.save();
    }
  }

  // --- Token & Queue Actions ---
  generateToken({ patientId, deptId, docId, visitType, priority }) {
    const patient = this.data.patients.find(p => p.id === patientId);
    const dept = this.data.departments.find(d => d.id === deptId);
    const doc = this.data.doctors.find(d => d.id === docId);

    if (!patient || !dept) return null;

    // Calculate prefix and number count
    const deptTokens = this.data.tokens.filter(t => t.deptId === deptId);
    const numSeq = deptTokens.length + 1;
    const padNum = numSeq < 10 ? `00${numSeq}` : numSeq < 100 ? `0${numSeq}` : `${numSeq}`;
    const tokenNum = `${dept.code}${padNum}`;

    // Estimated wait time based on waiting count
    const waitingInDept = deptTokens.filter(t => t.status === 'Waiting').length;
    const estWaitMin = (waitingInDept + 1) * (dept.avgWaitMin || 15);

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newToken = {
      id: `TK-${Date.now()}`,
      tokenNum,
      patientId: patient.id,
      patientName: patient.name,
      deptId: dept.id,
      deptName: dept.name,
      docId: doc ? doc.id : '',
      docName: doc ? doc.name : 'Assigned Physician',
      visitType: visitType || 'New Consultation',
      priority: priority || 'Normal',
      status: 'Waiting',
      generatedAt: timeStr,
      estWaitMin
    };

    this.data.tokens.push(newToken);
    dept.queueCount = (dept.queueCount || 0) + 1;

    this.addAuditLog('Token Generated', `Token ${tokenNum} generated for ${patient.name} (${dept.name})`);
    this.addNotification('Token Generated', `Token ${tokenNum} created for ${patient.name}. Est. wait: ${estWaitMin} mins.`, 'token');
    this.save();
    return newToken;
  }

  updateTokenStatus(tokenId, newStatus) {
    const token = this.data.tokens.find(t => t.id === tokenId);
    if (token) {
      token.status = newStatus;
      if (newStatus === 'In Consultation' || newStatus === 'Called') {
        this.addNotification('Token Called', `Token ${token.tokenNum} (${token.patientName}) called to ${token.docName}.`, 'token');
      }
      this.addAuditLog('Token Status Changed', `Token ${token.tokenNum} set to ${newStatus}`);
      this.save();
    }
  }

  callNextToken(deptId, docId) {
    // Priority order sorting: Emergency > Critical > Senior Citizen / Pregnant / Disabled > Normal
    const priorityWeight = { 'Emergency': 4, 'Critical': 4, 'Senior Citizen': 3, 'Pregnant': 3, 'Disabled': 3, 'Normal': 1 };
    
    let waitingTokens = this.data.tokens.filter(t => t.deptId === deptId && t.status === 'Waiting');
    if (waitingTokens.length === 0) return null;

    waitingTokens.sort((a, b) => (priorityWeight[b.priority] || 1) - (priorityWeight[a.priority] || 1));
    const nextToken = waitingTokens[0];

    // Update old in-consultation token for this doc to completed
    if (docId) {
      this.data.tokens.forEach(t => {
        if (t.docId === docId && t.status === 'In Consultation') {
          t.status = 'Completed';
        }
      });
    }

    nextToken.status = 'In Consultation';
    if (docId) nextToken.docId = docId;

    this.addAuditLog('Token Called', `Next Token ${nextToken.tokenNum} (${nextToken.patientName}) called`);
    this.addNotification('Token Called', `Now serving Token ${nextToken.tokenNum} (${nextToken.patientName})`, 'token');
    this.save();
    return nextToken;
  }

  // --- Doctor Consultation Actions ---
  completeConsultation({ tokenId, patientId, docId, chiefComplaint, symptoms, diagnosis, vitals, treatment, prescription, labTests, doctorNotes, followUpDate }) {
    const token = this.data.tokens.find(t => t.id === tokenId);
    if (token) {
      token.status = 'Completed';
    }

    const patient = this.data.patients.find(p => p.id === patientId);
    const doc = this.data.doctors.find(d => d.id === docId);

    const now = new Date();
    const dateStr = `${now.toISOString().split('T')[0]} ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;

    const newConsultation = {
      id: `CONS-${Date.now()}`,
      tokenId: token ? token.id : '',
      tokenNum: token ? token.tokenNum : 'N/A',
      patientId,
      patientName: patient ? patient.name : 'Unknown Patient',
      docId,
      docName: doc ? doc.name : 'Dr. Attending',
      deptName: doc ? doc.deptName : 'General Medicine',
      visitDate: dateStr,
      chiefComplaint,
      symptoms: Array.isArray(symptoms) ? symptoms : [symptoms],
      diagnosis,
      vitals,
      treatment,
      prescription: prescription || [],
      labTests: labTests || [],
      doctorNotes,
      followUpDate
    };

    if (!this.data.consultations) this.data.consultations = [];
    this.data.consultations.unshift(newConsultation);

    if (doc) doc.todayPatients = (doc.todayPatients || 0) + 1;

    this.addAuditLog('Consultation Completed', `Patient ${patient ? patient.name : patientId} by ${doc ? doc.name : 'Doctor'}`);
    this.addNotification('Consultation Completed', `Consultation for ${patient ? patient.name : patientId} completed. Prescription generated.`, 'appointment');
    this.save();
    return newConsultation;
  }

  // --- Emergency Actions ---
  registerEmergency(emgData) {
    const newId = `E00${this.data.emergencies.length + 1}`;
    const emgNum = `EMG-${900 + this.data.emergencies.length + 1}`;
    
    const newEmg = {
      id: newId,
      emergencyNum: emgNum,
      patientId: emgData.patientId || `P-${Date.now()}`,
      patientName: emgData.patientName,
      age: emgData.age,
      gender: emgData.gender,
      arrivalTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      arrivalMethod: emgData.arrivalMethod || 'Ambulance',
      priority: emgData.priority || 'CRITICAL',
      vitals: emgData.vitals || { hr: 120, bp: '140/90', o2: 92, temp: 38.0, rr: 24, gcs: '15' },
      symptoms: emgData.symptoms,
      assignedDoc: emgData.assignedDoc || 'Dr. Victor Hugo',
      assignedDept: emgData.assignedDept || 'Emergency Care',
      bedId: emgData.bedId || '',
      stage: 'Triage Assessment',
      status: 'Active'
    };

    this.data.emergencies.unshift(newEmg);

    // Auto generate emergency token
    this.generateToken({
      patientId: newEmg.patientId,
      deptId: 'dept6',
      visitType: 'Emergency',
      priority: 'Emergency'
    });

    this.addAuditLog('Emergency Registered', `${emgNum} - ${newEmg.patientName} (${newEmg.priority})`);
    this.addNotification('CRITICAL EMERGENCY ALERT', `Emergency case ${emgNum} (${newEmg.patientName}) registered! Priority: ${newEmg.priority}`, 'emergency');
    this.save();
    return newEmg;
  }

  updateEmergencyStage(id, newStage) {
    const emg = this.data.emergencies.find(e => e.id === id);
    if (emg) {
      emg.stage = newStage;
      if (newStage === 'Discharge') {
        emg.status = 'Completed';
        if (emg.bedId) {
          this.updateBedStatus(emg.bedId, 'Available');
        }
      }
      this.addAuditLog('Emergency Stage Updated', `${emg.emergencyNum} moved to ${newStage}`);
      this.save();
    }
  }

  // --- Bed Actions ---
  updateBedStatus(bedId, newStatus, patientId = '', patientName = '') {
    const bed = this.data.beds.find(b => b.id === bedId);
    if (bed) {
      bed.status = newStatus;
      bed.patientId = patientId;
      bed.patientName = patientName;
      bed.assignedDate = newStatus === 'Occupied' ? new Date().toLocaleString() : '';

      this.addAuditLog('Bed Status Changed', `Bed ${bed.code} marked as ${newStatus} (${patientName || 'Vacant'})`);
      this.addNotification('Bed Update', `Bed ${bed.code} is now ${newStatus}.`, 'bed');
      this.save();
    }
  }

  // --- Appointment Actions ---
  addAppointment(aptData) {
    const newApt = {
      id: `APT-${500 + this.data.appointments.length + 1}`,
      ...aptData,
      status: 'Scheduled'
    };
    this.data.appointments.unshift(newApt);
    this.addAuditLog('Appointment Booked', `${newApt.id} for ${newApt.patientName} on ${newApt.date}`);
    this.addNotification('Appointment Booked', `Appointment confirmed for ${newApt.patientName} on ${newApt.date} at ${newApt.time}.`, 'appointment');
    this.save();
    return newApt;
  }

  updateAppointmentStatus(aptId, newStatus) {
    const apt = this.data.appointments.find(a => a.id === aptId);
    if (apt) {
      apt.status = newStatus;
      this.addAuditLog('Appointment Status Changed', `${apt.id} changed to ${newStatus}`);
      this.save();
    }
  }

  // --- Helper Audit Log & Notification Generators ---
  addAuditLog(action, record) {
    const currentUser = this.data.currentUser;
    const userName = currentUser ? `${currentUser.name} (${currentUser.role})` : 'System Engine';
    const timeStr = new Date().toLocaleString();

    const log = {
      id: `LOG-${Date.now()}`,
      timestamp: timeStr,
      user: userName,
      action,
      record
    };

    if (!this.data.auditLogs) this.data.auditLogs = [];
    this.data.auditLogs.unshift(log);
  }

  addNotification(title, message, type = 'info') {
    const notif = {
      id: `NOTIF-${Date.now()}`,
      title,
      message,
      timestamp: 'Just now',
      type,
      unread: true
    };
    if (!this.data.notifications) this.data.notifications = [];
    this.data.notifications.unshift(notif);
  }

  markNotificationsRead() {
    if (this.data.notifications) {
      this.data.notifications.forEach(n => n.unread = false);
      this.save();
    }
  }

  // --- Live Queue Simulation Tick ---
  startLiveSimulation() {
    // Periodically update estimated wait times and push simulated live queue updates
    if (this.simInterval) clearInterval(this.simInterval);

    this.simInterval = setInterval(() => {
      let updated = false;
      
      // Update waiting tokens estWaitMin countdown
      this.data.tokens.forEach(t => {
        if (t.status === 'Waiting' && t.estWaitMin > 1) {
          t.estWaitMin = Math.max(1, t.estWaitMin - 1);
          updated = true;
        }
      });

      if (updated) {
        this.save();
      }
    }, 45000); // Check every 45s
  }
}

// Global Singleton Instance
window.medflowState = new MedFlowState();
