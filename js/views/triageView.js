/**
 * MedFlow Interactive Triage System View
 */

window.MedFlowTriageView = {
  render() {
    return `
      <div class="space-y-6 max-w-4xl mx-auto">
        
        <!-- Header Banner -->
        <div class="p-6 rounded-3xl bg-gradient-to-r from-red-800 to-rose-950 text-white shadow-xl flex items-center justify-between">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-red-200 text-xs font-bold mb-2">
              <i class="fa-solid fa-notes-medical"></i> Clinical Assessment Engine
            </div>
            <h1 class="text-2xl sm:text-3xl font-black font-heading">Interactive Triage Priority Calculator</h1>
            <p class="text-xs sm:text-sm text-red-100 mt-1">Input patient vitals and symptoms to compute triage urgency level.</p>
          </div>
          <div class="hidden sm:block text-4xl text-red-300 opacity-60">
            <i class="fa-solid fa-calculator"></i>
          </div>
        </div>

        <!-- Clinical Disclaimer Callout -->
        <div class="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs font-medium flex items-start gap-3 shadow-sm">
          <i class="fa-solid fa-shield-cat text-amber-600 text-lg flex-shrink-0 mt-0.5"></i>
          <div>
            <strong class="font-bold">Software Demonstration Disclaimer:</strong> This triage calculator is designed strictly for workflow simulation purposes within this application. It does not replace real clinical judgement or medical device measurements.
          </div>
        </div>

        <!-- Interactive Calculator Form -->
        <div class="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
          
          <div class="border-b border-slate-200 dark:border-slate-700 pb-3">
            <h3 class="text-lg font-bold font-heading text-slate-900 dark:text-white">Patient Vitals Entry</h3>
            <p class="text-xs text-slate-400">Enter physiological parameters for automatic classification</p>
          </div>

          <form id="triage-calculator-form" oninput="MedFlowTriageView.calculateTriageScore()" onsubmit="MedFlowTriageView.handleSubmitEmergency(event)" class="space-y-6">
            
            <!-- Patient Identifiers -->
            <div class="grid sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Patient Name</label>
                <input type="text" id="triage-patient-name" required value="Emergency Intake Patient" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold" />
              </div>
              <div>
                <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Age</label>
                <input type="number" id="triage-patient-age" required value="45" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold" />
              </div>
              <div>
                <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Gender</label>
                <select id="triage-patient-gender" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold">
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <!-- Vitals Grid Inputs -->
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Heart Rate (BPM)</label>
                <input type="number" id="triage-hr" value="135" min="30" max="220" required class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-100" />
                <span class="text-[10px] text-slate-400">Normal: 60 - 100 bpm</span>
              </div>

              <div>
                <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Blood Pressure (mmHg)</label>
                <input type="text" id="triage-bp" value="185/110" required placeholder="120/80" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-100" />
                <span class="text-[10px] text-slate-400">Normal: 120/80</span>
              </div>

              <div>
                <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Oxygen Level (SpO2 %)</label>
                <input type="number" id="triage-o2" value="88" min="50" max="100" required class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-100" />
                <span class="text-[10px] text-slate-400">Normal: 95 - 100%</span>
              </div>

              <div>
                <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Body Temp (°C)</label>
                <input type="number" step="0.1" id="triage-temp" value="37.8" required class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-100" />
                <span class="text-[10px] text-slate-400">Normal: 36.5 - 37.5°C</span>
              </div>

              <div>
                <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Resp Rate (/min)</label>
                <input type="number" id="triage-rr" value="28" min="8" max="60" required class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-100" />
                <span class="text-[10px] text-slate-400">Normal: 12 - 20 bpm</span>
              </div>

              <div>
                <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Consciousness Level (GCS)</label>
                <select id="triage-gcs" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-bold text-slate-800 dark:text-slate-100">
                  <option value="Alert">Alert (GCS 15)</option>
                  <option value="Voice">Responds to Voice (GCS 12-14)</option>
                  <option value="Pain">Responds to Pain (GCS 9-11)</option>
                  <option value="Unresponsive">Unresponsive (GCS < 8)</option>
                </select>
              </div>
            </div>

            <!-- Chief Symptoms -->
            <div class="text-xs">
              <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Symptoms & Injuries</label>
              <textarea id="triage-symptoms" rows="2" required placeholder="Describe chief complaint..." class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs text-slate-800 dark:text-slate-100">Acute crushing chest pain, dyspnea, severe diaphoresis.</textarea>
            </div>

            <!-- Live Calculated Score Output Spotlight -->
            <div id="triage-output-card" class="p-6 rounded-3xl bg-red-600 text-white shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors">
              <div>
                <span class="text-xs font-bold uppercase tracking-widest text-white/80">COMPUTED TRIAGE PRIORITY</span>
                <div id="triage-score-text" class="text-3xl sm:text-4xl font-black font-heading mt-1">CRITICAL</div>
                <p id="triage-recommendation" class="text-xs text-white/90 mt-1">Immediate life-saving clinical attention required. Transfer to Trauma Room 1.</p>
              </div>

              <button type="submit" class="px-6 py-3.5 bg-white text-red-700 hover:bg-red-50 font-black text-xs rounded-2xl shadow-lg transition-all hover:scale-105 flex items-center gap-2">
                <i class="fa-solid fa-truck-medical text-base"></i> Send to Emergency Queue
              </button>
            </div>

          </form>
        </div>

      </div>
    `;
  },

  onMounted() {
    this.calculateTriageScore();
  },

  calculateTriageScore() {
    const hr = parseInt(document.getElementById('triage-hr')?.value) || 80;
    const o2 = parseInt(document.getElementById('triage-o2')?.value) || 98;
    const temp = parseFloat(document.getElementById('triage-temp')?.value) || 37.0;
    const gcs = document.getElementById('triage-gcs')?.value || 'Alert';
    const symptoms = (document.getElementById('triage-symptoms')?.value || '').toLowerCase();

    let priority = 'LOW';
    let recommendation = 'Non-urgent case. Standard queue time appropriate.';
    let cardBg = 'bg-emerald-600 text-white';

    const isChestPain = symptoms.includes('chest pain') || symptoms.includes('stroke') || symptoms.includes('unconscious') || symptoms.includes('trauma');

    if (o2 < 90 || hr > 130 || gcs === 'Unresponsive' || isChestPain) {
      priority = 'CRITICAL';
      recommendation = 'Immediate life-saving clinical attention required. Immediate ER bed assignment.';
      cardBg = 'bg-red-600 text-white pulse-emergency';
    } else if (o2 < 95 || hr > 110 || temp > 38.5 || gcs === 'Pain' || gcs === 'Voice') {
      priority = 'HIGH';
      recommendation = 'Urgent medical attention needed within 15 minutes.';
      cardBg = 'bg-amber-600 text-white';
    } else if (temp > 37.8 || hr > 95) {
      priority = 'MEDIUM';
      recommendation = 'Prompt attention required. Moderate priority queue.';
      cardBg = 'bg-blue-600 text-white';
    }

    const outputCard = document.getElementById('triage-output-card');
    const scoreText = document.getElementById('triage-score-text');
    const recText = document.getElementById('triage-recommendation');

    if (outputCard && scoreText && recText) {
      outputCard.className = `p-6 rounded-3xl ${cardBg} shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors`;
      scoreText.textContent = priority;
      recText.textContent = recommendation;
    }
  },

  handleSubmitEmergency(e) {
    e.preventDefault();
    const name = document.getElementById('triage-patient-name').value;
    const age = parseInt(document.getElementById('triage-patient-age').value) || 40;
    const gender = document.getElementById('triage-patient-gender').value;
    const symptoms = document.getElementById('triage-symptoms').value;
    const priority = document.getElementById('triage-score-text').textContent;

    const vitals = {
      hr: parseInt(document.getElementById('triage-hr').value) || 80,
      bp: document.getElementById('triage-bp').value || '120/80',
      o2: parseInt(document.getElementById('triage-o2').value) || 98,
      temp: parseFloat(document.getElementById('triage-temp').value) || 37.0,
      rr: parseInt(document.getElementById('triage-rr').value) || 16,
      gcs: document.getElementById('triage-gcs').value
    };

    const emg = medflowState.registerEmergency({
      patientName: name,
      age,
      gender,
      symptoms,
      priority,
      vitals,
      arrivalMethod: 'Ambulance'
    });

    MedFlowToast.show({
      title: 'Emergency Intake Registered',
      message: `${emg.emergencyNum} (${name}) registered with ${priority} priority.`,
      type: 'emergency'
    });

    MedFlowApp.navigate('emergency');
  }
};
