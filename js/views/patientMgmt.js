/**
 * MedFlow Patient Management & Profile Module
 */

window.MedFlowPatientMgmtView = {
  searchQuery: '',
  genderFilter: 'ALL',
  bloodFilter: 'ALL',

  render(state) {
    let patients = state.patients || [];

    // Filter logic
    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      patients = patients.filter(p => p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.phone.includes(q) || p.email.toLowerCase().includes(q));
    }
    if (this.genderFilter !== 'ALL') {
      patients = patients.filter(p => p.gender === this.genderFilter);
    }
    if (this.bloodFilter !== 'ALL') {
      patients = patients.filter(p => p.bloodGroup === this.bloodFilter);
    }

    return `
      <div class="space-y-6">
        
        <!-- Header Banner -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-sky-800 to-med-900 text-white shadow-xl">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-sky-200 text-xs font-bold mb-2">
              <i class="fa-solid fa-hospital-user"></i> Patient Directory
            </div>
            <h1 class="text-2xl sm:text-3xl font-black font-heading">Patient Directory & Medical Profiles</h1>
            <p class="text-xs sm:text-sm text-slate-200 mt-1">Manage registration records, medical histories, emergency contacts, and token histories.</p>
          </div>

          <div class="flex items-center gap-3">
            <button onclick="MedFlowPatientMgmtView.openAddPatientModal()" class="px-4 py-2.5 rounded-xl bg-white text-sky-900 font-extrabold text-xs hover:bg-sky-50 shadow-lg transition-all flex items-center gap-2">
              <i class="fa-solid fa-user-plus text-sky-600"></i> Add New Patient
            </button>
          </div>
        </div>

        <!-- Filter & Search Panel -->
        <div class="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          
          <!-- Search Input -->
          <div class="relative flex-1 w-full">
            <i class="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
            <input type="text" value="${this.searchQuery}" oninput="MedFlowPatientMgmtView.onSearch(this.value)" placeholder="Search by Patient ID, Name, Phone, Email..." class="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-700/60 border border-slate-300 dark:border-slate-600 rounded-xl text-xs text-slate-800 dark:text-slate-100 outline-none focus:border-sky-500" />
          </div>

          <!-- Dropdown Filters -->
          <div class="flex items-center gap-3 w-full md:w-auto">
            <select onchange="MedFlowPatientMgmtView.onGenderFilter(this.value)" class="p-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100">
              <option value="ALL" ${this.genderFilter === 'ALL' ? 'selected' : ''}>All Genders</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>

            <select onchange="MedFlowPatientMgmtView.onBloodFilter(this.value)" class="p-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100">
              <option value="ALL" ${this.bloodFilter === 'ALL' ? 'selected' : ''}>All Blood Groups</option>
              <option value="A+">A+</option><option value="A-">A-</option>
              <option value="B+">B+</option><option value="B-">B-</option>
              <option value="O+">O+</option><option value="O-">O-</option>
              <option value="AB+">AB+</option><option value="AB-">AB-</option>
            </select>
          </div>

        </div>

        <!-- Patients Table -->
        <div class="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Showing <strong>${patients.length}</strong> patient records
            </span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 dark:bg-slate-700/60 text-slate-500 uppercase font-bold text-[11px] tracking-wider border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th class="p-3">Patient ID</th>
                  <th class="p-3">Name</th>
                  <th class="p-3">Age / Gender</th>
                  <th class="p-3">Blood Group</th>
                  <th class="p-3">Contact</th>
                  <th class="p-3">Registration Date</th>
                  <th class="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-700/50">
                ${patients.length === 0 ? `
                  <tr><td colspan="7" class="p-8 text-center text-slate-400">No patient records found matching criteria.</td></tr>
                ` : patients.map(p => `
                  <tr class="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors">
                    <td class="p-3 font-black text-sky-600 dark:text-sky-400">${p.id}</td>
                    <td class="p-3 font-bold text-slate-800 dark:text-slate-200">${this.escape(p.name)}</td>
                    <td class="p-3 text-slate-600 dark:text-slate-300">${p.age} yrs / ${p.gender}</td>
                    <td class="p-3 font-bold text-red-500">${p.bloodGroup}</td>
                    <td class="p-3 text-slate-600 dark:text-slate-300">${p.phone}</td>
                    <td class="p-3 text-slate-400 font-mono text-[11px]">${p.regDate}</td>
                    <td class="p-3 text-right space-x-1.5">
                      <button onclick="MedFlowPatientMgmtView.openProfileModal('${p.id}')" class="p-1.5 rounded-lg bg-sky-50 dark:bg-sky-950 text-sky-600 hover:bg-sky-100 text-xs font-bold" title="View Detailed Profile">
                        <i class="fa-solid fa-eye"></i> Profile
                      </button>
                      <button onclick="MedFlowTokenView.openTokenGenModal('${p.id}')" class="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-600 hover:bg-emerald-100 text-xs font-bold" title="Issue Token">
                        <i class="fa-solid fa-ticket"></i> Token
                      </button>
                      <button onclick="MedFlowPatientMgmtView.deletePatient('${p.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs" title="Delete Record">
                        <i class="fa-solid fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;
  },

  onSearch(val) {
    this.searchQuery = val;
    MedFlowApp.renderCurrentView();
  },

  onGenderFilter(val) {
    this.genderFilter = val;
    MedFlowApp.renderCurrentView();
  },

  onBloodFilter(val) {
    this.bloodFilter = val;
    MedFlowApp.renderCurrentView();
  },

  openAddPatientModal() {
    MedFlowModal.open({
      title: `<i class="fa-solid fa-user-plus text-sky-500"></i> Register New Patient`,
      body: `
        <form id="add-patient-form" onsubmit="MedFlowPatientMgmtView.savePatient(event)" class="space-y-4 text-xs">
          <div class="grid sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Full Name</label>
              <input type="text" id="add-p-name" required value="Sarah Jenkins" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold" />
            </div>
            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Age</label>
              <input type="number" id="add-p-age" required value="32" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold" />
            </div>
          </div>

          <div class="grid sm:grid-cols-3 gap-3">
            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Gender</label>
              <select id="add-p-gender" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold">
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Blood Group</label>
              <select id="add-p-blood" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold">
                <option value="O+">O+</option><option value="A+">A+</option><option value="B+">B+</option><option value="AB+">AB+</option>
                <option value="O-">O-</option><option value="A-">A-</option><option value="B-">B-</option><option value="AB-">AB-</option>
              </select>
            </div>
            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Phone Number</label>
              <input type="text" id="add-p-phone" required value="+1 555-8899" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold" />
            </div>
          </div>

          <div class="grid sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Email Address</label>
              <input type="email" id="add-p-email" value="sarah.j@example.com" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs" />
            </div>
            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Emergency Contact</label>
              <input type="text" id="add-p-emg" value="John Jenkins (+1 555-8800)" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs" />
            </div>
          </div>

          <div>
            <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Known Allergies</label>
            <input type="text" id="add-p-allergies" value="Penicillin, Sulfa" placeholder="None reported" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs" />
          </div>

          <div>
            <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Medical History & Pre-existing Conditions</label>
            <textarea id="add-p-history" rows="2" placeholder="Hypertension, Diabetes, Asthma..." class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs">Mild Asthma</textarea>
          </div>

          <div class="pt-4 flex justify-end gap-3 border-t border-slate-200 dark:border-slate-700">
            <button type="button" onclick="MedFlowModal.close()" class="px-4 py-2 text-xs font-semibold text-slate-500">Cancel</button>
            <button type="submit" class="px-6 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-sky-600/30">
              Save Patient Record
            </button>
          </div>
        </form>
      `
    });
  },

  savePatient(e) {
    e.preventDefault();
    const patientData = {
      name: document.getElementById('add-p-name').value,
      age: parseInt(document.getElementById('add-p-age').value) || 30,
      gender: document.getElementById('add-p-gender').value,
      bloodGroup: document.getElementById('add-p-blood').value,
      phone: document.getElementById('add-p-phone').value,
      email: document.getElementById('add-p-email').value,
      emergencyContact: document.getElementById('add-p-emg').value,
      allergies: document.getElementById('add-p-allergies').value || 'None',
      history: document.getElementById('add-p-history').value || 'None'
    };

    const newPatient = medflowState.addPatient(patientData);
    MedFlowModal.close();
    MedFlowToast.show({ title: 'Patient Registered', message: `Registered ${newPatient.name} (${newPatient.id})`, type: 'success' });
    MedFlowApp.renderCurrentView();
  },

  openProfileModal(patientId) {
    const patient = (medflowState.data.patients || []).find(p => p.id === patientId);
    if (!patient) return;

    const patientTokens = (medflowState.data.tokens || []).filter(t => t.patientId === patient.id || t.patientName === patient.name);
    const patientConsultations = (medflowState.data.consultations || []).filter(c => c.patientId === patient.id || c.patientName === patient.name);

    MedFlowModal.open({
      title: `<i class="fa-solid fa-address-card text-sky-500"></i> Comprehensive Patient Profile — ${patient.id}`,
      maxWidth: 'max-w-4xl',
      body: `
        <div class="space-y-6 text-xs">
          
          <!-- Top Personal & Medical Summary Card -->
          <div class="p-5 rounded-2xl bg-slate-50 dark:bg-slate-700/60 border border-slate-200 dark:border-slate-700 grid sm:grid-cols-3 gap-4">
            <div class="space-y-1">
              <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Personal Information</span>
              <h3 class="text-base font-extrabold text-slate-900 dark:text-white">${patient.name}</h3>
              <div>Age: <strong>${patient.age} yrs</strong> | Gender: <strong>${patient.gender}</strong></div>
              <div>Phone: <strong>${patient.phone}</strong></div>
              <div>Email: <strong>${patient.email}</strong></div>
            </div>

            <div class="space-y-1 border-t sm:border-t-0 sm:border-l border-slate-200 dark:border-slate-700 sm:pl-4 pt-2 sm:pt-0">
              <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Medical Highlights</span>
              <div>Blood Group: <strong class="text-red-500 font-extrabold text-sm">${patient.bloodGroup}</strong></div>
              <div>Allergies: <strong class="text-red-500">${patient.allergies}</strong></div>
              <div>Pre-existing: <strong>${patient.history}</strong></div>
            </div>

            <div class="space-y-1 border-t sm:border-t-0 sm:border-l border-slate-200 dark:border-slate-700 sm:pl-4 pt-2 sm:pt-0">
              <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Emergency Contact</span>
              <div class="font-bold text-slate-800 dark:text-slate-200">${patient.emergencyContact}</div>
              <div class="text-[11px] text-slate-400 pt-2">Registered: ${patient.regDate}</div>
            </div>
          </div>

          <!-- Token History -->
          <div class="space-y-2">
            <h4 class="font-bold uppercase tracking-wider text-slate-500 text-xs">Token History (${patientTokens.length})</h4>
            <div class="max-h-40 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700 border rounded-xl p-2 bg-white dark:bg-slate-800">
              ${patientTokens.length === 0 ? '<div class="p-2 text-slate-400">No token history found.</div>' : patientTokens.map(t => `
                <div class="p-2 flex items-center justify-between text-xs">
                  <div>
                    <span class="font-bold text-sky-600">${t.tokenNum}</span> — ${t.deptName} (${t.docName})
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="text-[10px] text-slate-400">${t.generatedAt}</span>
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${t.status === 'Completed' ? 'badge-completed' : 'badge-active'}">${t.status}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Medical Visit Consultations -->
          <div class="space-y-2">
            <h4 class="font-bold uppercase tracking-wider text-slate-500 text-xs">Medical Consultations (${patientConsultations.length})</h4>
            <div class="space-y-2">
              ${patientConsultations.length === 0 ? '<div class="p-3 text-slate-400 bg-slate-50 dark:bg-slate-700/40 rounded-xl">No previous physician consultation notes found.</div>' : patientConsultations.map(c => `
                <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-700 space-y-1">
                  <div class="flex items-center justify-between">
                    <strong class="text-slate-900 dark:text-white font-bold text-xs">${c.diagnosis}</strong>
                    <span class="text-[10px] text-slate-400">${c.visitDate}</span>
                  </div>
                  <div class="text-[11px] text-slate-600 dark:text-slate-300">Physician: <strong>${c.docName}</strong></div>
                  <div class="text-[11px] text-slate-500">Chief Complaint: ${c.chiefComplaint}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="pt-4 flex items-center justify-between border-t border-slate-200 dark:border-slate-700">
            <button onclick="window.print()" class="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl hover:bg-slate-300">
              <i class="fa-solid fa-print mr-1"></i> Print Record
            </button>
            <button onclick="MedFlowModal.close()" class="px-4 py-2 bg-sky-600 text-white font-bold text-xs rounded-xl hover:bg-sky-700">
              Close Profile
            </button>
          </div>

        </div>
      `
    });
  },

  deletePatient(patientId) {
    if (confirm(`Are you sure you want to delete patient record ${patientId}?`)) {
      medflowState.deletePatient(patientId);
      MedFlowToast.show({ title: 'Patient Deleted', message: `Record ${patientId} removed.`, type: 'info' });
      MedFlowApp.renderCurrentView();
    }
  },

  escape(str) {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, function(m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
    });
  }
};
