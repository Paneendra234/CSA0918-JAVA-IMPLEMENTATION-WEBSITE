/**
 * MedFlow Patient Portal Dashboard View
 */

window.MedFlowPatientDashView = {
  render(state) {
    const user = state.currentUser || {};
    const patientId = user.patientId || 'P1001';
    const patient = (state.patients || []).find(p => p.id === patientId) || state.patients[0];

    // Patient's tokens
    const tokens = (state.tokens || []).filter(t => t.patientId === patient.id || t.patientName === patient.name);
    const activeToken = tokens.find(t => t.status === 'Waiting' || t.status === 'In Consultation' || t.status === 'Called');

    // Calculate queue position & now serving for active token department
    let nowServing = 'G024';
    let queuePosition = 1;
    let estWait = 15;

    if (activeToken) {
      const deptTokens = (state.tokens || []).filter(t => t.deptId === activeToken.deptId);
      const inConsult = deptTokens.find(t => t.status === 'In Consultation' || t.status === 'Called');
      if (inConsult) nowServing = inConsult.tokenNum;

      const waitingDept = deptTokens.filter(t => t.status === 'Waiting');
      const idx = waitingDept.findIndex(t => t.id === activeToken.id);
      queuePosition = idx !== -1 ? idx + 1 : 1;
      estWait = activeToken.estWaitMin || (queuePosition * 15);
    }

    // Patient's appointments & consultations
    const myAppointments = (state.appointments || []).filter(a => a.patientId === patient.id || a.patientName === patient.name);
    const myConsultations = (state.consultations || []).filter(c => c.patientId === patient.id || c.patientName === patient.name);

    return `
      <div class="space-y-6">
        
        <!-- Patient Header Banner -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-sky-800 to-med-950 text-white shadow-xl">
          <div class="flex items-center gap-4">
            <img src="${user.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150'}" class="w-14 h-14 rounded-2xl object-cover border-2 border-sky-400 shadow-md" />
            <div>
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-sky-200 text-xs font-bold mb-1">
                <i class="fa-solid fa-hospital-user"></i> Patient Portal
              </div>
              <h1 class="text-2xl font-black font-heading">Welcome, ${patient.name}</h1>
              <p class="text-xs text-sky-200">Patient ID: <strong>${patient.id}</strong> | Blood Group: <strong class="text-red-400">${patient.bloodGroup}</strong></p>
            </div>
          </div>

          <div class="flex items-center gap-2.5">
            <button onclick="MedFlowTokenView.openTokenGenModal('${patient.id}')" class="px-4 py-2.5 rounded-xl bg-white text-sky-900 font-extrabold text-xs hover:bg-sky-50 shadow-lg transition-all flex items-center gap-2">
              <i class="fa-solid fa-ticket text-sky-600"></i> Generate New Token
            </button>
          </div>
        </div>

        <!-- Spotlight Digital Token Voucher Display Card -->
        <div class="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-bold font-heading text-slate-900 dark:text-white flex items-center gap-2">
              <i class="fa-solid fa-ticket text-sky-500"></i> Live Digital Queue Token
            </h3>
            <span class="text-xs text-emerald-600 font-bold flex items-center gap-1.5">
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span> Live Queue Sync
            </span>
          </div>

          ${activeToken ? `
            <div class="digital-token-ticket p-6 rounded-3xl space-y-4 max-w-2xl mx-auto text-center shadow-xl">
              <div class="flex items-center justify-between text-xs font-bold text-sky-600 dark:text-sky-400 border-b border-sky-200 dark:border-sky-800 pb-3">
                <span><i class="fa-solid fa-hospital mr-1"></i> MedFlow ${activeToken.deptName}</span>
                <span class="px-3 py-1 rounded-full bg-sky-600 text-white text-[10px] uppercase font-black">${activeToken.status}</span>
              </div>

              <div class="py-2">
                <span class="text-xs uppercase tracking-widest text-slate-400 font-bold block mb-1">Your Token Number</span>
                <span class="text-6xl font-black font-heading text-sky-600 dark:text-sky-400 tracking-wider">${activeToken.tokenNum}</span>
              </div>

              <!-- Live Queue Telemetry Grid -->
              <div class="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-sky-50/80 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 text-xs">
                <div>
                  <span class="text-slate-400 text-[10px] uppercase font-bold block">Now Serving</span>
                  <span class="font-black text-slate-900 dark:text-white text-lg">${nowServing}</span>
                </div>
                <div>
                  <span class="text-slate-400 text-[10px] uppercase font-bold block">Your Queue Position</span>
                  <span class="font-black text-sky-600 dark:text-sky-400 text-lg">#${queuePosition}</span>
                </div>
                <div>
                  <span class="text-slate-400 text-[10px] uppercase font-bold block">Est. Waiting Time</span>
                  <span class="font-black text-amber-500 text-lg">${estWait} Min</span>
                </div>
              </div>

              <div class="flex flex-wrap items-center justify-between text-xs pt-2 border-t border-slate-200 dark:border-slate-700 text-left">
                <div>
                  <span class="text-slate-400 block text-[10px]">Consulting Doctor</span>
                  <span class="font-bold text-slate-800 dark:text-slate-200">${activeToken.docName}</span>
                </div>
                <div>
                  <span class="text-slate-400 block text-[10px]">Priority Status</span>
                  <span class="font-bold text-emerald-600">${activeToken.priority}</span>
                </div>
                <div class="flex gap-2">
                  <button onclick="MedFlowTokenView.openTokenCardModalById('${activeToken.id}')" class="px-3 py-1.5 bg-sky-600 text-white font-bold rounded-xl text-xs hover:bg-sky-700">
                    <i class="fa-solid fa-print mr-1"></i> Print Voucher
                  </button>
                </div>
              </div>
            </div>
          ` : `
            <div class="p-8 text-center bg-slate-50 dark:bg-slate-700/40 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 space-y-3">
              <i class="fa-solid fa-ticket text-4xl text-slate-300"></i>
              <h4 class="font-bold text-slate-700 dark:text-slate-200 text-sm">No Active Token Right Now</h4>
              <p class="text-xs text-slate-400 max-w-sm mx-auto">Generate a digital consultation token to join the department queue.</p>
              <button onclick="MedFlowTokenView.openTokenGenModal('${patient.id}')" class="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-xs rounded-xl shadow-md">
                + Generate Token Now
              </button>
            </div>
          `}
        </div>

        <!-- Grid: My Appointments & Medical History -->
        <div class="grid lg:grid-cols-2 gap-6">
          
          <!-- My Scheduled Appointments -->
          <div class="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="text-lg font-bold font-heading text-slate-900 dark:text-white flex items-center gap-2">
                <i class="fa-solid fa-calendar-check text-purple-500"></i> My Upcoming Appointments
              </h3>
              <button onclick="MedFlowAppointmentView.openBookModal()" class="text-xs font-bold text-sky-600 hover:underline">
                + Book New
              </button>
            </div>

            <div class="space-y-3">
              ${myAppointments.length === 0 ? '<div class="p-4 text-center text-xs text-slate-400">No scheduled appointments.</div>' : myAppointments.map(a => `
                <div class="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
                  <div class="space-y-1">
                    <div class="font-bold text-slate-900 dark:text-white">${a.docName}</div>
                    <div class="text-slate-500 dark:text-slate-400">${a.deptName} | ${a.type}</div>
                    <div class="text-[11px] text-sky-600 font-medium"><i class="fa-solid fa-clock mr-1"></i> ${a.date} at ${a.time}</div>
                  </div>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${a.status === 'Confirmed' ? 'badge-active' : 'badge-waiting'}">${a.status}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Medical Visit History & Prescriptions -->
          <div class="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <h3 class="text-lg font-bold font-heading text-slate-900 dark:text-white flex items-center gap-2">
              <i class="fa-solid fa-file-medical text-emerald-500"></i> My Consultation Records & Prescriptions
            </h3>

            <div class="space-y-3">
              ${myConsultations.length === 0 ? '<div class="p-4 text-center text-xs text-slate-400">No consultation records recorded yet.</div>' : myConsultations.map(c => `
                <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/40 border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
                  <div class="flex items-center justify-between">
                    <span class="font-bold text-slate-900 dark:text-white text-sm">${c.diagnosis}</span>
                    <span class="text-[10px] text-slate-400">${c.visitDate}</span>
                  </div>
                  <div class="text-slate-600 dark:text-slate-300">Attending: <strong>${c.docName}</strong> (${c.deptName})</div>
                  <div class="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] space-y-1">
                    <div class="font-bold text-sky-600">Prescribed Medicines:</div>
                    ${c.prescription.map(m => `<div>• <strong>${m.medication}</strong> - ${m.dosage} (${m.duration})</div>`).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

        </div>

      </div>
    `;
  }
};
