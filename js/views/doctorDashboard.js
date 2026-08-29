/**
 * MedFlow Doctor Dashboard View
 */

window.MedFlowDoctorDashView = {
  render(state) {
    const user = state.currentUser;
    const docId = user ? user.docId || 'doc1' : 'doc1';
    const doctor = (state.doctors || []).find(d => d.id === docId) || state.doctors[0];
    const deptId = doctor ? doctor.deptId : 'dept1';

    // Doctor's tokens
    const deptTokens = (state.tokens || []).filter(t => t.deptId === deptId || t.docId === docId);
    const inConsultationToken = deptTokens.find(t => t.status === 'In Consultation' || t.status === 'Called');
    const waitingTokens = deptTokens.filter(t => t.status === 'Waiting');
    const completedTokens = deptTokens.filter(t => t.status === 'Completed');

    return `
      <div class="space-y-6">
        
        <!-- Doctor Header Banner -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-emerald-800 to-teal-950 text-white shadow-xl">
          <div class="flex items-center gap-4">
            <img src="${user?.avatar || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150'}" class="w-14 h-14 rounded-2xl object-cover border-2 border-emerald-400 shadow-md" />
            <div>
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-bold mb-1">
                <i class="fa-solid fa-user-doctor"></i> ${doctor.spec}
              </div>
              <h1 class="text-2xl font-black font-heading">${doctor.name}</h1>
              <p class="text-xs text-emerald-200">${doctor.deptName} | ${doctor.room} | Shift: ${doctor.shift}</p>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <button onclick="MedFlowDoctorDashView.callNextToken('${deptId}', '${doctor.id}')" class="px-5 py-3 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-slate-900 font-extrabold text-xs shadow-lg shadow-emerald-400/20 transition-all flex items-center gap-2">
              <i class="fa-solid fa-bell text-base"></i> Call Next Patient Token
            </button>
          </div>
        </div>

        <!-- 4 Metric Cards -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div class="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block">Today's Patients</span>
            <span class="text-2xl font-black font-heading text-slate-900 dark:text-white mt-1 block">${doctor.todayPatients || completedTokens.length}</span>
            <span class="text-[11px] text-emerald-600 font-semibold"><i class="fa-solid fa-circle-check"></i> Consultations done</span>
          </div>

          <div class="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block">Waiting in Queue</span>
            <span class="text-2xl font-black font-heading text-amber-500 mt-1 block">${waitingTokens.length}</span>
            <span class="text-[11px] text-amber-600 font-semibold"><i class="fa-solid fa-clock"></i> Pending consultation</span>
          </div>

          <div class="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block">Current Room Token</span>
            <span class="text-2xl font-black font-heading text-sky-600 dark:text-sky-400 mt-1 block">${inConsultationToken ? inConsultationToken.tokenNum : 'None'}</span>
            <span class="text-[11px] text-sky-600 font-semibold"><i class="fa-solid fa-user-doctor"></i> Active in room</span>
          </div>

          <div class="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block">Emergencies Today</span>
            <span class="text-2xl font-black font-heading text-red-500 mt-1 block">
              ${(state.emergencies || []).filter(e => e.assignedDoc === doctor.name).length}
            </span>
            <span class="text-[11px] text-red-600 font-semibold"><i class="fa-solid fa-truck-medical"></i> Critical cases</span>
          </div>

        </div>

        <!-- Current Consultation Spotlight Banner -->
        ${inConsultationToken ? `
          <div class="p-6 rounded-3xl bg-gradient-to-r from-sky-50 to-emerald-50 dark:from-slate-800 dark:to-slate-800/80 border-2 border-sky-400 dark:border-sky-500 shadow-xl space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span class="px-3 py-1 rounded-full bg-sky-500 text-white font-extrabold text-xs uppercase tracking-wider">
                  <i class="fa-solid fa-stethoscope mr-1"></i> ACTIVE CONSULTATION IN ROOM
                </span>
                <h2 class="text-2xl font-black font-heading text-slate-900 dark:text-white mt-2">
                  Token ${inConsultationToken.tokenNum} — ${inConsultationToken.patientName}
                </h2>
                <p class="text-xs text-slate-600 dark:text-slate-300">
                  Priority: <span class="font-bold">${inConsultationToken.priority}</span> | Visit Type: <span class="font-bold">${inConsultationToken.visitType}</span>
                </p>
              </div>

              <div class="flex items-center gap-3">
                <button onclick="MedFlowConsultationView.openConsultationModal('${inConsultationToken.id}')" class="px-5 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-xs shadow-lg shadow-sky-600/30 transition-all flex items-center gap-2">
                  <i class="fa-solid fa-notes-medical text-base"></i> Open Consultation Workspace
                </button>
              </div>
            </div>
          </div>
        ` : ''}

        <!-- Department Waiting Queue Table -->
        <div class="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <h3 class="text-lg font-bold font-heading text-slate-900 dark:text-white flex items-center gap-2">
                <i class="fa-solid fa-list-ol text-emerald-500"></i> ${doctor.deptName} Patient Queue
              </h3>
              <p class="text-xs text-slate-400">Live priority queue order</p>
            </div>
            
            <button onclick="MedFlowDoctorDashView.callNextToken('${deptId}', '${doctor.id}')" class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2">
              <i class="fa-solid fa-forward"></i> Call Next Patient
            </button>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 dark:bg-slate-700/60 text-slate-500 uppercase font-bold text-[11px] tracking-wider border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th class="p-3">Token #</th>
                  <th class="p-3">Patient Name</th>
                  <th class="p-3">Visit Type</th>
                  <th class="p-3">Priority</th>
                  <th class="p-3">Status</th>
                  <th class="p-3">Est. Wait</th>
                  <th class="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-700/50">
                ${waitingTokens.length === 0 ? `
                  <tr><td colspan="7" class="p-6 text-center text-slate-400">No patients waiting in queue right now.</td></tr>
                ` : waitingTokens.map(t => `
                  <tr class="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors">
                    <td class="p-3 font-black text-sky-600 dark:text-sky-400 text-sm">${t.tokenNum}</td>
                    <td class="p-3 font-bold text-slate-800 dark:text-slate-200">${this.escape(t.patientName)}</td>
                    <td class="p-3 text-slate-600 dark:text-slate-300">${t.visitType}</td>
                    <td class="p-3">
                      <span class="px-2 py-0.5 rounded-full text-[10px] uppercase ${t.priority === 'Emergency' ? 'badge-critical' : t.priority === 'Senior Citizen' ? 'badge-high' : 'badge-low'}">${t.priority}</span>
                    </td>
                    <td class="p-3">
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-bold badge-waiting">${t.status}</span>
                    </td>
                    <td class="p-3 font-medium text-amber-600">${t.estWaitMin} mins</td>
                    <td class="p-3 text-right">
                      <button onclick="MedFlowConsultationView.openConsultationModal('${t.id}')" class="px-3 py-1.5 bg-sky-600 text-white font-bold rounded-lg text-xs hover:bg-sky-700">
                        Start Consult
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

  callNextToken(deptId, docId) {
    const nextToken = medflowState.callNextToken(deptId, docId);
    if (nextToken) {
      MedFlowToast.show({ title: 'Patient Called', message: `Token ${nextToken.tokenNum} (${nextToken.patientName}) called to your room.`, type: 'success' });
      MedFlowConsultationView.openConsultationModal(nextToken.id);
    } else {
      MedFlowToast.show({ title: 'Queue Empty', message: 'No waiting patients in queue.', type: 'info' });
    }
  },

  escape(str) {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, function(m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
    });
  }
};
