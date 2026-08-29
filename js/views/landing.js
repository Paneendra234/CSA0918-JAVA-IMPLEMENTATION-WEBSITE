/**
 * MedFlow Public Landing Page View
 */

window.MedFlowLandingView = {
  render() {
    return `
      <div class="-m-4 md:-m-6 lg:-m-8 bg-slate-900 text-white min-h-screen font-sans">
        
        <!-- Emergency Alert Hotline Banner -->
        <div class="bg-gradient-to-r from-red-600 via-rose-600 to-red-700 px-4 py-2 text-center text-xs sm:text-sm font-bold flex items-center justify-center gap-3 shadow-lg">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-white text-xs">
            <i class="fa-solid fa-phone-volume animate-pulse"></i> 24/7 EMERGENCY HOTLINE
          </span>
          <span>Call Ambulance & Trauma Response: <a href="tel:911" class="underline font-extrabold">+1 (800) 999-MEDFLOW</a></span>
          <button onclick="MedFlowApp.quickDemoLogin('emergency')" class="hidden sm:inline-block ml-4 px-3 py-1 bg-white text-red-700 rounded-lg text-xs font-black hover:bg-red-50 transition-colors">
            Emergency Portal <i class="fa-solid fa-arrow-right ml-1"></i>
          </button>
        </div>

        <!-- Hero Section -->
        <section class="relative pt-12 pb-20 lg:pt-20 lg:pb-32 overflow-hidden">
          <!-- Glow background accents -->
          <div class="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-500/15 blur-[140px] rounded-full pointer-events-none"></div>
          <div class="absolute top-1/3 right-10 w-[400px] h-[400px] bg-red-500/10 blur-[120px] rounded-full pointer-events-none"></div>

          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="grid lg:grid-cols-12 gap-12 items-center">
              
              <!-- Left Hero Text -->
              <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
                <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-semibold">
                  <i class="fa-solid fa-hospital"></i> Enterprise Healthcare Platform
                </div>

                <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight leading-tight">
                  Smart Hospital <br />
                  <span class="bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
                    Workflow & Queue Engine
                  </span>
                </h1>

                <p class="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                  Manage patients, digital token queues, doctor consultations, triage prioritization, and real-time emergency bed management from one unified, intelligent platform.
                </p>

                <!-- Action Buttons -->
                <div class="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                  <button onclick="MedFlowApp.navigate('auth')" class="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-sky-500 to-med-600 hover:from-sky-400 hover:to-med-500 text-white font-extrabold shadow-xl shadow-sky-500/25 transition-all hover:scale-105 flex items-center gap-2">
                    <span>Get Started</span> <i class="fa-solid fa-arrow-right"></i>
                  </button>

                  <button onclick="MedFlowApp.quickDemoLogin('emergency')" class="px-6 py-3.5 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-extrabold shadow-xl shadow-red-600/30 transition-all hover:scale-105 flex items-center gap-2 pulse-emergency">
                    <i class="fa-solid fa-truck-medical text-lg"></i>
                    <span>Emergency Assistance</span>
                  </button>
                </div>

                <!-- 1-Click Demo Quick Switcher Banner -->
                <div class="pt-6 border-t border-slate-800">
                  <span class="text-xs text-slate-400 font-medium block mb-3">1-Click Live Demo Role Selection:</span>
                  <div class="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                    <button onclick="MedFlowApp.quickDemoLogin('admin')" class="px-3 py-1.5 rounded-xl bg-purple-950/80 border border-purple-800/80 text-purple-300 text-xs font-bold hover:bg-purple-900 transition-colors flex items-center gap-1.5">
                      <i class="fa-solid fa-user-shield"></i> Admin
                    </button>
                    <button onclick="MedFlowApp.quickDemoLogin('receptionist')" class="px-3 py-1.5 rounded-xl bg-sky-950/80 border border-sky-800/80 text-sky-300 text-xs font-bold hover:bg-sky-900 transition-colors flex items-center gap-1.5">
                      <i class="fa-solid fa-headset"></i> Receptionist
                    </button>
                    <button onclick="MedFlowApp.quickDemoLogin('doctor')" class="px-3 py-1.5 rounded-xl bg-emerald-950/80 border border-emerald-800/80 text-emerald-300 text-xs font-bold hover:bg-emerald-900 transition-colors flex items-center gap-1.5">
                      <i class="fa-solid fa-user-doctor"></i> Doctor
                    </button>
                    <button onclick="MedFlowApp.quickDemoLogin('nurse')" class="px-3 py-1.5 rounded-xl bg-pink-950/80 border border-pink-800/80 text-pink-300 text-xs font-bold hover:bg-pink-900 transition-colors flex items-center gap-1.5">
                      <i class="fa-solid fa-user-nurse"></i> Nurse
                    </button>
                    <button onclick="MedFlowApp.quickDemoLogin('emergency')" class="px-3 py-1.5 rounded-xl bg-red-950/80 border border-red-800/80 text-red-300 text-xs font-bold hover:bg-red-900 transition-colors flex items-center gap-1.5">
                      <i class="fa-solid fa-truck-medical"></i> Emergency Staff
                    </button>
                    <button onclick="MedFlowApp.quickDemoLogin('patient')" class="px-3 py-1.5 rounded-xl bg-amber-950/80 border border-amber-800/80 text-amber-300 text-xs font-bold hover:bg-amber-900 transition-colors flex items-center gap-1.5">
                      <i class="fa-solid fa-hospital-user"></i> Patient
                    </button>
                  </div>
                </div>

              </div>

              <!-- Right Hero Dashboard Mockup Preview -->
              <div class="lg:col-span-5 relative">
                <div class="relative mx-auto rounded-3xl bg-slate-800/90 border border-slate-700 p-4 shadow-2xl backdrop-blur-xl">
                  
                  <!-- Token Live Card Sample -->
                  <div class="digital-token-ticket p-6 rounded-2xl text-center space-y-3 mb-4 shadow-xl">
                    <div class="flex items-center justify-between text-xs font-bold text-sky-600 dark:text-sky-400">
                      <span><i class="fa-solid fa-hospital text-sm"></i> MedFlow General Medicine</span>
                      <span class="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 text-[10px] uppercase font-bold">LIVE QUEUE</span>
                    </div>

                    <div class="py-2">
                      <span class="text-xs uppercase tracking-widest text-slate-500 font-semibold block">Now Serving Token</span>
                      <span class="text-5xl font-black font-heading text-sky-600 dark:text-sky-400 tracking-wider">G024</span>
                    </div>

                    <div class="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200 dark:border-slate-700 text-left text-xs">
                      <div>
                        <span class="text-slate-400 block text-[10px]">Attending Physician</span>
                        <span class="font-bold text-slate-800 dark:text-slate-200">Dr. Arun Kumar</span>
                      </div>
                      <div>
                        <span class="text-slate-400 block text-[10px]">Est. Wait Time</span>
                        <span class="font-bold text-amber-500">12 Mins</span>
                      </div>
                    </div>
                  </div>

                  <!-- Quick Stats Bar -->
                  <div class="grid grid-cols-2 gap-3">
                    <div class="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-700/80 flex items-center gap-3">
                      <div class="w-10 h-10 rounded-xl bg-red-500/20 text-red-400 flex items-center justify-center font-bold">
                        <i class="fa-solid fa-truck-medical text-lg"></i>
                      </div>
                      <div>
                        <div class="text-lg font-black font-heading text-white">8 Active</div>
                        <div class="text-[11px] text-slate-400">Emergency Cases</div>
                      </div>
                    </div>

                    <div class="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-700/80 flex items-center gap-3">
                      <div class="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                        <i class="fa-solid fa-bed text-lg"></i>
                      </div>
                      <div>
                        <div class="text-lg font-black font-heading text-white">14 Free</div>
                        <div class="text-[11px] text-slate-400">Available Beds</div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>

        <!-- Features Section -->
        <section id="features" class="py-20 bg-slate-950 border-t border-slate-800/80">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div class="text-center max-w-3xl mx-auto mb-16 space-y-3">
              <span class="text-xs font-bold text-sky-400 uppercase tracking-widest">Platform Capabilities</span>
              <h2 class="text-3xl sm:text-4xl font-extrabold font-heading text-white">Everything Required for Modern Healthcare</h2>
              <p class="text-slate-400 text-sm sm:text-base">Designed to eliminate waiting room friction, streamline triage decisions, and give staff total operational clarity.</p>
            </div>

            <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              
              <!-- Card 1 -->
              <div class="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-sky-500/50 transition-all hover:-translate-y-1">
                <div class="w-12 h-12 rounded-2xl bg-sky-500/10 text-sky-400 flex items-center justify-center text-2xl font-bold mb-5">
                  <i class="fa-solid fa-hospital-user"></i>
                </div>
                <h3 class="text-xl font-bold font-heading text-white mb-2">Patient Management</h3>
                <p class="text-slate-400 text-sm leading-relaxed">Centralized electronic medical profiles, allergy flags, medical history, emergency contacts, and record exports.</p>
              </div>

              <!-- Card 2 -->
              <div class="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-sky-500/50 transition-all hover:-translate-y-1">
                <div class="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-2xl font-bold mb-5">
                  <i class="fa-solid fa-ticket"></i>
                </div>
                <h3 class="text-xl font-bold font-heading text-white mb-2">Smart Token System</h3>
                <p class="text-slate-400 text-sm leading-relaxed">Automated digital token queueing with priority matrix for Seniors, Emergency, Pregnant, and Disabled patients.</p>
              </div>

              <!-- Card 3 -->
              <div class="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-red-500/50 transition-all hover:-translate-y-1">
                <div class="w-12 h-12 rounded-2xl bg-red-500/10 text-red-400 flex items-center justify-center text-2xl font-bold mb-5">
                  <i class="fa-solid fa-truck-medical"></i>
                </div>
                <h3 class="text-xl font-bold font-heading text-white mb-2">Emergency Control Center</h3>
                <p class="text-slate-400 text-sm leading-relaxed">Real-time triage scoring (CRITICAL/HIGH/MEDIUM/LOW), ambulance assignment, and emergency bed allocation.</p>
              </div>

              <!-- Card 4 -->
              <div class="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-sky-500/50 transition-all hover:-translate-y-1">
                <div class="w-12 h-12 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center text-2xl font-bold mb-5">
                  <i class="fa-solid fa-user-doctor"></i>
                </div>
                <h3 class="text-xl font-bold font-heading text-white mb-2">Doctor Scheduling</h3>
                <p class="text-slate-400 text-sm leading-relaxed">Shift rosters, availability toggles, room assignments, patient queue call system, and digital prescription writing.</p>
              </div>

              <!-- Card 5 -->
              <div class="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition-all hover:-translate-y-1">
                <div class="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center text-2xl font-bold mb-5">
                  <i class="fa-solid fa-bed"></i>
                </div>
                <h3 class="text-xl font-bold font-heading text-white mb-2">Bed Management</h3>
                <p class="text-slate-400 text-sm leading-relaxed">Visual status breakdown of ICU, ER, General Ward, Private, Pediatric, and Maternity beds in real time.</p>
              </div>

              <!-- Card 6 -->
              <div class="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-teal-500/50 transition-all hover:-translate-y-1">
                <div class="w-12 h-12 rounded-2xl bg-teal-500/10 text-teal-400 flex items-center justify-center text-2xl font-bold mb-5">
                  <i class="fa-solid fa-bell"></i>
                </div>
                <h3 class="text-xl font-bold font-heading text-white mb-2">Real-Time Alerts</h3>
                <p class="text-slate-400 text-sm leading-relaxed">Instant notifications when tokens are called, emergencies arrive, or beds are updated across staff dashboards.</p>
              </div>

            </div>
          </div>
        </section>

        <!-- How It Works Section -->
        <section id="workflow" class="py-20 bg-slate-900">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center max-w-3xl mx-auto mb-16 space-y-3">
              <span class="text-xs font-bold text-emerald-400 uppercase tracking-widest">End-to-End Journey</span>
              <h2 class="text-3xl sm:text-4xl font-extrabold font-heading text-white">How MedFlow Simplifies Hospital Visits</h2>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-5 gap-6 text-center relative">
              
              <!-- Step 1 -->
              <div class="p-5 rounded-2xl bg-slate-800/60 border border-slate-700/80 space-y-3">
                <div class="w-12 h-12 mx-auto rounded-full bg-sky-500 text-white font-extrabold text-lg flex items-center justify-center shadow-lg shadow-sky-500/30">1</div>
                <h4 class="font-bold font-heading text-white text-base">Register Patient</h4>
                <p class="text-xs text-slate-400">Receptionist or self-portal creates digital patient profile.</p>
              </div>

              <!-- Step 2 -->
              <div class="p-5 rounded-2xl bg-slate-800/60 border border-slate-700/80 space-y-3">
                <div class="w-12 h-12 mx-auto rounded-full bg-sky-500 text-white font-extrabold text-lg flex items-center justify-center shadow-lg shadow-sky-500/30">2</div>
                <h4 class="font-bold font-heading text-white text-base">Generate Token</h4>
                <p class="text-xs text-slate-400">Department token issue with automatic priority classification.</p>
              </div>

              <!-- Step 3 -->
              <div class="p-5 rounded-2xl bg-slate-800/60 border border-slate-700/80 space-y-3">
                <div class="w-12 h-12 mx-auto rounded-full bg-sky-500 text-white font-extrabold text-lg flex items-center justify-center shadow-lg shadow-sky-500/30">3</div>
                <h4 class="font-bold font-heading text-white text-base">Join Queue</h4>
                <p class="text-xs text-slate-400">Live queue tracking with estimated wait time on patient mobile.</p>
              </div>

              <!-- Step 4 -->
              <div class="p-5 rounded-2xl bg-slate-800/60 border border-slate-800 space-y-3">
                <div class="w-12 h-12 mx-auto rounded-full bg-sky-500 text-white font-extrabold text-lg flex items-center justify-center shadow-lg shadow-sky-500/30">4</div>
                <h4 class="font-bold font-heading text-white text-base">Consultation</h4>
                <p class="text-xs text-slate-400">Doctor calls token, records diagnosis & builds digital prescription.</p>
              </div>

              <!-- Step 5 -->
              <div class="p-5 rounded-2xl bg-slate-800/60 border border-slate-700/80 space-y-3">
                <div class="w-12 h-12 mx-auto rounded-full bg-emerald-500 text-white font-extrabold text-lg flex items-center justify-center shadow-lg shadow-emerald-500/30">5</div>
                <h4 class="font-bold font-heading text-white text-base">Discharge</h4>
                <p class="text-xs text-slate-400">Visit complete, token closed, medical records stored securely.</p>
              </div>

            </div>
          </div>
        </section>

        <!-- Hospital Demo Statistics -->
        <section id="stats" class="py-16 bg-gradient-to-r from-sky-900 via-med-900 to-slate-900 border-y border-slate-800">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              
              <div class="space-y-1">
                <div class="text-4xl sm:text-5xl font-black font-heading text-sky-400">5,000+</div>
                <div class="text-xs sm:text-sm font-semibold text-slate-300">Patients Managed</div>
              </div>

              <div class="space-y-1">
                <div class="text-4xl sm:text-5xl font-black font-heading text-teal-400">25+</div>
                <div class="text-xs sm:text-sm font-semibold text-slate-300">Medical Departments</div>
              </div>

              <div class="space-y-1">
                <div class="text-4xl sm:text-5xl font-black font-heading text-purple-400">100+</div>
                <div class="text-xs sm:text-sm font-semibold text-slate-300">Consultant Doctors</div>
              </div>

              <div class="space-y-1">
                <div class="text-4xl sm:text-5xl font-black font-heading text-red-400">24/7</div>
                <div class="text-xs sm:text-sm font-semibold text-slate-300">Emergency Support</div>
              </div>

            </div>
          </div>
        </section>

        <!-- Footer -->
        <footer class="py-12 bg-slate-950 text-slate-400 border-t border-slate-800 text-xs">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-2 md:grid-cols-5 gap-8 mb-8">
              
              <div class="col-span-2 space-y-3">
                <div class="flex items-center gap-2 text-white text-lg font-bold font-heading">
                  <i class="fa-solid fa-heart-pulse text-sky-500"></i> MedFlow Hospital Platform
                </div>
                <p class="text-slate-400 text-xs max-w-sm leading-relaxed">
                  Intelligent Patient Registration, Digital Token Queues, Triage Prioritization, and Emergency Bed Management System.
                </p>
                <div class="text-red-400 font-bold text-xs">
                  <i class="fa-solid fa-triangle-exclamation mr-1"></i> Software Demonstration Environment
                </div>
              </div>

              <div>
                <h5 class="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">Platform</h5>
                <ul class="space-y-2">
                  <li><a href="#features" class="hover:text-white">Features</a></li>
                  <li><a href="#departments" class="hover:text-white">Departments</a></li>
                  <li><a href="#workflow" class="hover:text-white">Workflow</a></li>
                  <li><a href="#emergency" class="hover:text-white">Emergency Center</a></li>
                </ul>
              </div>

              <div>
                <h5 class="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">Staff Roles</h5>
                <ul class="space-y-2">
                  <li><button onclick="MedFlowApp.quickDemoLogin('admin')" class="hover:text-white">Admin Dashboard</button></li>
                  <li><button onclick="MedFlowApp.quickDemoLogin('doctor')" class="hover:text-white">Doctor Dashboard</button></li>
                  <li><button onclick="MedFlowApp.quickDemoLogin('receptionist')" class="hover:text-white">Reception Desk</button></li>
                  <li><button onclick="MedFlowApp.quickDemoLogin('nurse')" class="hover:text-white">Triage Nurse</button></li>
                </ul>
              </div>

              <div>
                <h5 class="text-white font-bold mb-3 uppercase tracking-wider text-[11px]">Support</h5>
                <ul class="space-y-2">
                  <li><a href="#" class="hover:text-white">Documentation</a></li>
                  <li><a href="#" class="hover:text-white">Privacy Policy</a></li>
                  <li><a href="#" class="hover:text-white">Terms of Service</a></li>
                  <li><a href="tel:911" class="text-red-400 hover:underline">Emergency Hotline</a></li>
                </ul>
              </div>

            </div>

            <div class="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>© 2026 MedFlow Intelligent Healthcare Platform. All rights reserved.</div>
              <div class="flex items-center gap-4 text-slate-500">
                <i class="fa-brands fa-twitter hover:text-white cursor-pointer"></i>
                <i class="fa-brands fa-linkedin hover:text-white cursor-pointer"></i>
                <i class="fa-brands fa-github hover:text-white cursor-pointer"></i>
              </div>
            </div>
          </div>
        </footer>

      </div>
    `;
  }
};
