/**
 * MedFlow Nurse Dashboard View
 */

window.MedFlowNurseDashView = {
  render(state) {
    const beds = state.beds || [];
    const availableBeds = beds.filter(b => b.status === 'Available');
    const occupiedBeds = beds.filter(b => b.status === 'Occupied');
    const emergencies = (state.emergencies || []).filter(e => e.status === 'Active');

    return `
      <div class="space-y-6">
        
        <!-- Nurse Header Banner -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-pink-800 to-rose-950 text-white shadow-xl">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-pink-200 text-xs font-bold mb-2">
              <i class="fa-solid fa-user-nurse"></i> Nursing & Triage Command
            </div>
            <h1 class="text-2xl sm:text-3xl font-black font-heading">Nursing Care & Patient Vitals</h1>
            <p class="text-xs sm:text-sm text-pink-100 mt-1">Perform triage assessments, record vital signs, assign ward beds, and monitor incoming critical cases.</p>
          </div>

          <div class="flex flex-wrap items-center gap-2.5">
            <button onclick="MedFlowApp.navigate('triage')" class="px-4 py-2.5 rounded-xl bg-white text-pink-900 font-extrabold text-xs hover:bg-pink-50 shadow-lg transition-all flex items-center gap-2">
              <i class="fa-solid fa-calculator text-pink-600"></i> Open Triage Calculator
            </button>
            <button onclick="MedFlowApp.navigate('beds')" class="px-4 py-2.5 rounded-xl bg-pink-500 hover:bg-pink-400 text-white font-extrabold text-xs shadow-lg transition-all flex items-center gap-2">
              <i class="fa-solid fa-bed"></i> Bed Management
            </button>
          </div>
        </div>

        <!-- 4 Metric Cards -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div class="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block">Available Beds</span>
            <span class="text-2xl font-black font-heading text-emerald-600 dark:text-emerald-400 mt-1 block">${availableBeds.length}</span>
            <span class="text-[11px] text-emerald-600 font-semibold"><i class="fa-solid fa-bed"></i> Free in wards</span>
          </div>

          <div class="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block">Occupied Beds</span>
            <span class="text-2xl font-black font-heading text-sky-600 dark:text-sky-400 mt-1 block">${occupiedBeds.length}</span>
            <span class="text-[11px] text-sky-600 font-semibold"><i class="fa-solid fa-user-check"></i> Admitted patients</span>
          </div>

          <div class="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block">Active Triage Cases</span>
            <span class="text-2xl font-black font-heading text-red-500 mt-1 block">${emergencies.length}</span>
            <span class="text-[11px] text-red-600 font-semibold"><i class="fa-solid fa-triangle-exclamation"></i> Emergency room</span>
          </div>

          <div class="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
            <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block">ICU Capacity</span>
            <span class="text-2xl font-black font-heading text-purple-600 dark:text-purple-400 mt-1 block">
              ${beds.filter(b => b.dept === 'ICU' && b.status === 'Occupied').length} / ${beds.filter(b => b.dept === 'ICU').length}
            </span>
            <span class="text-[11px] text-purple-600 font-semibold"><i class="fa-solid fa-heart-pulse"></i> ICU beds filled</span>
          </div>

        </div>

        <!-- Emergency Intake Triage Watch Table -->
        <div class="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <h3 class="text-lg font-bold font-heading text-slate-900 dark:text-white flex items-center gap-2">
                <i class="fa-solid fa-triangle-exclamation text-red-500"></i> Active Emergency Patients Triage Status
              </h3>
              <p class="text-xs text-slate-400">Assess vitals and assign available beds</p>
            </div>

            <button onclick="MedFlowApp.navigate('triage')" class="px-4 py-2 bg-pink-600 hover:bg-pink-700 text-white font-bold text-xs rounded-xl shadow-md">
              + New Triage Assessment
            </button>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 dark:bg-slate-700/60 text-slate-500 uppercase font-bold text-[11px] tracking-wider border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th class="p-3">Case ID</th>
                  <th class="p-3">Patient Name</th>
                  <th class="p-3">Arrival</th>
                  <th class="p-3">Priority</th>
                  <th class="p-3">Vitals (HR/BP/O2)</th>
                  <th class="p-3">Assigned Bed</th>
                  <th class="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-700/50">
                ${emergencies.map(e => `
                  <tr class="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors">
                    <td class="p-3 font-bold text-slate-900 dark:text-white">${e.emergencyNum}</td>
                    <td class="p-3 font-bold text-slate-800 dark:text-slate-200">${this.escape(e.patientName)} (${e.age}y/${e.gender})</td>
                    <td class="p-3 text-slate-500">${e.arrivalTime} (${e.arrivalMethod})</td>
                    <td class="p-3">
                      <span class="px-2 py-0.5 rounded-full text-[10px] uppercase ${e.priority === 'CRITICAL' ? 'badge-critical' : 'badge-high'}">${e.priority}</span>
                    </td>
                    <td class="p-3 font-mono font-medium text-slate-700 dark:text-slate-300">
                      ${e.vitals?.hr || 80} bpm | ${e.vitals?.bp || '120/80'} | ${e.vitals?.o2 || 98}%
                    </td>
                    <td class="p-3 font-bold ${e.bedId ? 'text-sky-600 dark:text-sky-400' : 'text-amber-500'}">
                      ${e.bedId ? e.bedId.toUpperCase() : 'Unassigned'}
                    </td>
                    <td class="p-3 text-right space-x-2">
                      <button onclick="MedFlowBedView.openAssignBedModal('${e.patientId}', '${e.patientName}')" class="px-3 py-1.5 bg-sky-600 text-white font-bold rounded-lg text-xs hover:bg-sky-700">
                        Assign Bed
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

  escape(str) {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, function(m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
    });
  }
};
