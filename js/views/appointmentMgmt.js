/**
 * MedFlow Appointment Management View
 */

window.MedFlowAppointmentView = {
  render(state) {
    const appointments = state.appointments || [];

    return `
      <div class="space-y-6">
        
        <!-- Header Banner -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-purple-900 via-med-900 to-slate-900 text-white shadow-xl">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-purple-200 text-xs font-bold mb-2">
              <i class="fa-solid fa-calendar-check"></i> Outpatient Consultations
            </div>
            <h1 class="text-2xl sm:text-3xl font-black font-heading">Appointment Scheduler</h1>
            <p class="text-xs sm:text-sm text-purple-100 mt-1">Schedule, confirm, reschedule, or check-in outpatient appointments.</p>
          </div>

          <div class="flex items-center gap-3">
            <button onclick="MedFlowAppointmentView.openBookModal()" class="px-4 py-2.5 rounded-xl bg-white text-purple-950 font-extrabold text-xs hover:bg-purple-50 shadow-lg transition-all flex items-center gap-2">
              <i class="fa-solid fa-calendar-plus text-purple-600"></i> Book Appointment
            </button>
          </div>
        </div>

        <!-- Appointments List Card -->
        <div class="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Scheduled: ${appointments.length}</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 dark:bg-slate-700/60 text-slate-500 uppercase font-bold text-[11px] tracking-wider border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th class="p-3">Appointment ID</th>
                  <th class="p-3">Patient Name</th>
                  <th class="p-3">Doctor & Dept</th>
                  <th class="p-3">Date & Time</th>
                  <th class="p-3">Type</th>
                  <th class="p-3">Status</th>
                  <th class="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-700/50">
                ${appointments.map(a => `
                  <tr class="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors">
                    <td class="p-3 font-bold text-sky-600 dark:text-sky-400">${a.id}</td>
                    <td class="p-3 font-bold text-slate-800 dark:text-slate-200">${this.escape(a.patientName)}</td>
                    <td class="p-3 text-slate-600 dark:text-slate-300">${a.docName} (${a.deptName})</td>
                    <td class="p-3 font-medium text-slate-700 dark:text-slate-300"><i class="fa-solid fa-clock text-sky-500 mr-1"></i> ${a.date} at ${a.time}</td>
                    <td class="p-3 text-slate-500">${a.type}</td>
                    <td class="p-3">
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${a.status === 'Confirmed' ? 'badge-active' : a.status === 'Completed' ? 'badge-completed' : 'badge-waiting'}">${a.status}</span>
                    </td>
                    <td class="p-3 text-right space-x-1">
                      ${a.status !== 'Completed' ? `
                        <button onclick="MedFlowAppointmentView.changeStatus('${a.id}', 'Confirmed')" class="px-2.5 py-1 bg-emerald-600 text-white font-bold rounded-lg text-xs hover:bg-emerald-700">
                          Confirm
                        </button>
                        <button onclick="MedFlowAppointmentView.changeStatus('${a.id}', 'Cancelled')" class="px-2 py-1 text-slate-400 hover:text-red-500 font-semibold text-xs">
                          Cancel
                        </button>
                      ` : '<span class="text-xs text-slate-400">Completed</span>'}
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

  openBookModal() {
    const patients = medflowState.data.patients || [];
    const depts = medflowState.data.departments || [];
    const doctors = medflowState.data.doctors || [];

    MedFlowModal.open({
      title: `<i class="fa-solid fa-calendar-plus text-purple-500"></i> Book Outpatient Appointment`,
      body: `
        <form id="book-apt-form" onsubmit="MedFlowAppointmentView.handleBookSubmit(event)" class="space-y-4 text-xs">
          <div>
            <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Select Patient</label>
            <select id="apt-patient" required class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold">
              <option value="">-- Choose Patient --</option>
              ${patients.map(p => `<option value="${p.id}">${p.name} (${p.id})</option>`).join('')}
            </select>
          </div>

          <div class="grid sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Department</label>
              <select id="apt-dept" required class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold">
                ${depts.map(d => `<option value="${d.id}">${d.name}</option>`).join('')}
              </select>
            </div>

            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Doctor</label>
              <select id="apt-doc" required class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold">
                ${doctors.map(d => `<option value="${d.id}">${d.name} (${d.deptName})</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="grid sm:grid-cols-3 gap-3">
            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Date</label>
              <input type="date" id="apt-date" required value="2025-04-15" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold" />
            </div>

            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Time Slot</label>
              <select id="apt-time" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold">
                <option value="09:00 AM">09:00 AM</option>
                <option value="10:30 AM">10:30 AM</option>
                <option value="11:45 AM">11:45 AM</option>
                <option value="02:15 PM">02:15 PM</option>
                <option value="04:00 PM">04:00 PM</option>
              </select>
            </div>

            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Consultation Type</label>
              <select id="apt-type" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold">
                <option value="New Consultation">New Consultation</option>
                <option value="Follow-up">Follow-up</option>
                <option value="Diagnostic">Diagnostic</option>
              </select>
            </div>
          </div>

          <div class="pt-4 flex justify-end gap-3 border-t border-slate-200 dark:border-slate-700">
            <button type="button" onclick="MedFlowModal.close()" class="px-4 py-2 text-xs font-semibold text-slate-500">Cancel</button>
            <button type="submit" class="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-purple-600/30">
              Confirm Appointment Booking
            </button>
          </div>
        </form>
      `
    });
  },

  handleBookSubmit(e) {
    e.preventDefault();
    const patientId = document.getElementById('apt-patient').value;
    const deptId = document.getElementById('apt-dept').value;
    const docId = document.getElementById('apt-doc').value;
    const date = document.getElementById('apt-date').value;
    const time = document.getElementById('apt-time').value;
    const type = document.getElementById('apt-type').value;

    const patient = (medflowState.data.patients || []).find(p => p.id === patientId);
    const doc = (medflowState.data.doctors || []).find(d => d.id === docId);
    const dept = (medflowState.data.departments || []).find(d => d.id === deptId);

    medflowState.addAppointment({
      patientId,
      patientName: patient ? patient.name : 'Patient',
      docId,
      docName: doc ? doc.name : 'Doctor',
      deptId,
      deptName: dept ? dept.name : 'Department',
      date,
      time,
      type
    });

    MedFlowModal.close();
    MedFlowApp.renderCurrentView();
  },

  changeStatus(aptId, status) {
    medflowState.updateAppointmentStatus(aptId, status);
    MedFlowApp.renderCurrentView();
  },

  escape(str) {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, function(m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
    });
  }
};
