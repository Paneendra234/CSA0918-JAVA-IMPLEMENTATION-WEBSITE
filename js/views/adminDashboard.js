/**
 * MedFlow Admin Dashboard View
 */

window.MedFlowAdminDashView = {
  render(state) {
    const totalPatients = (state.patients || []).length;
    const todayAppointments = (state.appointments || []).length;
    const waitingPatients = (state.tokens || []).filter(t => t.status === 'Waiting').length;
    const activeTokens = (state.tokens || []).filter(t => t.status === 'Waiting' || t.status === 'In Consultation').length;
    const emergencyCases = (state.emergencies || []).filter(e => e.status === 'Active').length;
    const availableBeds = (state.beds || []).filter(b => b.status === 'Available').length;
    const availableDocs = (state.doctors || []).filter(d => d.status === 'Available').length;
    const completedConsultations = (state.tokens || []).filter(t => t.status === 'Completed').length;

    const auditLogs = (state.auditLogs || []).slice(0, 7);

    return `
      <div class="space-y-6">
        
        <!-- Header Banner -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-sky-900 via-med-800 to-slate-900 text-white shadow-xl">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-sky-300 text-xs font-bold mb-2">
              <i class="fa-solid fa-chart-line"></i> Operational Overview
            </div>
            <h1 class="text-2xl sm:text-3xl font-black font-heading tracking-tight">Admin Executive Command</h1>
            <p class="text-xs sm:text-sm text-slate-300 mt-1">Real-time patient velocity, department queues, emergency alerts & bed occupancy.</p>
          </div>

          <div class="flex flex-wrap items-center gap-2.5">
            <button onclick="MedFlowTokenView.openTokenGenModal()" class="px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-extrabold shadow-lg shadow-sky-500/20 transition-all flex items-center gap-2">
              <i class="fa-solid fa-ticket"></i> New Token
            </button>
            <button onclick="MedFlowEmergencyView.openEmergencyModal()" class="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-extrabold shadow-lg shadow-red-600/30 transition-all flex items-center gap-2 pulse-emergency">
              <i class="fa-solid fa-truck-medical"></i> New Emergency
            </button>
          </div>
        </div>

        <!-- 8 Stat Metric Cards Grid -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          
          <!-- Stat 1: Total Patients -->
          <div class="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
              <span class="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Total Patients</span>
              <span class="text-2xl sm:text-3xl font-black font-heading text-slate-900 dark:text-white mt-1 block">${totalPatients}</span>
              <span class="text-[11px] text-emerald-600 font-semibold flex items-center gap-1 mt-1"><i class="fa-solid fa-arrow-trend-up"></i> +12% this week</span>
            </div>
            <div class="w-12 h-12 rounded-2xl bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center text-xl">
              <i class="fa-solid fa-hospital-user"></i>
            </div>
          </div>

          <!-- Stat 2: Today's Appointments -->
          <div class="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
              <span class="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Appointments</span>
              <span class="text-2xl sm:text-3xl font-black font-heading text-slate-900 dark:text-white mt-1 block">${todayAppointments}</span>
              <span class="text-[11px] text-sky-600 font-semibold flex items-center gap-1 mt-1"><i class="fa-solid fa-clock"></i> Today scheduled</span>
            </div>
            <div class="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center text-xl">
              <i class="fa-solid fa-calendar-check"></i>
            </div>
          </div>

          <!-- Stat 3: Waiting Patients -->
          <div class="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
              <span class="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Waiting Queue</span>
              <span class="text-2xl sm:text-3xl font-black font-heading text-amber-600 dark:text-amber-400 mt-1 block">${waitingPatients}</span>
              <span class="text-[11px] text-amber-600 font-semibold flex items-center gap-1 mt-1"><i class="fa-solid fa-hourglass-half"></i> In waiting rooms</span>
            </div>
            <div class="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center text-xl">
              <i class="fa-solid fa-user-clock"></i>
            </div>
          </div>

          <!-- Stat 4: Active Tokens -->
          <div class="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
              <span class="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Active Tokens</span>
              <span class="text-2xl sm:text-3xl font-black font-heading text-sky-600 dark:text-sky-400 mt-1 block">${activeTokens}</span>
              <span class="text-[11px] text-sky-600 font-semibold flex items-center gap-1 mt-1"><i class="fa-solid fa-ticket"></i> In active pipeline</span>
            </div>
            <div class="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 flex items-center justify-center text-xl">
              <i class="fa-solid fa-ticket"></i>
            </div>
          </div>

          <!-- Stat 5: Active Emergencies -->
          <div class="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
              <span class="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Emergency Cases</span>
              <span class="text-2xl sm:text-3xl font-black font-heading text-red-600 dark:text-red-400 mt-1 block">${emergencyCases}</span>
              <span class="text-[11px] text-red-600 font-semibold flex items-center gap-1 mt-1"><i class="fa-solid fa-triangle-exclamation"></i> Critical response</span>
            </div>
            <div class="w-12 h-12 rounded-2xl bg-red-50 dark:bg-red-950/60 text-red-600 dark:text-red-400 flex items-center justify-center text-xl">
              <i class="fa-solid fa-truck-medical"></i>
            </div>
          </div>

          <!-- Stat 6: Available Beds -->
          <div class="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
              <span class="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Available Beds</span>
              <span class="text-2xl sm:text-3xl font-black font-heading text-emerald-600 dark:text-emerald-400 mt-1 block">${availableBeds}</span>
              <span class="text-[11px] text-emerald-600 font-semibold flex items-center gap-1 mt-1"><i class="fa-solid fa-bed"></i> Ready for intake</span>
            </div>
            <div class="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-xl">
              <i class="fa-solid fa-bed"></i>
            </div>
          </div>

          <!-- Stat 7: Available Doctors -->
          <div class="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
              <span class="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Active Doctors</span>
              <span class="text-2xl sm:text-3xl font-black font-heading text-slate-900 dark:text-white mt-1 block">${availableDocs}</span>
              <span class="text-[11px] text-slate-500 font-semibold flex items-center gap-1 mt-1"><i class="fa-solid fa-user-doctor"></i> On current shift</span>
            </div>
            <div class="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center text-xl">
              <i class="fa-solid fa-user-doctor"></i>
            </div>
          </div>

          <!-- Stat 8: Completed Consultations -->
          <div class="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
              <span class="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Consultations Done</span>
              <span class="text-2xl sm:text-3xl font-black font-heading text-indigo-600 dark:text-indigo-400 mt-1 block">${completedConsultations}</span>
              <span class="text-[11px] text-indigo-600 font-semibold flex items-center gap-1 mt-1"><i class="fa-solid fa-circle-check"></i> Completed today</span>
            </div>
            <div class="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xl">
              <i class="fa-solid fa-clipboard-check"></i>
            </div>
          </div>

        </div>

        <!-- Charts Grid Section -->
        <div class="grid lg:grid-cols-12 gap-6">
          
          <!-- Chart 1: Department Queue Volumes (Bar Chart) -->
          <div class="lg:col-span-8 p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-base font-bold font-heading text-slate-900 dark:text-white">Department Queue Volumes</h3>
                <p class="text-xs text-slate-400">Current waiting count across hospital departments</p>
              </div>
              <span class="text-xs font-bold text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/80 px-3 py-1 rounded-full border border-sky-200 dark:border-sky-800">
                Live Data
              </span>
            </div>
            <div class="h-64 relative">
              <canvas id="admin-dept-chart"></canvas>
            </div>
          </div>

          <!-- Chart 2: Queue Status Distribution (Doughnut Chart) -->
          <div class="lg:col-span-4 p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <div>
              <h3 class="text-base font-bold font-heading text-slate-900 dark:text-white">Queue Status Breakdown</h3>
              <p class="text-xs text-slate-400">Token distribution status</p>
            </div>
            <div class="h-64 relative flex items-center justify-center">
              <canvas id="admin-queue-status-chart"></canvas>
            </div>
          </div>

        </div>

        <!-- Audit Log Activity & Critical Emergency Watch -->
        <div class="grid lg:grid-cols-12 gap-6">
          
          <!-- Recent System Audit Ticker -->
          <div class="lg:col-span-7 p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="text-base font-bold font-heading text-slate-900 dark:text-white flex items-center gap-2">
                <i class="fa-solid fa-shield-halved text-sky-500"></i> Recent Audit Log Stream
              </h3>
              <button onclick="MedFlowApp.navigate('audit-logs')" class="text-xs font-semibold text-sky-600 hover:underline">View All Logs</button>
            </div>

            <div class="space-y-3">
              ${auditLogs.map(log => `
                <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-700/40 border border-slate-100 dark:border-slate-700/60 flex items-start justify-between gap-3 text-xs">
                  <div class="space-y-0.5">
                    <div class="font-bold text-slate-800 dark:text-slate-200">${this.escape(log.action)}</div>
                    <div class="text-slate-500 dark:text-slate-400">${this.escape(log.record)}</div>
                    <div class="text-[10px] text-sky-600 dark:text-sky-400 font-medium"><i class="fa-solid fa-user text-[9px] mr-1"></i> ${this.escape(log.user)}</div>
                  </div>
                  <span class="text-[10px] font-mono text-slate-400 flex-shrink-0">${log.timestamp}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Active Critical Emergency Case Watch -->
          <div class="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="text-base font-bold font-heading text-slate-900 dark:text-white flex items-center gap-2">
                <i class="fa-solid fa-truck-medical text-red-500"></i> Active Critical Cases
              </h3>
              <button onclick="MedFlowApp.navigate('emergency')" class="text-xs font-semibold text-red-500 hover:underline">Control Center</button>
            </div>

            <div class="space-y-3">
              ${(state.emergencies || []).filter(e => e.status === 'Active').slice(0, 4).map(e => `
                <div class="p-3.5 rounded-2xl border ${e.priority === 'CRITICAL' ? 'bg-red-50/80 dark:bg-red-950/40 border-red-200 dark:border-red-800' : 'bg-amber-50/80 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800'} flex items-center justify-between">
                  <div>
                    <div class="flex items-center gap-2">
                      <span class="font-extrabold text-slate-900 dark:text-white text-xs">${e.emergencyNum} — ${e.patientName}</span>
                      <span class="px-2 py-0.5 rounded-full text-[10px] uppercase ${e.priority === 'CRITICAL' ? 'badge-critical' : 'badge-high'}">${e.priority}</span>
                    </div>
                    <div class="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Stage: <span class="font-semibold text-slate-700 dark:text-slate-200">${e.stage}</span> | Bed: ${e.bedId || 'Pending'}</div>
                  </div>
                  <button onclick="MedFlowApp.navigate('emergency')" class="p-2 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs shadow-sm">
                    <i class="fa-solid fa-chevron-right"></i>
                  </button>
                </div>
              `).join('')}
            </div>
          </div>

        </div>

      </div>
    `;
  },

  onMounted(state) {
    this.renderCharts(state);
  },

  renderCharts(state) {
    const depts = state.departments || [];
    const deptLabels = depts.map(d => d.name);
    const deptData = depts.map(d => d.queueCount || 0);

    // Chart 1: Bar Chart for Dept Queues
    const ctxBar = document.getElementById('admin-dept-chart');
    if (ctxBar) {
      new Chart(ctxBar, {
        type: 'bar',
        data: {
          labels: deptLabels,
          datasets: [{
            label: 'Waiting Tokens',
            data: deptData,
            backgroundColor: '#0284c7',
            borderRadius: 8,
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, grid: { color: 'rgba(150, 150, 150, 0.1)' } },
            x: { grid: { display: false } }
          }
        }
      });
    }

    // Chart 2: Doughnut Chart for Queue Status
    const ctxPie = document.getElementById('admin-queue-status-chart');
    if (ctxPie) {
      const tokens = state.tokens || [];
      const waiting = tokens.filter(t => t.status === 'Waiting').length;
      const inConsult = tokens.filter(t => t.status === 'In Consultation' || t.status === 'Called').length;
      const completed = tokens.filter(t => t.status === 'Completed').length;
      const cancelled = tokens.filter(t => t.status === 'Cancelled' || t.status === 'Skipped').length;

      new Chart(ctxPie, {
        type: 'doughnut',
        data: {
          labels: ['Waiting', 'In Consultation', 'Completed', 'Cancelled'],
          datasets: [{
            data: [waiting, inConsult, completed, cancelled],
            backgroundColor: ['#f59e0b', '#0284c7', '#10b981', '#ef4444'],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } }
          }
        }
      });
    }
  },

  escape(str) {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, function(m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
    });
  }
};
