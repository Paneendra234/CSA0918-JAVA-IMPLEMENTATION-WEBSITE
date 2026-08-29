/**
 * MedFlow Bed Management View
 */

window.MedFlowBedView = {
  activeDept: 'ALL',

  render(state) {
    const beds = state.beds || [];
    const depts = ['ALL', 'ICU', 'Emergency', 'General Ward', 'Private Ward', 'Pediatric Ward', 'Maternity'];

    const filteredBeds = this.activeDept === 'ALL' ? beds : beds.filter(b => b.dept === this.activeDept);

    const totalCount = beds.length;
    const availableCount = beds.filter(b => b.status === 'Available').length;
    const occupiedCount = beds.filter(b => b.status === 'Occupied').length;
    const reservedCount = beds.filter(b => b.status === 'Reserved').length;
    const maintenanceCount = beds.filter(b => b.status === 'Maintenance').length;

    return `
      <div class="space-y-6">
        
        <!-- Header Banner -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-teal-800 to-med-900 text-white shadow-xl">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-teal-200 text-xs font-bold mb-2">
              <i class="fa-solid fa-bed"></i> Inpatient Ward Operations
            </div>
            <h1 class="text-2xl sm:text-3xl font-black font-heading">Bed Management System</h1>
            <p class="text-xs sm:text-sm text-teal-100 mt-1">Monitor capacity across ICU, Emergency, and Ward blocks. Assign or reserve beds in real time.</p>
          </div>

          <div class="flex items-center gap-3">
            <button onclick="MedFlowBedView.openAssignBedModal()" class="px-4 py-2.5 rounded-xl bg-white text-teal-900 font-extrabold text-xs hover:bg-teal-50 shadow-lg transition-all flex items-center gap-2">
              <i class="fa-solid fa-user-plus text-teal-600"></i> Assign Patient to Bed
            </button>
          </div>
        </div>

        <!-- 5 Status Metric Counters -->
        <div class="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
          <div class="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
            <span class="text-2xl font-black font-heading text-slate-900 dark:text-white block">${totalCount}</span>
            <span class="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">Total Beds</span>
          </div>

          <div class="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-emerald-200 dark:border-emerald-800/80 shadow-sm">
            <span class="text-2xl font-black font-heading text-emerald-600 dark:text-emerald-400 block">${availableCount}</span>
            <span class="text-[11px] text-emerald-600 font-bold uppercase tracking-wider">Available</span>
          </div>

          <div class="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-sky-200 dark:border-sky-800/80 shadow-sm">
            <span class="text-2xl font-black font-heading text-sky-600 dark:text-sky-400 block">${occupiedCount}</span>
            <span class="text-[11px] text-sky-600 font-bold uppercase tracking-wider">Occupied</span>
          </div>

          <div class="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-amber-200 dark:border-amber-800/80 shadow-sm">
            <span class="text-2xl font-black font-heading text-amber-500 block">${reservedCount}</span>
            <span class="text-[11px] text-amber-600 font-bold uppercase tracking-wider">Reserved</span>
          </div>

          <div class="p-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 shadow-sm">
            <span class="text-2xl font-black font-heading text-slate-400 block">${maintenanceCount}</span>
            <span class="text-[11px] text-slate-400 font-bold uppercase tracking-wider">Maintenance</span>
          </div>
        </div>

        <!-- Department Tabs -->
        <div class="flex items-center gap-2 overflow-x-auto pb-2">
          ${depts.map(d => `
            <button onclick="MedFlowBedView.filterDept('${d}')" class="px-4 py-2 rounded-xl text-xs font-bold transition-all flex-shrink-0 ${
              this.activeDept === d 
                ? 'bg-sky-600 text-white shadow-md shadow-sky-600/25' 
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
            }">
              ${d}
            </button>
          `).join('')}
        </div>

        <!-- Beds Cards Grid -->
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          ${filteredBeds.map(b => {
            const statusClass = b.status === 'Available' ? 'badge-active' : b.status === 'Occupied' ? 'badge-in-consultation' : b.status === 'Reserved' ? 'badge-waiting' : 'badge-completed';
            const borderClass = b.status === 'Available' ? 'border-emerald-300 dark:border-emerald-800' : b.status === 'Occupied' ? 'border-sky-300 dark:border-sky-800' : b.status === 'Reserved' ? 'border-amber-300 dark:border-amber-800' : 'border-slate-300 dark:border-slate-700';

            return `
              <div class="p-4 rounded-2xl bg-white dark:bg-slate-800 border-2 ${borderClass} shadow-sm space-y-3 flex flex-col justify-between">
                <div>
                  <div class="flex items-center justify-between">
                    <span class="text-base font-black font-heading text-slate-900 dark:text-white">${b.code}</span>
                    <span class="px-2 py-0.5 rounded-full text-[10px] uppercase font-bold ${statusClass}">${b.status}</span>
                  </div>
                  <div class="text-[11px] text-slate-400 font-semibold mt-0.5">${b.dept}</div>

                  <div class="mt-3 pt-3 border-t border-slate-100 dark:border-slate-700/60 text-xs">
                    ${b.patientName ? `
                      <div class="font-bold text-slate-800 dark:text-slate-200 truncate">${this.escape(b.patientName)}</div>
                      <div class="text-[10px] text-slate-400 mt-0.5">Assigned: ${b.assignedDate || 'Today'}</div>
                    ` : `
                      <div class="text-slate-400 text-[11px] italic">No patient assigned</div>
                    `}
                  </div>
                </div>

                <!-- Bed Action Buttons -->
                <div class="pt-2 border-t border-slate-100 dark:border-slate-700/60 grid grid-cols-2 gap-1.5 text-[11px]">
                  ${b.status === 'Available' ? `
                    <button onclick="MedFlowBedView.openAssignBedModal('', '', '${b.id}')" class="col-span-2 py-1.5 bg-sky-600 text-white font-bold rounded-lg hover:bg-sky-700">
                      Assign Patient
                    </button>
                  ` : b.status === 'Occupied' ? `
                    <button onclick="MedFlowBedView.changeBedStatus('${b.id}', 'Available')" class="col-span-2 py-1.5 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700">
                      Discharge & Free Bed
                    </button>
                  ` : `
                    <button onclick="MedFlowBedView.changeBedStatus('${b.id}', 'Available')" class="py-1 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold rounded hover:bg-slate-300">
                      Set Available
                    </button>
                    <button onclick="MedFlowBedView.changeBedStatus('${b.id}', 'Maintenance')" class="py-1 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold rounded hover:bg-slate-300">
                      Maintenance
                    </button>
                  `}
                </div>

              </div>
            `;
          }).join('')}
        </div>

      </div>
    `;
  },

  filterDept(dept) {
    this.activeDept = dept;
    MedFlowApp.renderCurrentView();
  },

  openAssignBedModal(patientId = '', patientName = '', presetBedId = '') {
    const patients = medflowState.data.patients || [];
    const availableBeds = (medflowState.data.beds || []).filter(b => b.status === 'Available');

    MedFlowModal.open({
      title: `<i class="fa-solid fa-bed text-sky-500"></i> Assign Patient to Bed`,
      body: `
        <form id="assign-bed-form" onsubmit="MedFlowBedView.handleAssignBed(event)" class="space-y-4 text-xs">
          <div>
            <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Select Patient</label>
            <select id="assign-bed-patient" required class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold">
              <option value="">-- Choose Patient --</option>
              ${patients.map(p => `<option value="${p.id}" ${p.id === patientId ? 'selected' : ''}>${p.name} (${p.id})</option>`).join('')}
            </select>
          </div>

          <div>
            <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Select Available Bed</label>
            <select id="assign-bed-bed" required class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold">
              <option value="">-- Choose Bed --</option>
              ${availableBeds.map(b => `<option value="${b.id}" ${b.id === presetBedId ? 'selected' : ''}>${b.code} (${b.dept})</option>`).join('')}
            </select>
          </div>

          <div class="pt-4 flex justify-end gap-3 border-t border-slate-200 dark:border-slate-700">
            <button type="button" onclick="MedFlowModal.close()" class="px-4 py-2 text-xs font-semibold text-slate-500">Cancel</button>
            <button type="submit" class="px-6 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-sky-600/30">
              Confirm Bed Assignment
            </button>
          </div>
        </form>
      `
    });
  },

  handleAssignBed(e) {
    e.preventDefault();
    const patientId = document.getElementById('assign-bed-patient').value;
    const bedId = document.getElementById('assign-bed-bed').value;

    const patient = (medflowState.data.patients || []).find(p => p.id === patientId);
    if (!patient || !bedId) return;

    medflowState.updateBedStatus(bedId, 'Occupied', patient.id, patient.name);
    MedFlowModal.close();
    MedFlowApp.renderCurrentView();
  },

  changeBedStatus(bedId, status) {
    medflowState.updateBedStatus(bedId, status, '', '');
    MedFlowApp.renderCurrentView();
  },

  escape(str) {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, function(m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
    });
  }
};
