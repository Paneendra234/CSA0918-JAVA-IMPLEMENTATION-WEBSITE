/**
 * MedFlow Doctor Consultation Workspace Component
 */

window.MedFlowConsultationView = {
  openConsultationModal(tokenId) {
    const token = (medflowState.data.tokens || []).find(t => t.id === tokenId);
    if (!token) return;

    const patient = (medflowState.data.patients || []).find(p => p.id === token.patientId) || {
      id: token.patientId,
      name: token.patientName,
      age: 35,
      gender: 'Male',
      bloodGroup: 'O+',
      allergies: 'None',
      history: 'None reported'
    };

    const doc = medflowState.data.currentUser || { name: 'Dr. Arun Kumar', docId: 'doc1' };

    MedFlowModal.open({
      title: `<i class="fa-solid fa-stethoscope text-sky-500"></i> Doctor Consultation — Token ${token.tokenNum}`,
      maxWidth: 'max-w-4xl',
      body: `
        <div class="space-y-6">
          
          <!-- Patient Summary Banner -->
          <div class="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div>
              <span class="text-[10px] font-bold text-sky-600 uppercase tracking-widest block">PATIENT RECORD</span>
              <h3 class="text-base font-extrabold text-slate-900 dark:text-white">${patient.name} (${patient.id})</h3>
              <span class="text-slate-600 dark:text-slate-300">Age: <strong>${patient.age} yrs</strong> | Gender: <strong>${patient.gender}</strong> | Blood: <strong class="text-red-500">${patient.bloodGroup}</strong></span>
            </div>

            <div class="space-y-0.5 text-right">
              <div><span class="text-slate-400">Allergies:</span> <span class="font-bold text-red-500">${patient.allergies}</span></div>
              <div><span class="text-slate-400">Medical History:</span> <span class="font-semibold text-slate-700 dark:text-slate-200">${patient.history}</span></div>
            </div>
          </div>

          <form id="consultation-form" onsubmit="MedFlowConsultationView.saveConsultation(event, '${token.id}', '${patient.id}', '${doc.docId || 'doc1'}')">
            
            <!-- Vitals Grid -->
            <div>
              <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Vital Signs Check</h4>
              <div class="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
                <div>
                  <label class="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">Heart Rate (bpm)</label>
                  <input type="number" id="vitals-hr" value="78" class="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-bold" />
                </div>
                <div>
                  <label class="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">Blood Pressure</label>
                  <input type="text" id="vitals-bp" value="120/80" class="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-bold" />
                </div>
                <div>
                  <label class="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">O2 Saturation (%)</label>
                  <input type="number" id="vitals-o2" value="98" class="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-bold" />
                </div>
                <div>
                  <label class="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">Temp (°C)</label>
                  <input type="number" step="0.1" id="vitals-temp" value="37.0" class="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-bold" />
                </div>
                <div>
                  <label class="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">Resp Rate (/min)</label>
                  <input type="number" id="vitals-rr" value="16" class="w-full p-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-bold" />
                </div>
              </div>
            </div>

            <!-- Chief Complaint & Diagnosis -->
            <div class="grid sm:grid-cols-2 gap-4 mt-4 text-xs">
              <div>
                <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Chief Complaint</label>
                <textarea id="consult-complaint" rows="2" required placeholder="Patient reports..." class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs text-slate-800 dark:text-slate-100">Fever, cough, and throat irritation for 2 days.</textarea>
              </div>

              <div>
                <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Clinical Diagnosis</label>
                <textarea id="consult-diagnosis" rows="2" required placeholder="Diagnosis findings..." class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-100">Acute Viral Upper Respiratory Infection</textarea>
              </div>
            </div>

            <!-- Interactive Prescription Builder -->
            <div class="mt-4 space-y-2">
              <div class="flex items-center justify-between">
                <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Prescription Medications</h4>
                <button type="button" onclick="MedFlowConsultationView.addPrescriptionRow()" class="text-xs text-sky-600 font-bold hover:underline">
                  + Add Medication
                </button>
              </div>

              <div id="prescription-rows-container" class="space-y-2">
                <div class="prescription-row grid grid-cols-12 gap-2 text-xs">
                  <input type="text" placeholder="Medication Name" value="Paracetamol 500mg" class="col-span-5 p-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs" />
                  <input type="text" placeholder="Dosage & Frequency" value="1 tablet 3x daily" class="col-span-4 p-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs" />
                  <input type="text" placeholder="Duration" value="5 days" class="col-span-2 p-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs" />
                  <button type="button" onclick="this.closest('.prescription-row').remove()" class="col-span-1 text-slate-400 hover:text-red-500"><i class="fa-solid fa-trash"></i></button>
                </div>
              </div>
            </div>

            <!-- Lab Orders & Notes -->
            <div class="grid sm:grid-cols-2 gap-4 mt-4 text-xs">
              <div>
                <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Request Lab Tests</label>
                <input type="text" id="consult-lab" value="Complete Blood Count (CBC)" placeholder="e.g. CBC, Lipid Profile, Chest X-Ray" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs" />
              </div>

              <div>
                <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Follow-Up Date</label>
                <input type="date" id="consult-followup" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold" />
              </div>
            </div>

            <div class="mt-4">
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1 text-xs">Doctor Advice & Clinical Notes</label>
              <textarea id="consult-notes" rows="2" placeholder="Rest advice, dietary restrictions..." class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs">Drink plenty of fluids. Rest for 3 days. Return if fever persists > 102F.</textarea>
            </div>

            <div class="pt-4 flex items-center justify-end gap-3 border-t border-slate-200 dark:border-slate-700 mt-6">
              <button type="button" onclick="MedFlowModal.close()" class="px-4 py-2 text-xs font-semibold text-slate-500 hover:text-slate-700">Cancel</button>
              <button type="submit" class="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-emerald-600/30 flex items-center gap-2">
                <i class="fa-solid fa-circle-check"></i> Complete Visit & Generate Prescription
              </button>
            </div>

          </form>
        </div>
      `
    });
  },

  addPrescriptionRow() {
    const container = document.getElementById('prescription-rows-container');
    if (!container) return;

    const row = document.createElement('div');
    row.className = 'prescription-row grid grid-cols-12 gap-2 text-xs';
    row.innerHTML = `
      <input type="text" placeholder="Medication Name" class="col-span-5 p-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs" />
      <input type="text" placeholder="Dosage & Frequency" class="col-span-4 p-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs" />
      <input type="text" placeholder="Duration" class="col-span-2 p-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs" />
      <button type="button" onclick="this.closest('.prescription-row').remove()" class="col-span-1 text-slate-400 hover:text-red-500"><i class="fa-solid fa-trash"></i></button>
    `;
    container.appendChild(row);
  },

  saveConsultation(e, tokenId, patientId, docId) {
    e.preventDefault();

    const chiefComplaint = document.getElementById('consult-complaint').value;
    const diagnosis = document.getElementById('consult-diagnosis').value;
    const labStr = document.getElementById('consult-lab').value;
    const labTests = labStr ? labStr.split(',').map(s => s.trim()) : [];
    const followUpDate = document.getElementById('consult-followup').value;
    const doctorNotes = document.getElementById('consult-notes').value;

    const vitals = {
      hr: parseInt(document.getElementById('vitals-hr').value) || 75,
      bp: document.getElementById('vitals-bp').value || '120/80',
      o2: parseInt(document.getElementById('vitals-o2').value) || 98,
      temp: parseFloat(document.getElementById('vitals-temp').value) || 37.0,
      rr: parseInt(document.getElementById('vitals-rr').value) || 16
    };

    // Gather prescription rows
    const rxRows = document.querySelectorAll('.prescription-row');
    const prescription = [];
    rxRows.forEach(row => {
      const inputs = row.querySelectorAll('input');
      if (inputs[0]?.value) {
        prescription.push({
          medication: inputs[0].value,
          dosage: inputs[1]?.value || '1 tablet daily',
          duration: inputs[2]?.value || '5 days'
        });
      }
    });

    const consultation = medflowState.completeConsultation({
      tokenId,
      patientId,
      docId,
      chiefComplaint,
      diagnosis,
      vitals,
      prescription,
      labTests,
      doctorNotes,
      followUpDate
    });

    MedFlowModal.close();

    // Trigger celebration confetti
    if (window.confetti) {
      window.confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
    }

    MedFlowToast.show({
      title: 'Consultation Completed!',
      message: `Prescription saved for patient. Token updated to Completed.`,
      type: 'success'
    });

    MedFlowApp.renderCurrentView();
  }
};
