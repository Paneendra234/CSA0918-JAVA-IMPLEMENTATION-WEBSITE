/**
 * MedFlow Receptionist Dashboard View
 */

window.MedFlowReceptionistDashView = {
  render(state) {
    const patients = state.patients || [];
    const depts = state.departments || [];
    const doctors = state.doctors || [];

    return `
      <div class="space-y-6">
        
        <!-- Reception Banner -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-sky-700 to-med-900 text-white shadow-xl">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-sky-200 text-xs font-bold mb-2">
              <i class="fa-solid fa-headset"></i> Reception Front Desk
            </div>
            <h1 class="text-2xl sm:text-3xl font-black font-heading">Patient Check-In & Token Issuance</h1>
            <p class="text-xs sm:text-sm text-slate-200 mt-1">Register new patients, issue digital queue tokens, and manage incoming appointment arrivals.</p>
          </div>

          <div class="flex items-center gap-3">
            <button onclick="MedFlowPatientMgmtView.openAddPatientModal()" class="px-4 py-2.5 rounded-xl bg-white text-sky-900 font-extrabold text-xs hover:bg-sky-50 shadow-lg transition-all flex items-center gap-2">
              <i class="fa-solid fa-user-plus text-sky-600"></i> New Patient Registration
            </button>
          </div>
        </div>

        <!-- Main Workspace Grid -->
        <div class="grid lg:grid-cols-12 gap-6">
          
          <!-- Left Column: Quick Token Generation Form -->
          <div class="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <div class="border-b border-slate-200 dark:border-slate-700 pb-3">
              <h3 class="text-lg font-bold font-heading text-slate-900 dark:text-white flex items-center gap-2">
                <i class="fa-solid fa-ticket text-sky-500"></i> Instant Token Generator
              </h3>
              <p class="text-xs text-slate-400">Issue queue token for waiting patient</p>
            </div>

            <form onsubmit="MedFlowReceptionistDashView.handleQuickToken(event)" class="space-y-4">
              <!-- Select Patient -->
              <div>
                <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Select Patient</label>
                <select id="rec-token-patient-select" required class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100">
                  <option value="">-- Choose Registered Patient --</option>
                  ${patients.map(p => `<option value="${p.id}">${p.name} (${p.id}) - ${p.phone}</option>`).join('')}
                </select>
              </div>

              <!-- Select Department -->
              <div>
                <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Department</label>
                <select id="rec-token-dept-select" required onchange="MedFlowReceptionistDashView.filterDoctors(this.value)" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100">
                  <option value="">-- Select Department --</option>
                  ${depts.map(d => `<option value="${d.id}">${d.name} (${d.room})</option>`).join('')}
                </select>
              </div>

              <!-- Select Doctor -->
              <div>
                <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Assigned Doctor (Optional)</label>
                <select id="rec-token-doc-select" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100">
                  <option value="">-- Any Available Physician --</option>
                  ${doctors.map(doc => `<option value="${doc.id}">${doc.name} - ${doc.deptName}</option>`).join('')}
                </select>
              </div>

              <!-- Visit Type & Priority -->
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Visit Type</label>
                  <select id="rec-token-type-select" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100">
                    <option value="New Consultation">New Consultation</option>
                    <option value="Follow-up">Follow-up</option>
                    <option value="Diagnostic">Diagnostic</option>
                    <option value="Pharmacy">Pharmacy</option>
                  </select>
                </div>

                <div>
                  <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Priority Class</label>
                  <select id="rec-token-priority-select" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100">
                    <option value="Normal">Normal</option>
                    <option value="Senior Citizen">Senior Citizen</option>
                    <option value="Pregnant">Pregnant</option>
                    <option value="Disabled">Disabled</option>
                    <option value="Emergency">Emergency Priority</option>
                  </select>
                </div>
              </div>

              <button type="submit" class="w-full py-3 bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-sky-600/30 transition-all flex items-center justify-center gap-2">
                <i class="fa-solid fa-ticket"></i> Issue Token Ticket
              </button>
            </form>
          </div>

          <!-- Right Column: Today's Appointments & Quick Check-in -->
          <div class="lg:col-span-7 p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <div class="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-3">
              <div>
                <h3 class="text-lg font-bold font-heading text-slate-900 dark:text-white flex items-center gap-2">
                  <i class="fa-solid fa-calendar-check text-purple-500"></i> Scheduled Appointments Check-In
                </h3>
                <p class="text-xs text-slate-400">Generate token on arrival for scheduled appointments</p>
              </div>
              <button onclick="MedFlowAppointmentView.openBookModal()" class="text-xs font-bold text-sky-600 hover:underline">
                + Book Appointment
              </button>
            </div>

            <div class="space-y-3 max-h-96 overflow-y-auto pr-1">
              ${(state.appointments || []).map(apt => `
                <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div class="space-y-1">
                    <div class="flex items-center gap-2">
                      <span class="font-extrabold text-slate-900 dark:text-white text-sm">${apt.patientName}</span>
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${apt.status === 'Confirmed' ? 'badge-active' : 'badge-waiting'}">${apt.status}</span>
                    </div>
                    <div class="text-slate-500 dark:text-slate-400">
                      <i class="fa-solid fa-user-doctor text-sky-500 mr-1"></i> ${apt.docName} (${apt.deptName})
                    </div>
                    <div class="text-slate-400 text-[11px]">
                      <i class="fa-solid fa-clock mr-1"></i> ${apt.time} (${apt.type})
                    </div>
                  </div>

                  <div class="flex items-center gap-2">
                    ${apt.status !== 'Completed' && apt.status !== 'In Consultation' ? `
                      <button onclick="MedFlowReceptionistDashView.checkInAppointment('${apt.patientId}', '${apt.deptId}', '${apt.docId}')" class="px-3 py-1.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl shadow-md text-xs">
                        <i class="fa-solid fa-ticket mr-1"></i> Check In & Token
                      </button>
                    ` : `
                      <span class="text-xs text-emerald-600 font-bold"><i class="fa-solid fa-circle-check"></i> Checked In</span>
                    `}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

        </div>

        <!-- Active Department Live Queue Snapshot -->
        <div class="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <h3 class="text-lg font-bold font-heading text-slate-900 dark:text-white flex items-center gap-2">
            <i class="fa-solid fa-building-user text-sky-500"></i> Department Queue Status Tracker
          </h3>

          <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            ${depts.map(d => `
              <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-700 space-y-2">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-bold text-slate-800 dark:text-slate-200">${d.name}</span>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300">${d.room}</span>
                </div>
                <div class="flex items-baseline justify-between pt-1">
                  <span class="text-2xl font-black font-heading text-sky-600 dark:text-sky-400">${d.queueCount || 0}</span>
                  <span class="text-[11px] text-slate-400">Waiting in queue</span>
                </div>
                <div class="text-[10px] text-slate-500 flex items-center justify-between border-t border-slate-200 dark:border-slate-700/60 pt-2">
                  <span>Avg wait: <strong>${d.avgWaitMin} min</strong></span>
                  <button onclick="MedFlowApp.navigate('tokens')" class="text-sky-600 font-bold hover:underline">View Queue</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

      </div>
    `;
  },

  handleQuickToken(e) {
    e.preventDefault();
    const patientId = document.getElementById('rec-token-patient-select').value;
    const deptId = document.getElementById('rec-token-dept-select').value;
    const docId = document.getElementById('rec-token-doc-select').value;
    const visitType = document.getElementById('rec-token-type-select').value;
    const priority = document.getElementById('rec-token-priority-select').value;

    if (!patientId || !deptId) {
      MedFlowToast.show({ title: 'Validation Error', message: 'Please select patient and department.', type: 'warning' });
      return;
    }

    const token = medflowState.generateToken({ patientId, deptId, docId, visitType, priority });
    if (token) {
      MedFlowTokenView.openTokenCardModal(token);
    }
  },

  filterDoctors(deptId) {
    const docSelect = document.getElementById('rec-token-doc-select');
    if (!docSelect) return;

    const doctors = medflowState.data.doctors || [];
    const filtered = deptId ? doctors.filter(d => d.deptId === deptId) : doctors;

    docSelect.innerHTML = `<option value="">-- Any Available Physician --</option>` +
      filtered.map(d => `<option value="${d.id}">${d.name} (${d.room})</option>`).join('');
  },

  checkInAppointment(patientId, deptId, docId) {
    const token = medflowState.generateToken({
      patientId,
      deptId,
      docId,
      visitType: 'Appointment Check-in',
      priority: 'Normal'
    });
    if (token) {
      MedFlowToast.show({ title: 'Check-In Complete', message: `Token ${token.tokenNum} generated for patient.`, type: 'success' });
      MedFlowTokenView.openTokenCardModal(token);
    }
  }
};
