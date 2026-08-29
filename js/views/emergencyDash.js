/**
 * MedFlow Emergency Control Center View
 */

window.MedFlowEmergencyDashView = {
  render(state) {
    const emergencies = state.emergencies || [];
    const activeCases = emergencies.filter(e => e.status === 'Active');
    const criticalCases = activeCases.filter(e => e.priority === 'CRITICAL');
    const availableBeds = (state.beds || []).filter(b => b.status === 'Available').length;
    const erDoctors = (state.doctors || []).filter(d => d.deptName.includes('Emergency') || d.status === 'Available').length;

    return `
      <div class="space-y-6">
        
        <!-- Emergency Control Center Header Banner -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-red-700 via-rose-800 to-red-950 text-white shadow-2xl border border-red-600/50">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-black uppercase tracking-wider mb-2">
              <i class="fa-solid fa-triangle-exclamation animate-pulse"></i> ER COMMAND & TRAUMA CENTER
            </div>
            <h1 class="text-2xl sm:text-3xl font-black font-heading">Emergency Control Center</h1>
            <p class="text-xs sm:text-sm text-red-100 mt-1">Real-time triage escalation, critical trauma intake, bed assignment, and ambulance dispatch.</p>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <button onclick="MedFlowEmergencyView.openEmergencyModal()" class="px-5 py-3 rounded-2xl bg-white text-red-700 hover:bg-red-50 font-black text-xs shadow-xl transition-all hover:scale-105 flex items-center gap-2">
              <i class="fa-solid fa-plus-circle text-base"></i> Register Emergency Case
            </button>
          </div>
        </div>

        <!-- 4 Metric Spotlight Cards -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div class="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between">
            <div>
              <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block">Active Emergencies</span>
              <span class="text-2xl font-black font-heading text-red-600 dark:text-red-400 mt-1 block">${activeCases.length}</span>
              <span class="text-[11px] text-red-600 font-semibold">${criticalCases.length} CRITICAL status</span>
            </div>
            <div class="w-12 h-12 rounded-2xl bg-red-100 dark:bg-red-950 text-red-600 dark:text-red-300 flex items-center justify-center text-xl">
              <i class="fa-solid fa-truck-medical"></i>
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between">
            <div>
              <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block">Available Beds</span>
              <span class="text-2xl font-black font-heading text-emerald-600 dark:text-emerald-400 mt-1 block">${availableBeds}</span>
              <span class="text-[11px] text-emerald-600 font-semibold"><i class="fa-solid fa-bed"></i> Intake ready</span>
            </div>
            <div class="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-300 flex items-center justify-center text-xl">
              <i class="fa-solid fa-bed"></i>
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between">
            <div>
              <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block">ER Doctors Ready</span>
              <span class="text-2xl font-black font-heading text-sky-600 dark:text-sky-400 mt-1 block">${erDoctors}</span>
              <span class="text-[11px] text-sky-600 font-semibold"><i class="fa-solid fa-user-doctor"></i> On duty</span>
            </div>
            <div class="w-12 h-12 rounded-2xl bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-300 flex items-center justify-center text-xl">
              <i class="fa-solid fa-user-doctor"></i>
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between">
            <div>
              <span class="text-xs font-bold text-slate-400 uppercase tracking-wider block">Avg Response Time</span>
              <span class="text-2xl font-black font-heading text-amber-500 mt-1 block">4.2 min</span>
              <span class="text-[11px] text-amber-600 font-semibold"><i class="fa-solid fa-stopwatch"></i> Triage to bed</span>
            </div>
            <div class="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-300 flex items-center justify-center text-xl">
              <i class="fa-solid fa-bolt"></i>
            </div>
          </div>

        </div>

        <!-- Active Emergency Workflow Visualizer & Case Cards -->
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-lg font-bold font-heading text-slate-900 dark:text-white flex items-center gap-2">
              <i class="fa-solid fa-list-check text-red-500"></i> Active Trauma & Emergency Cases
            </h3>
            <span class="text-xs text-slate-400 font-medium">Click any case to advance workflow stage</span>
          </div>

          <div class="grid lg:grid-cols-2 gap-4">
            ${activeCases.map(e => `
              <div class="p-5 rounded-3xl bg-white dark:bg-slate-800 border-2 ${e.priority === 'CRITICAL' ? 'border-red-500 dark:border-red-600' : 'border-slate-200 dark:border-slate-700'} shadow-md space-y-4">
                
                <!-- Case Top Info Bar -->
                <div class="flex items-start justify-between gap-3">
                  <div>
                    <div class="flex items-center gap-2">
                      <span class="text-base font-black text-slate-900 dark:text-white">${e.emergencyNum} — ${e.patientName}</span>
                      <span class="px-2.5 py-0.5 rounded-full text-[10px] uppercase ${e.priority === 'CRITICAL' ? 'badge-critical pulse-emergency' : 'badge-high'}">${e.priority}</span>
                    </div>
                    <div class="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Age: <strong>${e.age}y</strong> | Gender: <strong>${e.gender}</strong> | Arrival: <strong>${e.arrivalTime} (${e.arrivalMethod})</strong>
                    </div>
                  </div>

                  <div class="text-right">
                    <span class="text-[10px] font-bold uppercase text-slate-400 block">Bed Assigned</span>
                    <span class="text-xs font-bold ${e.bedId ? 'text-sky-600 dark:text-sky-400' : 'text-amber-500'}">
                      ${e.bedId ? e.bedId.toUpperCase() : 'Pending'}
                    </span>
                  </div>
                </div>

                <!-- Symptoms & Vitals -->
                <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-700/50 text-xs space-y-1">
                  <div><strong class="text-slate-700 dark:text-slate-200">Symptoms:</strong> <span class="text-slate-600 dark:text-slate-300">${e.symptoms}</span></div>
                  <div class="flex flex-wrap gap-3 text-[11px] font-mono font-medium text-slate-600 dark:text-slate-300 pt-1">
                    <span><i class="fa-solid fa-heart-pulse text-red-500 mr-1"></i> HR: <strong>${e.vitals?.hr || 80}</strong></span>
                    <span><i class="fa-solid fa-stethoscope text-sky-500 mr-1"></i> BP: <strong>${e.vitals?.bp || '120/80'}</strong></span>
                    <span><i class="fa-solid fa-lungs text-teal-500 mr-1"></i> SpO2: <strong>${e.vitals?.o2 || 98}%</strong></span>
                    <span><i class="fa-solid fa-temperature-three-quarters text-amber-500 mr-1"></i> Temp: <strong>${e.vitals?.temp || 37.0}°C</strong></span>
                  </div>
                </div>

                <!-- Visual Workflow Stage Progress Bar -->
                <div>
                  <div class="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex justify-between">
                    <span>Workflow Stage</span>
                    <span class="text-sky-600 dark:text-sky-400">${e.stage}</span>
                  </div>

                  <div class="grid grid-cols-6 gap-1 text-[9px] font-bold text-center">
                    ${['Arrival', 'Triage', 'Doctor', 'Bed', 'Treatment', 'Discharge'].map((st, idx) => {
                      const stages = ['Arrival', 'Triage Assessment', 'Doctor Assignment', 'Bed Assignment', 'Treatment', 'Observation', 'Discharge'];
                      const isCurrent = e.stage.includes(st) || (st === 'Triage' && e.stage.includes('Triage')) || (st === 'Doctor' && e.stage.includes('Doctor')) || (st === 'Bed' && e.stage.includes('Bed'));
                      return `
                        <div onclick="MedFlowEmergencyDashView.updateStage('${e.id}', '${st}')" class="p-1.5 rounded-lg cursor-pointer transition-colors ${
                          isCurrent ? 'bg-sky-600 text-white font-extrabold shadow-sm' : 'bg-slate-100 dark:bg-slate-700 text-slate-400 hover:bg-slate-200'
                        }">
                          ${st}
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>

                <!-- Action Footer -->
                <div class="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-700 text-xs">
                  <div class="text-[11px] text-slate-400">Physician: <strong class="text-slate-700 dark:text-slate-200">${e.assignedDoc}</strong></div>
                  
                  <div class="flex items-center gap-2">
                    ${!e.bedId ? `
                      <button onclick="MedFlowBedView.openAssignBedModal('${e.patientId}', '${e.patientName}')" class="px-3 py-1.5 bg-sky-600 text-white font-bold text-xs rounded-xl hover:bg-sky-700">
                        Assign Bed
                      </button>
                    ` : ''}
                    <button onclick="MedFlowEmergencyDashView.updateStage('${e.id}', 'Discharge')" class="px-3 py-1.5 bg-emerald-600 text-white font-bold text-xs rounded-xl hover:bg-emerald-700">
                      Discharge / Complete
                    </button>
                  </div>
                </div>

              </div>
            `).join('')}
          </div>
        </div>

      </div>
    `;
  },

  updateStage(id, stage) {
    medflowState.updateEmergencyStage(id, stage);
    MedFlowToast.show({ title: 'Emergency Workflow Updated', message: `Case moved to stage: ${stage}`, type: 'info' });
    MedFlowApp.renderCurrentView();
  }
};

window.MedFlowEmergencyView = {
  openEmergencyModal() {
    const doctors = medflowState.data.doctors || [];

    MedFlowModal.open({
      title: `<i class="fa-solid fa-truck-medical text-red-500"></i> Emergency Patient Registration`,
      body: `
        <form id="emergency-reg-form" onsubmit="MedFlowEmergencyView.saveEmergency(event)" class="space-y-4 text-xs">
          <div class="grid sm:grid-cols-3 gap-3">
            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Patient Full Name</label>
              <input type="text" id="emg-name" required value="Robert Vance" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold" />
            </div>
            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Age</label>
              <input type="number" id="emg-age" required value="52" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold" />
            </div>
            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Gender</label>
              <select id="emg-gender" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold">
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>
          </div>

          <div class="grid sm:grid-cols-2 gap-3">
            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Arrival Method</label>
              <select id="emg-method" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold">
                <option value="Ambulance">Ambulance</option>
                <option value="Walk-in">Walk-in</option>
                <option value="Police">Police</option>
                <option value="Referral">Referral</option>
              </select>
            </div>

            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Assigned ER Doctor</label>
              <select id="emg-doc" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold">
                ${doctors.map(d => `<option value="${d.name}">${d.name} (${d.deptName})</option>`).join('')}
              </select>
            </div>
          </div>

          <div>
            <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Triage Priority</label>
            <select id="emg-priority" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-bold text-red-600">
              <option value="CRITICAL">CRITICAL (Immediate Attention)</option>
              <option value="HIGH">HIGH (Urgent Attention)</option>
              <option value="MEDIUM">MEDIUM (Prompt Attention)</option>
              <option value="LOW">LOW (Standard)</option>
            </select>
          </div>

          <div>
            <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Symptoms & Injuries</label>
            <textarea id="emg-symptoms" rows="2" required placeholder="Description of symptoms..." class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs">Severe head trauma, confusion following vehicular accident.</textarea>
          </div>

          <div class="pt-4 flex justify-end gap-3 border-t border-slate-200 dark:border-slate-700">
            <button type="button" onclick="MedFlowModal.close()" class="px-4 py-2 text-xs font-semibold text-slate-500">Cancel</button>
            <button type="submit" class="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-red-600/30">
              Register Emergency
            </button>
          </div>
        </form>
      `
    });
  },

  saveEmergency(e) {
    e.preventDefault();
    const name = document.getElementById('emg-name').value;
    const age = parseInt(document.getElementById('emg-age').value) || 40;
    const gender = document.getElementById('emg-gender').value;
    const arrivalMethod = document.getElementById('emg-method').value;
    const assignedDoc = document.getElementById('emg-doc').value;
    const priority = document.getElementById('emg-priority').value;
    const symptoms = document.getElementById('emg-symptoms').value;

    medflowState.registerEmergency({
      patientName: name,
      age,
      gender,
      arrivalMethod,
      assignedDoc,
      priority,
      symptoms
    });

    MedFlowModal.close();
    MedFlowApp.renderCurrentView();
  }
};
