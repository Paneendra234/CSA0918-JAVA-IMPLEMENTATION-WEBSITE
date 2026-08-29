/**
 * MedFlow Reports & Analytics View
 */

window.MedFlowReportsView = {
  activeFilter: 'THIS_WEEK',

  render(state) {
    return `
      <div class="space-y-6">
        
        <!-- Header Banner -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-slate-800 via-med-900 to-slate-900 text-white shadow-xl">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-sky-200 text-xs font-bold mb-2">
              <i class="fa-solid fa-chart-line"></i> Intelligence & Reporting
            </div>
            <h1 class="text-2xl sm:text-3xl font-black font-heading">Analytics & Performance Reports</h1>
            <p class="text-xs sm:text-sm text-slate-200 mt-1">Export clinical metrics, department throughputs, emergency response times, and bed occupancy.</p>
          </div>

          <div class="flex items-center gap-2.5">
            <button onclick="MedFlowReportsView.exportCSV()" class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-lg transition-all flex items-center gap-2">
              <i class="fa-solid fa-file-csv text-base"></i> Export CSV Report
            </button>
            <button onclick="window.print()" class="px-4 py-2.5 rounded-xl bg-white text-slate-900 font-extrabold text-xs hover:bg-slate-100 shadow-lg transition-all flex items-center gap-2">
              <i class="fa-solid fa-print text-base"></i> Print Summary
            </button>
          </div>
        </div>

        <!-- Filter Bar -->
        <div class="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between">
          <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Report Time Horizon:</span>
          
          <div class="flex items-center gap-2">
            ${['TODAY', 'THIS_WEEK', 'THIS_MONTH'].map(f => `
              <button onclick="MedFlowReportsView.setFilter('${f}')" class="px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                this.activeFilter === f 
                  ? 'bg-sky-600 text-white shadow-md' 
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }">
                ${f.replace('_', ' ')}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Charts Grid -->
        <div class="grid lg:grid-cols-12 gap-6">
          
          <!-- Chart 1: Daily Patient Intake Velocity -->
          <div class="lg:col-span-8 p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <h3 class="text-base font-bold font-heading text-slate-900 dark:text-white">Daily Patient Registration Velocity</h3>
            <div class="h-64 relative">
              <canvas id="reports-patient-chart"></canvas>
            </div>
          </div>

          <!-- Chart 2: Bed Occupancy Distribution -->
          <div class="lg:col-span-4 p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <h3 class="text-base font-bold font-heading text-slate-900 dark:text-white">Bed Occupancy Rate</h3>
            <div class="h-64 relative flex items-center justify-center">
              <canvas id="reports-bed-chart"></canvas>
            </div>
          </div>

        </div>

      </div>
    `;
  },

  onMounted(state) {
    this.renderCharts(state);
  },

  setFilter(f) {
    this.activeFilter = f;
    MedFlowApp.renderCurrentView();
  },

  renderCharts(state) {
    const ctxBar = document.getElementById('reports-patient-chart');
    if (ctxBar) {
      new Chart(ctxBar, {
        type: 'line',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [{
            label: 'Patients Registered',
            data: [35, 42, 58, 64, 72, 85, 49],
            borderColor: '#0284c7',
            backgroundColor: 'rgba(2, 132, 199, 0.15)',
            fill: true,
            tension: 0.35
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

    const ctxPie = document.getElementById('reports-bed-chart');
    if (ctxPie) {
      const beds = state.beds || [];
      const avail = beds.filter(b => b.status === 'Available').length;
      const occ = beds.filter(b => b.status === 'Occupied').length;
      const res = beds.filter(b => b.status === 'Reserved').length;

      new Chart(ctxPie, {
        type: 'doughnut',
        data: {
          labels: ['Available Beds', 'Occupied Beds', 'Reserved Beds'],
          datasets: [{
            data: [avail, occ, res],
            backgroundColor: ['#10b981', '#0284c7', '#f59e0b']
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom', labels: { boxWidth: 12 } } }
        }
      });
    }
  },

  exportCSV() {
    const patients = medflowState.data.patients || [];
    let csv = 'Patient ID,Name,Age,Gender,Blood Group,Phone,Email,Registration Date\n';
    patients.forEach(p => {
      csv += `"${p.id}","${p.name}","${p.age}","${p.gender}","${p.bloodGroup}","${p.phone}","${p.email}","${p.regDate}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MedFlow_Patient_Report_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();

    MedFlowToast.show({ title: 'CSV Report Downloaded', message: 'Report exported successfully.', type: 'success' });
  }
};
