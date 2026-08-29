/**
 * MedFlow Role-Based Sidebar Navigation Component
 */

window.MedFlowSidebar = {
  render(state, currentRoute) {
    const sidebarEl = document.getElementById('main-sidebar');
    if (!sidebarEl) return;

    const user = state.currentUser;
    if (!user) {
      sidebarEl.classList.add('hidden');
      return;
    }

    const menuItems = this.getMenuItemsForRole(user.role, state);

    sidebarEl.innerHTML = `
      <!-- User Summary Card -->
      <div class="p-4 border-b border-slate-200 dark:border-slate-700/80 bg-slate-50/50 dark:bg-slate-800/40">
        <div class="flex items-center gap-3">
          <div class="relative">
            <img src="${user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'}" class="w-10 h-10 rounded-full object-cover border-2 border-sky-500 shadow-sm" />
            <span class="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-800"></span>
          </div>
          <div class="min-w-0 flex-1">
            <h4 class="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">${this.escape(user.name)}</h4>
            <span class="inline-block mt-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${this.getRoleBadgeStyle(user.role)}">
              ${user.role}
            </span>
          </div>
        </div>
      </div>

      <!-- Navigation Links -->
      <nav class="flex-1 p-3 space-y-1.5 overflow-y-auto">
        ${menuItems.map(item => {
          if (item.isHeader) {
            return `<div class="px-3 pt-3 pb-1 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">${item.label}</div>`;
          }

          const isActive = currentRoute === item.route;
          return `
            <button onclick="MedFlowApp.navigate('${item.route}')" class="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
              isActive 
                ? 'bg-sky-600 text-white shadow-md shadow-sky-600/25 font-bold' 
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/60 hover:text-slate-900 dark:hover:text-white'
            }">
              <div class="flex items-center gap-3">
                <i class="${item.icon} text-base transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-sky-600 dark:text-sky-400'}"></i>
                <span>${item.label}</span>
              </div>
              ${item.badge ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${isActive ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'}">${item.badge}</span>` : ''}
            </button>
          `;
        }).join('')}
      </nav>

      <!-- Sidebar Footer Info -->
      <div class="p-3 border-t border-slate-200 dark:border-slate-700/80 bg-slate-50/50 dark:bg-slate-800/40 text-center">
        <div class="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-medium px-2">
          <span><i class="fa-solid fa-hospital text-sky-500 mr-1"></i> MedFlow v2.5</span>
          <span class="text-emerald-500 font-bold flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Online</span>
        </div>
      </div>
    `;
  },

  getMenuItemsForRole(role, state) {
    const activeTokensCount = (state.tokens || []).filter(t => t.status === 'Waiting' || t.status === 'In Consultation').length;
    const activeEmergenciesCount = (state.emergencies || []).filter(e => e.status === 'Active').length;
    const availableBedsCount = (state.beds || []).filter(b => b.status === 'Available').length;

    switch (role) {
      case 'admin':
        return [
          { isHeader: true, label: 'Main Command' },
          { route: 'dashboard', label: 'Admin Overview', icon: 'fa-solid fa-chart-pie' },
          { route: 'emergency', label: 'Emergency Center', icon: 'fa-solid fa-truck-medical', badge: activeEmergenciesCount },
          { isHeader: true, label: 'Clinical Operations' },
          { route: 'patient-mgmt', label: 'Patient Directory', icon: 'fa-solid fa-hospital-user' },
          { route: 'tokens', label: 'Token Queues', icon: 'fa-solid fa-ticket', badge: activeTokensCount },
          { route: 'appointments', label: 'Appointments', icon: 'fa-solid fa-calendar-check' },
          { route: 'triage', label: 'Triage Calculator', icon: 'fa-solid fa-notes-medical' },
          { route: 'beds', label: 'Bed Management', icon: 'fa-solid fa-bed', badge: `${availableBedsCount} Free` },
          { isHeader: true, label: 'Administration' },
          { route: 'doctors', label: 'Doctors', icon: 'fa-solid fa-user-doctor' },
          { route: 'departments', label: 'Departments', icon: 'fa-solid fa-building-user' },
          { route: 'reports', label: 'Reports & Analytics', icon: 'fa-solid fa-chart-line' },
          { route: 'audit-logs', label: 'Audit Logs', icon: 'fa-solid fa-list-check' },
          { route: 'settings', label: 'System Settings', icon: 'fa-solid fa-sliders' }
        ];

      case 'doctor':
        return [
          { isHeader: true, label: 'Doctor Hub' },
          { route: 'dashboard', label: 'My Dashboard', icon: 'fa-solid fa-user-doctor' },
          { route: 'tokens', label: 'Live Queue & Consult', icon: 'fa-solid fa-stethoscope', badge: activeTokensCount },
          { route: 'patient-mgmt', label: 'Patient Directory', icon: 'fa-solid fa-hospital-user' },
          { route: 'appointments', label: 'Today Appointments', icon: 'fa-solid fa-calendar-check' },
          { route: 'emergency', label: 'Emergency Cases', icon: 'fa-solid fa-truck-medical', badge: activeEmergenciesCount }
        ];

      case 'receptionist':
        return [
          { isHeader: true, label: 'Front Desk' },
          { route: 'dashboard', label: 'Reception Dashboard', icon: 'fa-solid fa-headset' },
          { route: 'patient-mgmt', label: 'Register & Search Patient', icon: 'fa-solid fa-user-plus' },
          { route: 'tokens', label: 'Generate & Manage Tokens', icon: 'fa-solid fa-ticket', badge: activeTokensCount },
          { route: 'appointments', label: 'Book Appointments', icon: 'fa-solid fa-calendar-plus' },
          { route: 'beds', label: 'Bed Status', icon: 'fa-solid fa-bed' }
        ];

      case 'nurse':
        return [
          { isHeader: true, label: 'Nursing Ward' },
          { route: 'dashboard', label: 'Nurse Dashboard', icon: 'fa-solid fa-user-nurse' },
          { route: 'triage', label: 'Triage Vitals Check', icon: 'fa-solid fa-notes-medical' },
          { route: 'beds', label: 'Bed Assignment', icon: 'fa-solid fa-bed', badge: `${availableBedsCount} Free` },
          { route: 'tokens', label: 'Department Queue', icon: 'fa-solid fa-ticket' },
          { route: 'emergency', label: 'Emergency Response', icon: 'fa-solid fa-truck-medical' }
        ];

      case 'emergency':
        return [
          { isHeader: true, label: 'Emergency Control' },
          { route: 'emergency', label: 'Emergency Control Center', icon: 'fa-solid fa-truck-medical', badge: activeEmergenciesCount },
          { route: 'triage', label: 'Triage Priority System', icon: 'fa-solid fa-notes-medical' },
          { route: 'beds', label: 'ER & ICU Beds', icon: 'fa-solid fa-bed', badge: availableBedsCount },
          { route: 'tokens', label: 'Emergency Tokens', icon: 'fa-solid fa-ticket' }
        ];

      case 'patient':
        return [
          { isHeader: true, label: 'Patient Portal' },
          { route: 'dashboard', label: 'My Dashboard', icon: 'fa-solid fa-house-medical' },
          { route: 'tokens', label: 'My Live Token & Queue', icon: 'fa-solid fa-ticket' },
          { route: 'appointments', label: 'My Appointments', icon: 'fa-solid fa-calendar-check' },
          { route: 'patient-mgmt', label: 'Medical History & Records', icon: 'fa-solid fa-file-medical' }
        ];

      default:
        return [];
    }
  },

  getRoleBadgeStyle(role) {
    switch (role) {
      case 'admin': return 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300';
      case 'doctor': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300';
      case 'receptionist': return 'bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300';
      case 'nurse': return 'bg-pink-100 text-pink-700 dark:bg-pink-950 dark:text-pink-300';
      case 'emergency': return 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300';
      case 'patient': return 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300';
      default: return 'bg-slate-100 text-slate-700';
    }
  },

  escape(str) {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, function(m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
    });
  }
};
