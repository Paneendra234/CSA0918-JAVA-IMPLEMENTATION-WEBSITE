/**
 * MedFlow Smart Token & Queue Management Module
 */

window.MedFlowTokenView = {
  activeDeptId: 'dept1',

  render(state) {
    const depts = state.departments || [];
    const tokens = state.tokens || [];

    const activeDept = depts.find(d => d.id === this.activeDeptId) || depts[0];
    const deptTokens = tokens.filter(t => t.deptId === activeDept.id);

    const inConsultToken = deptTokens.find(t => t.status === 'In Consultation' || t.status === 'Called');
    const waitingTokens = deptTokens.filter(t => t.status === 'Waiting');
    const completedTokens = deptTokens.filter(t => t.status === 'Completed');

    return `
      <div class="space-y-6">
        
        <!-- Header Banner -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-sky-800 to-med-950 text-white shadow-xl">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-sky-200 text-xs font-bold mb-2">
              <i class="fa-solid fa-ticket"></i> Intelligent Token & Queue Engine
            </div>
            <h1 class="text-2xl sm:text-3xl font-black font-heading">Smart Token Queue Control Center</h1>
            <p class="text-xs sm:text-sm text-slate-200 mt-1">Manage live department queues, call next tokens, prioritize critical cases, and print digital vouchers.</p>
          </div>

          <div class="flex items-center gap-3">
            <button onclick="MedFlowTokenView.openTokenGenModal()" class="px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-extrabold text-xs shadow-lg shadow-sky-500/20 transition-all flex items-center gap-2">
              <i class="fa-solid fa-plus-circle text-base"></i> Issue Queue Token
            </button>
          </div>
        </div>

        <!-- Department Queue Tabs -->
        <div class="flex items-center gap-2 overflow-x-auto pb-2">
          ${depts.map(d => `
            <button onclick="MedFlowTokenView.selectDept('${d.id}')" class="px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex-shrink-0 flex items-center gap-2 ${
              this.activeDeptId === d.id 
                ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/30' 
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
            }">
              <i class="fa-solid ${d.icon || 'fa-hospital'}"></i>
              <span>${d.name}</span>
              <span class="px-2 py-0.5 rounded-full text-[10px] ${this.activeDeptId === d.id ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}">${d.queueCount || 0}</span>
            </button>
          `).join('')}
        </div>

        <!-- Spotlight Active Department Queue Control Board -->
        <div class="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
          
          <!-- Board Top Bar -->
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-700 pb-4">
            <div>
              <span class="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-widest block">${activeDept.name} Department</span>
              <h2 class="text-2xl font-black font-heading text-slate-900 dark:text-white">Active Queue Dashboard — Room ${activeDept.room}</h2>
            </div>

            <!-- Main Queue Control Actions -->
            <div class="flex flex-wrap items-center gap-2">
              <button onclick="MedFlowTokenView.callNext('${activeDept.id}')" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-md flex items-center gap-1.5">
                <i class="fa-solid fa-bullhorn"></i> Call Next Token
              </button>
              <button onclick="MedFlowTokenView.holdQueue('${activeDept.id}')" class="px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-md">
                <i class="fa-solid fa-pause"></i> Hold Queue
              </button>
            </div>
          </div>

          <!-- 3 Queue Status Columns (Now Serving, Next Up, Queue Metrics) -->
          <div class="grid lg:grid-cols-3 gap-6">
            
            <!-- Card 1: Currently Called Token -->
            <div class="p-6 rounded-3xl bg-gradient-to-tr from-sky-600 to-med-700 text-white shadow-xl space-y-3 relative overflow-hidden">
              <span class="text-[10px] font-extrabold uppercase tracking-widest bg-white/20 px-2.5 py-0.5 rounded-full inline-block">NOW SERVING IN ROOM</span>
              
              <div class="py-2">
                <div class="text-5xl font-black font-heading tracking-wider">
                  ${inConsultToken ? inConsultToken.tokenNum : '---'}
                </div>
                <div class="text-xs font-bold text-sky-100 mt-1">
                  ${inConsultToken ? inConsultToken.patientName : 'No active patient in room'}
                </div>
              </div>

              <div class="text-xs border-t border-white/20 pt-2 flex items-center justify-between">
                <span>Priority: <strong>${inConsultToken ? inConsultToken.priority : 'N/A'}</strong></span>
                ${inConsultToken ? `
                  <button onclick="MedFlowTokenView.completeToken('${inConsultToken.id}')" class="px-3 py-1 bg-white text-sky-900 font-extrabold rounded-lg text-xs hover:bg-sky-50 shadow">
                    Complete Visit
                  </button>
                ` : ''}
              </div>
            </div>

            <!-- Card 2: Next Up Token -->
            <div class="p-6 rounded-3xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-700 space-y-3">
              <span class="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block">NEXT UP IN QUEUE</span>

              <div class="py-2">
                <div class="text-4xl font-black font-heading text-slate-900 dark:text-white tracking-wider">
                  ${waitingTokens[0] ? waitingTokens[0].tokenNum : '---'}
                </div>
                <div class="text-xs font-bold text-slate-700 dark:text-slate-200 mt-1">
                  ${waitingTokens[0] ? waitingTokens[0].patientName : 'No waiting patients'}
                </div>
              </div>

              <div class="text-xs border-t border-slate-200 dark:border-slate-700/60 pt-2 flex items-center justify-between">
                <span class="text-slate-400">Est. Wait: <strong class="text-amber-500">${waitingTokens[0] ? waitingTokens[0].estWaitMin : 0} min</strong></span>
                ${waitingTokens[0] ? `
                  <button onclick="MedFlowTokenView.skipToken('${waitingTokens[0].id}')" class="text-xs text-slate-500 hover:text-red-500 font-semibold">
                    Skip Token
                  </button>
                ` : ''}
              </div>
            </div>

            <!-- Card 3: Department Metrics -->
            <div class="p-6 rounded-3xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-700 space-y-3">
              <span class="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block">DEPARTMENT QUEUE STATS</span>

              <div class="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <span class="text-xs text-slate-400 block">Total Waiting</span>
                  <span class="text-2xl font-black font-heading text-amber-500">${waitingTokens.length}</span>
                </div>
                <div>
                  <span class="text-xs text-slate-400 block">Completed Today</span>
                  <span class="text-2xl font-black font-heading text-emerald-600">${completedTokens.length}</span>
                </div>
              </div>

              <div class="text-xs text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-700/60">
                Avg Consultation Duration: <strong class="text-slate-700 dark:text-slate-200">${activeDept.avgWaitMin} minutes</strong>
              </div>
            </div>

          </div>

          <!-- Full Waiting Queue List Table -->
          <div class="space-y-3 pt-2">
            <h4 class="text-sm font-bold font-heading text-slate-900 dark:text-white uppercase tracking-wider">
              Waiting Queue Patients (${waitingTokens.length})
            </h4>

            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs">
                <thead class="bg-slate-50 dark:bg-slate-700/60 text-slate-500 uppercase font-bold text-[11px] tracking-wider border-b border-slate-200 dark:border-slate-700">
                  <tr>
                    <th class="p-3">Pos</th>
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
                    <tr><td colspan="8" class="p-6 text-center text-slate-400">Queue is clear! No waiting patients.</td></tr>
                  ` : waitingTokens.map((t, i) => `
                    <tr class="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors">
                      <td class="p-3 font-bold text-slate-400">#${i + 1}</td>
                      <td class="p-3 font-black text-sky-600 dark:text-sky-400 text-sm">${t.tokenNum}</td>
                      <td class="p-3 font-bold text-slate-800 dark:text-slate-200">${this.escape(t.patientName)}</td>
                      <td class="p-3 text-slate-600 dark:text-slate-300">${t.visitType}</td>
                      <td class="p-3">
                        <span class="px-2 py-0.5 rounded-full text-[10px] uppercase ${t.priority === 'Emergency' ? 'badge-critical' : t.priority === 'Senior Citizen' ? 'badge-high' : 'badge-low'}">${t.priority}</span>
                      </td>
                      <td class="p-3"><span class="px-2 py-0.5 rounded-full text-[10px] font-bold badge-waiting">${t.status}</span></td>
                      <td class="p-3 font-medium text-amber-600">${t.estWaitMin} mins</td>
                      <td class="p-3 text-right space-x-1">
                        <button onclick="MedFlowTokenView.openTokenCardModalById('${t.id}')" class="p-1.5 rounded-lg bg-sky-50 dark:bg-sky-950 text-sky-600 hover:bg-sky-100 text-xs font-bold" title="Print Token Voucher">
                          <i class="fa-solid fa-print"></i>
                        </button>
                        <button onclick="MedFlowTokenView.skipToken('${t.id}')" class="p-1.5 rounded-lg text-slate-400 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs" title="Skip">
                          <i class="fa-solid fa-forward-step"></i>
                        </button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>
    `;
  },

  selectDept(deptId) {
    this.activeDeptId = deptId;
    MedFlowApp.renderCurrentView();
  },

  callNext(deptId) {
    const nextToken = medflowState.callNextToken(deptId);
    if (nextToken) {
      MedFlowToast.show({ title: 'Token Called', message: `Token ${nextToken.tokenNum} (${nextToken.patientName}) called to consultation room.`, type: 'token' });
    } else {
      MedFlowToast.show({ title: 'Queue Empty', message: 'No waiting tokens in this queue.', type: 'info' });
    }
    MedFlowApp.renderCurrentView();
  },

  holdQueue(deptId) {
    MedFlowToast.show({ title: 'Queue Paused', message: `Queue processing paused for this department.`, type: 'warning' });
  },

  skipToken(tokenId) {
    medflowState.updateTokenStatus(tokenId, 'Skipped');
    MedFlowToast.show({ title: 'Token Skipped', message: `Token moved to skipped status.`, type: 'info' });
    MedFlowApp.renderCurrentView();
  },

  completeToken(tokenId) {
    medflowState.updateTokenStatus(tokenId, 'Completed');
    MedFlowToast.show({ title: 'Token Completed', message: `Token visit marked complete.`, type: 'success' });
    MedFlowApp.renderCurrentView();
  },

  openTokenGenModal(presetPatientId = '') {
    const patients = medflowState.data.patients || [];
    const depts = medflowState.data.departments || [];
    const doctors = medflowState.data.doctors || [];

    MedFlowModal.open({
      title: `<i class="fa-solid fa-ticket text-sky-500"></i> Generate Digital Queue Token`,
      body: `
        <form id="token-gen-form" onsubmit="MedFlowTokenView.handleTokenGenSubmit(event)" class="space-y-4 text-xs">
          <div>
            <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Select Patient</label>
            <select id="tgen-patient" required class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold">
              <option value="">-- Select Patient --</option>
              ${patients.map(p => `<option value="${p.id}" ${p.id === presetPatientId ? 'selected' : ''}>${p.name} (${p.id}) - ${p.phone}</option>`).join('')}
            </select>
          </div>

          <div>
            <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Department</label>
            <select id="tgen-dept" required class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold">
              ${depts.map(d => `<option value="${d.id}">${d.name} (Room ${d.room})</option>`).join('')}
            </select>
          </div>

          <div>
            <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Assigned Physician (Optional)</label>
            <select id="tgen-doc" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold">
              <option value="">-- Any Available Physician --</option>
              ${doctors.map(d => `<option value="${d.id}">${d.name} (${d.deptName})</option>`).join('')}
            </select>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Visit Type</label>
              <select id="tgen-type" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold">
                <option value="New Consultation">New Consultation</option>
                <option value="Follow-up">Follow-up</option>
                <option value="Diagnostic">Diagnostic</option>
                <option value="Pharmacy">Pharmacy</option>
              </select>
            </div>

            <div>
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Priority Rule</label>
              <select id="tgen-priority" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold">
                <option value="Normal">Normal</option>
                <option value="Senior Citizen">Senior Citizen</option>
                <option value="Pregnant">Pregnant</option>
                <option value="Disabled">Disabled</option>
                <option value="Emergency">Emergency</option>
              </select>
            </div>
          </div>

          <div class="pt-4 flex justify-end gap-3 border-t border-slate-200 dark:border-slate-700">
            <button type="button" onclick="MedFlowModal.close()" class="px-4 py-2 text-xs font-semibold text-slate-500">Cancel</button>
            <button type="submit" class="px-6 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-sky-600/30">
              Generate & Print Token
            </button>
          </div>
        </form>
      `
    });
  },

  handleTokenGenSubmit(e) {
    e.preventDefault();
    const patientId = document.getElementById('tgen-patient').value;
    const deptId = document.getElementById('tgen-dept').value;
    const docId = document.getElementById('tgen-doc').value;
    const visitType = document.getElementById('tgen-type').value;
    const priority = document.getElementById('tgen-priority').value;

    const token = medflowState.generateToken({ patientId, deptId, docId, visitType, priority });
    MedFlowModal.close();

    if (token) {
      this.openTokenCardModal(token);
    }
  },

  openTokenCardModalById(tokenId) {
    const token = (medflowState.data.tokens || []).find(t => t.id === tokenId);
    if (token) this.openTokenCardModal(token);
  },

  openTokenCardModal(token) {
    MedFlowModal.open({
      title: `<i class="fa-solid fa-ticket text-sky-500"></i> Digital Token Voucher`,
      maxWidth: 'max-w-md',
      body: `
        <div class="digital-token-ticket p-6 rounded-3xl space-y-4 text-center">
          <div class="text-xs font-bold text-sky-600 dark:text-sky-400 border-b border-sky-200 dark:border-sky-800 pb-2">
            MedFlow Hospital Queue System
          </div>

          <div>
            <span class="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">TOKEN NUMBER</span>
            <span class="text-6xl font-black font-heading text-sky-600 dark:text-sky-400 tracking-wider">${token.tokenNum}</span>
          </div>

          <div class="space-y-1 text-xs text-slate-700 dark:text-slate-200">
            <div class="font-extrabold text-sm">${token.patientName}</div>
            <div>Department: <strong>${token.deptName}</strong></div>
            <div>Doctor: <strong>${token.docName}</strong></div>
            <div>Priority: <strong>${token.priority}</strong></div>
            <div>Estimated Wait: <strong class="text-amber-500">${token.estWaitMin} mins</strong></div>
          </div>

          <div class="pt-3 border-t border-slate-200 dark:border-slate-700 text-[10px] text-slate-400">
            Issued at ${token.generatedAt} | MedFlow Intelligent Platform
          </div>
        </div>
      `,
      footer: `
        <button onclick="window.print()" class="px-4 py-2 bg-sky-600 text-white font-bold text-xs rounded-xl hover:bg-sky-700 shadow">
          <i class="fa-solid fa-print mr-1"></i> Print Token Ticket
        </button>
        <button onclick="MedFlowModal.close()" class="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl">
          Done
        </button>
      `
    });
  },

  escape(str) {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, function(m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
    });
  }
};
