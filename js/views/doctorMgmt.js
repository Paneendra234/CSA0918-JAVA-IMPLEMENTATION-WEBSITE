/**
 * MedFlow Doctor & Department Management Views
 */

window.MedFlowDoctorMgmtView = {
  render(state) {
    const doctors = state.doctors || [];

    return `
      <div class="space-y-6">
        
        <!-- Header Banner -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-emerald-800 to-teal-950 text-white shadow-xl">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-200 text-xs font-bold mb-2">
              <i class="fa-solid fa-user-doctor"></i> Medical Roster Management
            </div>
            <h1 class="text-2xl sm:text-3xl font-black font-heading">Consultant Doctors Directory</h1>
            <p class="text-xs sm:text-sm text-emerald-100 mt-1">Manage physician availability, shift schedules, room assignments, and department capacity.</p>
          </div>

          <div class="flex items-center gap-3">
            <button onclick="MedFlowDoctorMgmtView.openAddDoctorModal()" class="px-4 py-2.5 rounded-xl bg-white text-emerald-950 font-extrabold text-xs hover:bg-emerald-50 shadow-lg transition-all flex items-center gap-2">
              <i class="fa-solid fa-plus-circle text-emerald-600"></i> Add New Doctor
            </button>
          </div>
        </div>

        <!-- Doctors Grid -->
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          ${doctors.map(d => `
            <div class="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4 flex flex-col justify-between">
              <div class="space-y-3">
                <div class="flex items-start justify-between gap-3">
                  <div class="flex items-center gap-3">
                    <div class="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-300 flex items-center justify-center font-bold text-xl">
                      <i class="fa-solid fa-user-doctor"></i>
                    </div>
                    <div>
                      <h3 class="font-extrabold text-slate-900 dark:text-white text-sm">${this.escape(d.name)}</h3>
                      <span class="text-xs text-slate-400 block">${d.spec}</span>
                    </div>
                  </div>

                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${d.status === 'Available' ? 'badge-active' : 'badge-waiting'}">${d.status}</span>
                </div>

                <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-700/40 text-xs space-y-1">
                  <div>Department: <strong class="text-slate-700 dark:text-slate-200">${d.deptName}</strong></div>
                  <div>Room: <strong>${d.room}</strong></div>
                  <div>Shift: <strong>${d.shift}</strong></div>
                  <div>Contact: <strong>${d.phone}</strong></div>
                </div>
              </div>

              <div class="pt-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between text-xs">
                <span class="text-slate-400">Patients today: <strong>${d.todayPatients || 0}</strong></span>
                <button onclick="MedFlowDoctorMgmtView.toggleAvailability('${d.id}')" class="px-3 py-1 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold rounded-xl text-[11px] hover:bg-slate-300">
                  Toggle Status
                </button>
              </div>

            </div>
          `).join('')}
        </div>

      </div>
    `;
  },

  openAddDoctorModal() {
    const depts = medflowState.data.departments || [];

    MedFlowModal.open({
      title: `<i class="fa-solid fa-user-plus text-emerald-500"></i> Add Consultant Doctor`,
      body: `
        <form id="add-doc-form" onsubmit="MedFlowDoctorMgmtView.handleSaveDoctor(event)" class="space-y-4 text-xs">
          <div class="grid sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Doctor Full Name</label>
              <input type="text" id="add-doc-name" required value="Dr. Helen Carter" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold" />
            </div>
            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Specialization</label>
              <input type="text" id="add-doc-spec" required value="Senior Cardiologist" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold" />
            </div>
          </div>

          <div class="grid sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Department</label>
              <select id="add-doc-dept" required class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold">
                ${depts.map(d => `<option value="${d.id}">${d.name}</option>`).join('')}
              </select>
            </div>

            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Room Assignment</label>
              <input type="text" id="add-doc-room" required value="Room 208" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold" />
            </div>
          </div>

          <div class="grid sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Shift Timing</label>
              <input type="text" id="add-doc-shift" value="08:00 AM - 04:00 PM" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold" />
            </div>

            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Phone Number</label>
              <input type="text" id="add-doc-phone" value="+1 555-0199" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold" />
            </div>
          </div>

          <div class="pt-4 flex justify-end gap-3 border-t border-slate-200 dark:border-slate-700">
            <button type="button" onclick="MedFlowModal.close()" class="px-4 py-2 text-xs font-semibold text-slate-500">Cancel</button>
            <button type="submit" class="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-emerald-600/30">
              Save Doctor
            </button>
          </div>
        </form>
      `
    });
  },

  handleSaveDoctor(e) {
    e.preventDefault();
    const name = document.getElementById('add-doc-name').value;
    const spec = document.getElementById('add-doc-spec').value;
    const deptId = document.getElementById('add-doc-dept').value;
    const room = document.getElementById('add-doc-room').value;
    const shift = document.getElementById('add-doc-shift').value;
    const phone = document.getElementById('add-doc-phone').value;

    const dept = (medflowState.data.departments || []).find(d => d.id === deptId);

    const newDoc = {
      id: `doc-${Date.now()}`,
      name,
      spec,
      deptId,
      deptName: dept ? dept.name : 'General',
      room,
      shift,
      phone,
      email: `${name.toLowerCase().replace(/[^a-z]/g, '')}@medflow.com`,
      status: 'Available',
      todayPatients: 0
    };

    if (!medflowState.data.doctors) medflowState.data.doctors = [];
    medflowState.data.doctors.push(newDoc);
    medflowState.save();

    MedFlowModal.close();
    MedFlowToast.show({ title: 'Doctor Added', message: `${name} added to roster.`, type: 'success' });
    MedFlowApp.renderCurrentView();
  },

  toggleAvailability(docId) {
    const doc = (medflowState.data.doctors || []).find(d => d.id === docId);
    if (doc) {
      doc.status = doc.status === 'Available' ? 'In Consultation' : 'Available';
      medflowState.save();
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

window.MedFlowDepartmentMgmtView = {
  render(state) {
    const depts = state.departments || [];
    const doctors = state.doctors || [];

    return `
      <div class="space-y-6">
        
        <!-- Header Banner -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-med-800 to-slate-900 text-white shadow-xl">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-sky-200 text-xs font-bold mb-2">
              <i class="fa-solid fa-building-user"></i> Hospital Architecture
            </div>
            <h1 class="text-2xl sm:text-3xl font-black font-heading">Department Directory</h1>
            <p class="text-xs sm:text-sm text-slate-200 mt-1">Configure department room allocations, active queues, and staff counts.</p>
          </div>
        </div>

        <!-- Departments Grid -->
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          ${depts.map(d => {
            const deptDocs = doctors.filter(doc => doc.deptId === d.id);
            return `
              <div class="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
                <div class="flex items-center justify-between">
                  <div class="w-12 h-12 rounded-2xl bg-sky-50 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center text-xl font-bold">
                    <i class="fa-solid ${d.icon || 'fa-hospital'}"></i>
                  </div>
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                    Room ${d.room}
                  </span>
                </div>

                <div>
                  <h3 class="font-extrabold text-slate-900 dark:text-white text-base">${d.name}</h3>
                  <span class="text-xs text-slate-400">Prefix Code: <strong>${d.code}</strong></span>
                </div>

                <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-700/40 text-xs space-y-1">
                  <div class="flex justify-between"><span>Assigned Doctors:</span> <strong>${deptDocs.length}</strong></div>
                  <div class="flex justify-between"><span>Active Waiting Queue:</span> <strong class="text-amber-500">${d.queueCount || 0}</strong></div>
                  <div class="flex justify-between"><span>Avg Consultation Time:</span> <strong>${d.avgWaitMin} min</strong></div>
                </div>

                <button onclick="MedFlowTokenView.selectDept('${d.id}'); MedFlowApp.navigate('tokens')" class="w-full py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl text-xs shadow transition-colors">
                  Manage Queue
                </button>
              </div>
            `;
          }).join('')}
        </div>

      </div>
    `;
  }
};
