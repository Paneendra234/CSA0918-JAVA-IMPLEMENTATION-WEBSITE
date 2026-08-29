/**
 * MedFlow Header Component
 */

window.MedFlowHeader = {
  render(state) {
    const headerEl = document.getElementById('main-header');
    if (!headerEl) return;

    const user = state.currentUser;
    const isLanding = !user;
    const notifications = state.notifications || [];
    const unreadCount = notifications.filter(n => n.unread).length;
    const isDark = state.darkMode;

    // Apply HTML dark class
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    if (isLanding) {
      headerEl.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between h-16">
            <!-- Brand Logo -->
            <div class="flex items-center gap-3 cursor-pointer" onclick="MedFlowApp.navigate('landing')">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-med-500 text-white flex items-center justify-center shadow-lg shadow-sky-500/20">
                <i class="fa-solid fa-heart-pulse text-xl"></i>
              </div>
              <span class="text-2xl font-black font-heading tracking-tight text-slate-900 dark:text-white">
                Med<span class="text-sky-600 dark:text-sky-400">Flow</span>
              </span>
            </div>

            <!-- Public Nav Links -->
            <nav class="hidden md:flex items-center gap-8 font-medium text-slate-600 dark:text-slate-300">
              <a href="#features" class="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">Features</a>
              <a href="#departments" class="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">Departments</a>
              <a href="#workflow" class="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">How It Works</a>
              <a href="#emergency" class="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">Emergency</a>
              <a href="#stats" class="hover:text-sky-600 dark:hover:text-sky-400 transition-colors">About</a>
            </nav>

            <!-- Actions -->
            <div class="flex items-center gap-3">
              <button onclick="MedFlowHeader.toggleDarkMode()" class="p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                <i class="fa-solid ${isDark ? 'fa-sun text-amber-400' : 'fa-moon'} text-lg"></i>
              </button>
              <button onclick="MedFlowApp.navigate('auth')" class="px-4 py-2 rounded-xl text-slate-700 dark:text-slate-200 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                Login
              </button>
              <button onclick="MedFlowApp.quickDemoLogin('patient')" class="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold shadow-md shadow-sky-600/20 transition-all hover:scale-[1.02]">
                <i class="fa-solid fa-hospital-user"></i> Patient Portal
              </button>
              <button onclick="MedFlowApp.quickDemoLogin('admin')" class="px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-semibold shadow-md transition-all hover:scale-[1.02]">
                Staff Login
              </button>
            </div>
          </div>
        </div>
      `;
      return;
    }

    // Authenticated Header
    headerEl.innerHTML = `
      <div class="px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <!-- Left: Mobile Menu Toggle & Brand Logo -->
        <div class="flex items-center gap-3">
          <button id="mobile-sidebar-toggle" class="md:hidden p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
            <i class="fa-solid fa-bars text-xl"></i>
          </button>

          <div class="flex items-center gap-2.5 cursor-pointer" onclick="MedFlowApp.navigate('dashboard')">
            <div class="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-600 to-med-500 text-white flex items-center justify-center shadow-md shadow-sky-500/20">
              <i class="fa-solid fa-heart-pulse text-lg"></i>
            </div>
            <span class="text-xl font-extrabold font-heading tracking-tight text-slate-900 dark:text-white hidden sm:inline">
              Med<span class="text-sky-600 dark:text-sky-400">Flow</span>
            </span>
          </div>
        </div>

        <!-- Center: Search Bar -->
        <div class="flex-1 max-w-md mx-2">
          <div class="relative">
            <i class="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"></i>
            <input type="text" id="global-search-input" placeholder="Search Patients, Tokens, Doctors, Emergencies..." class="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-700/60 border border-transparent focus:border-sky-500 dark:focus:border-sky-400 rounded-xl text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 outline-none transition-all" />
            <div id="search-results-dropdown" class="absolute left-0 right-0 top-full mt-2 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 hidden z-50 max-h-80 overflow-y-auto"></div>
          </div>
        </div>

        <!-- Right: Actions, Quick Role Switcher, Notifications, Dark Mode, Profile -->
        <div class="flex items-center gap-2 sm:gap-3">
          
          <!-- Quick Role Switcher Pill -->
          <div class="relative hidden lg:block">
            <button id="role-switcher-btn" class="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800/80 text-sky-800 dark:text-sky-300 text-xs font-semibold hover:bg-sky-100 transition-colors">
              <i class="fa-solid fa-arrows-rotate text-sky-600"></i>
              <span>Role: <span class="capitalize font-bold">${user.role}</span></span>
              <i class="fa-solid fa-chevron-down text-[10px] opacity-70"></i>
            </button>

            <!-- Role Switcher Dropdown -->
            <div id="role-switcher-menu" class="absolute right-0 top-full mt-2 w-56 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 hidden z-50 p-2 space-y-1">
              <div class="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Switch Test Role</div>
              <button onclick="MedFlowApp.quickDemoLogin('admin')" class="w-full text-left px-3 py-2 rounded-lg text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-between text-slate-700 dark:text-slate-200">
                <span><i class="fa-solid fa-user-shield text-purple-500 mr-2"></i> Admin</span>
                ${user.role === 'admin' ? '<i class="fa-solid fa-check text-sky-500"></i>' : ''}
              </button>
              <button onclick="MedFlowApp.quickDemoLogin('receptionist')" class="w-full text-left px-3 py-2 rounded-lg text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-between text-slate-700 dark:text-slate-200">
                <span><i class="fa-solid fa-headset text-blue-500 mr-2"></i> Receptionist</span>
                ${user.role === 'receptionist' ? '<i class="fa-solid fa-check text-sky-500"></i>' : ''}
              </button>
              <button onclick="MedFlowApp.quickDemoLogin('doctor')" class="w-full text-left px-3 py-2 rounded-lg text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-between text-slate-700 dark:text-slate-200">
                <span><i class="fa-solid fa-user-doctor text-emerald-500 mr-2"></i> Doctor</span>
                ${user.role === 'doctor' ? '<i class="fa-solid fa-check text-sky-500"></i>' : ''}
              </button>
              <button onclick="MedFlowApp.quickDemoLogin('nurse')" class="w-full text-left px-3 py-2 rounded-lg text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-between text-slate-700 dark:text-slate-200">
                <span><i class="fa-solid fa-user-nurse text-pink-500 mr-2"></i> Nurse</span>
                ${user.role === 'nurse' ? '<i class="fa-solid fa-check text-sky-500"></i>' : ''}
              </button>
              <button onclick="MedFlowApp.quickDemoLogin('emergency')" class="w-full text-left px-3 py-2 rounded-lg text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-between text-slate-700 dark:text-slate-200">
                <span><i class="fa-solid fa-truck-medical text-red-500 mr-2"></i> Emergency Staff</span>
                ${user.role === 'emergency' ? '<i class="fa-solid fa-check text-sky-500"></i>' : ''}
              </button>
              <button onclick="MedFlowApp.quickDemoLogin('patient')" class="w-full text-left px-3 py-2 rounded-lg text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center justify-between text-slate-700 dark:text-slate-200">
                <span><i class="fa-solid fa-hospital-user text-amber-500 mr-2"></i> Patient</span>
                ${user.role === 'patient' ? '<i class="fa-solid fa-check text-sky-500"></i>' : ''}
              </button>
            </div>
          </div>

          <!-- Dark Mode Toggle -->
          <button onclick="MedFlowHeader.toggleDarkMode()" class="p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors" title="Toggle Light/Dark Theme">
            <i class="fa-solid ${isDark ? 'fa-sun text-amber-400' : 'fa-moon'} text-base"></i>
          </button>

          <!-- Notifications Dropdown -->
          <div class="relative">
            <button id="notif-btn" class="relative p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
              <i class="fa-solid fa-bell text-base"></i>
              ${unreadCount > 0 ? `<span class="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></span><span class="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-red-500"></span>` : ''}
            </button>

            <!-- Notifications Card -->
            <div id="notif-menu" class="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 hidden z-50 overflow-hidden">
              <div class="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80">
                <span class="font-bold font-heading text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2">
                  <i class="fa-solid fa-bell text-sky-500"></i> Notifications
                </span>
                <button onclick="medflowState.markNotificationsRead()" class="text-xs text-sky-600 hover:text-sky-700 font-semibold">Mark read</button>
              </div>

              <div class="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700/50">
                ${notifications.length === 0 ? '<div class="p-6 text-center text-xs text-slate-400">No notifications yet.</div>' : notifications.slice(0, 8).map(n => `
                  <div class="p-3.5 hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors ${n.unread ? 'bg-sky-50/40 dark:bg-sky-950/20' : ''}">
                    <div class="flex items-start gap-2.5">
                      <div class="mt-0.5 text-sm ${n.type === 'emergency' ? 'text-red-500' : n.type === 'token' ? 'text-sky-500' : 'text-emerald-500'}">
                        <i class="fa-solid ${n.type === 'emergency' ? 'fa-triangle-exclamation' : n.type === 'token' ? 'fa-ticket' : 'fa-info-circle'}"></i>
                      </div>
                      <div class="flex-1 min-w-0">
                        <div class="flex items-center justify-between text-xs">
                          <span class="font-bold text-slate-800 dark:text-slate-200 truncate">${this.escape(n.title)}</span>
                          <span class="text-[10px] text-slate-400 flex-shrink-0">${n.timestamp}</span>
                        </div>
                        <p class="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-snug">${this.escape(n.message)}</p>
                      </div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- User Profile & Logout -->
          <div class="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-700">
            <img src="${user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'}" alt="${user.name}" class="w-8 h-8 rounded-full object-cover border border-slate-300 dark:border-slate-600" />
            <div class="hidden sm:block text-left">
              <div class="text-xs font-bold text-slate-800 dark:text-slate-200 truncate max-w-[100px]">${this.escape(user.name)}</div>
              <div class="text-[10px] text-slate-400 capitalize">${user.role}</div>
            </div>
            <button onclick="MedFlowApp.logout()" class="p-2 text-slate-400 hover:text-red-500 transition-colors" title="Logout">
              <i class="fa-solid fa-right-from-bracket text-base"></i>
            </button>
          </div>

        </div>
      </div>
    `;

    this.bindHeaderEvents(state);
  },

  bindHeaderEvents(state) {
    // Role switcher dropdown toggle
    const roleBtn = document.getElementById('role-switcher-btn');
    const roleMenu = document.getElementById('role-switcher-menu');
    if (roleBtn && roleMenu) {
      roleBtn.onclick = (e) => {
        e.stopPropagation();
        roleMenu.classList.toggle('hidden');
      };
    }

    // Notification menu dropdown toggle
    const notifBtn = document.getElementById('notif-btn');
    const notifMenu = document.getElementById('notif-menu');
    if (notifBtn && notifMenu) {
      notifBtn.onclick = (e) => {
        e.stopPropagation();
        notifMenu.classList.toggle('hidden');
      };
    }

    // Global Search event handling
    const searchInput = document.getElementById('global-search-input');
    const searchDropdown = document.getElementById('search-results-dropdown');
    if (searchInput && searchDropdown) {
      searchInput.oninput = (e) => {
        const query = e.target.value.trim().toLowerCase();
        if (query.length < 2) {
          searchDropdown.classList.add('hidden');
          searchDropdown.innerHTML = '';
          return;
        }

        const results = this.performGlobalSearch(state, query);
        this.renderSearchResults(results, searchDropdown);
      };
    }

    // Mobile sidebar toggle
    const mobileBtn = document.getElementById('mobile-sidebar-toggle');
    const sidebar = document.getElementById('main-sidebar');
    if (mobileBtn && sidebar) {
      mobileBtn.onclick = () => {
        sidebar.classList.toggle('hidden');
        sidebar.classList.toggle('fixed');
        sidebar.classList.toggle('inset-y-0');
        sidebar.classList.toggle('left-0');
        sidebar.classList.toggle('z-50');
        sidebar.classList.toggle('shadow-2xl');
      };
    }

    // Dismiss dropdowns on document click
    document.onclick = (e) => {
      if (roleMenu && !roleMenu.contains(e.target) && !roleBtn?.contains(e.target)) {
        roleMenu.classList.add('hidden');
      }
      if (notifMenu && !notifMenu.contains(e.target) && !notifBtn?.contains(e.target)) {
        notifMenu.classList.add('hidden');
      }
      if (searchDropdown && !searchDropdown.contains(e.target) && !searchInput?.contains(e.target)) {
        searchDropdown.classList.add('hidden');
      }
    };
  },

  performGlobalSearch(state, query) {
    const results = [];

    // Search Patients
    state.patients.forEach(p => {
      if (p.name.toLowerCase().includes(query) || p.id.toLowerCase().includes(query) || p.phone.includes(query)) {
        results.push({ type: 'Patient', title: `${p.name} (${p.id})`, subtitle: `Phone: ${p.phone} | Blood: ${p.bloodGroup}`, action: () => MedFlowApp.navigate('patient-mgmt', { selectedPatientId: p.id }) });
      }
    });

    // Search Tokens
    state.tokens.forEach(t => {
      if (t.tokenNum.toLowerCase().includes(query) || t.patientName.toLowerCase().includes(query)) {
        results.push({ type: 'Token', title: `Token ${t.tokenNum} — ${t.patientName}`, subtitle: `Dept: ${t.deptName} | Status: ${t.status}`, action: () => MedFlowApp.navigate('tokens') });
      }
    });

    // Search Doctors
    state.doctors.forEach(d => {
      if (d.name.toLowerCase().includes(query) || d.deptName.toLowerCase().includes(query)) {
        results.push({ type: 'Doctor', title: d.name, subtitle: `${d.spec} | ${d.room}`, action: () => MedFlowApp.navigate('doctors') });
      }
    });

    // Search Emergencies
    state.emergencies.forEach(e => {
      if (e.emergencyNum.toLowerCase().includes(query) || e.patientName.toLowerCase().includes(query)) {
        results.push({ type: 'Emergency', title: `${e.emergencyNum} — ${e.patientName}`, subtitle: `Priority: ${e.priority} | Bed: ${e.bedId || 'Unassigned'}`, action: () => MedFlowApp.navigate('emergency') });
      }
    });

    return results.slice(0, 6);
  },

  renderSearchResults(results, container) {
    if (results.length === 0) {
      container.innerHTML = `<div class="p-4 text-center text-xs text-slate-400">No matching records found.</div>`;
    } else {
      container.innerHTML = results.map((r, i) => `
        <div data-result-idx="${i}" class="p-3 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer border-b border-slate-100 dark:border-slate-700/50 flex items-center justify-between">
          <div>
            <div class="text-xs font-bold text-slate-800 dark:text-slate-100">${this.escape(r.title)}</div>
            <div class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">${this.escape(r.subtitle)}</div>
          </div>
          <span class="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-sky-100 dark:bg-sky-900/80 text-sky-700 dark:text-sky-300">${r.type}</span>
        </div>
      `).join('');

      container.querySelectorAll('[data-result-idx]').forEach(el => {
        el.onclick = () => {
          const idx = parseInt(el.getAttribute('data-result-idx'));
          if (results[idx] && results[idx].action) {
            results[idx].action();
            container.classList.add('hidden');
          }
        };
      });
    }
    container.classList.remove('hidden');
  },

  toggleDarkMode() {
    medflowState.toggleDarkMode();
  },

  escape(str) {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, function(m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
    });
  }
};
