/**
 * MedFlow Application Router & Core Engine
 */

window.MedFlowApp = {
  currentRoute: 'landing',
  params: {},

  init() {
    // Subscribe to state changes
    medflowState.subscribe(state => {
      this.renderApp(state);
    });

    // Handle browser hash router or direct navigate
    window.addEventListener('hashchange', () => {
      const hash = window.location.hash.replace('#', '') || 'landing';
      this.navigate(hash, {}, false);
    });

    // Initial load
    const initialRoute = window.location.hash.replace('#', '') || 'landing';
    this.navigate(initialRoute, {}, false);
  },

  navigate(route, params = {}, updateHash = true) {
    this.currentRoute = route;
    this.params = params;

    if (updateHash) {
      window.location.hash = route;
    }

    this.renderApp(medflowState.data);
  },

  quickDemoLogin(role) {
    const userMap = {
      admin: medflowState.data.users.find(u => u.role === 'admin'),
      receptionist: medflowState.data.users.find(u => u.role === 'receptionist'),
      doctor: medflowState.data.users.find(u => u.role === 'doctor'),
      nurse: medflowState.data.users.find(u => u.role === 'nurse'),
      emergency: medflowState.data.users.find(u => u.role === 'emergency'),
      patient: medflowState.data.users.find(u => u.role === 'patient')
    };

    const targetUser = userMap[role] || medflowState.data.users[0];
    medflowState.setCurrentUser(targetUser);

    MedFlowToast.show({
      title: `Logged in as ${targetUser.role.toUpperCase()}`,
      message: `Switched active session to ${targetUser.name}`,
      type: 'success'
    });

    this.navigate('dashboard');
  },

  logout() {
    medflowState.logout();
    MedFlowToast.show({ title: 'Logged Out', message: 'You have been signed out.', type: 'info' });
    this.navigate('landing');
  },

  renderApp(state) {
    // Render Header & Sidebar
    MedFlowHeader.render(state);
    MedFlowSidebar.render(state, this.currentRoute);

    // Render Main Content View
    const mainContentEl = document.getElementById('main-content');
    if (!mainContentEl) return;

    let viewHtml = '';
    let currentViewModule = null;

    // Resolve 'dashboard' route to role dashboard
    let targetRoute = this.currentRoute;
    if (targetRoute === 'dashboard' && state.currentUser) {
      switch (state.currentUser.role) {
        case 'admin': targetRoute = 'admin-dash'; break;
        case 'doctor': targetRoute = 'doctor-dash'; break;
        case 'receptionist': targetRoute = 'receptionist-dash'; break;
        case 'nurse': targetRoute = 'nurse-dash'; break;
        case 'emergency': targetRoute = 'emergency-dash'; break;
        case 'patient': targetRoute = 'patient-dash'; break;
        default: targetRoute = 'admin-dash'; break;
      }
    }

    switch (targetRoute) {
      case 'landing':
        viewHtml = MedFlowLandingView.render(state);
        currentViewModule = MedFlowLandingView;
        break;

      case 'auth':
        viewHtml = MedFlowAuthView.render(state);
        currentViewModule = MedFlowAuthView;
        break;

      case 'admin-dash':
        viewHtml = MedFlowAdminDashView.render(state);
        currentViewModule = MedFlowAdminDashView;
        break;

      case 'receptionist-dash':
        viewHtml = MedFlowReceptionistDashView.render(state);
        currentViewModule = MedFlowReceptionistDashView;
        break;

      case 'doctor-dash':
        viewHtml = MedFlowDoctorDashView.render(state);
        currentViewModule = MedFlowDoctorDashView;
        break;

      case 'nurse-dash':
        viewHtml = MedFlowNurseDashView.render(state);
        currentViewModule = MedFlowNurseDashView;
        break;

      case 'emergency':
      case 'emergency-dash':
        viewHtml = MedFlowEmergencyDashView.render(state);
        currentViewModule = MedFlowEmergencyDashView;
        break;

      case 'patient-dash':
        viewHtml = MedFlowPatientDashView.render(state);
        currentViewModule = MedFlowPatientDashView;
        break;

      case 'patient-mgmt':
        viewHtml = MedFlowPatientMgmtView.render(state);
        currentViewModule = MedFlowPatientMgmtView;
        break;

      case 'tokens':
        viewHtml = MedFlowTokenView.render(state);
        currentViewModule = MedFlowTokenView;
        break;

      case 'triage':
        viewHtml = MedFlowTriageView.render(state);
        currentViewModule = MedFlowTriageView;
        break;

      case 'beds':
        viewHtml = MedFlowBedView.render(state);
        currentViewModule = MedFlowBedView;
        break;

      case 'appointments':
        viewHtml = MedFlowAppointmentView.render(state);
        currentViewModule = MedFlowAppointmentView;
        break;

      case 'doctors':
        viewHtml = MedFlowDoctorMgmtView.render(state);
        currentViewModule = MedFlowDoctorMgmtView;
        break;

      case 'departments':
        viewHtml = MedFlowDepartmentMgmtView.render(state);
        currentViewModule = MedFlowDepartmentMgmtView;
        break;

      case 'reports':
        viewHtml = MedFlowReportsView.render(state);
        currentViewModule = MedFlowReportsView;
        break;

      case 'audit-logs':
        viewHtml = MedFlowAuditLogsView.render(state);
        currentViewModule = MedFlowAuditLogsView;
        break;

      case 'settings':
        viewHtml = MedFlowSettingsView.render(state);
        currentViewModule = MedFlowSettingsView;
        break;

      default:
        viewHtml = MedFlowLandingView.render(state);
        currentViewModule = MedFlowLandingView;
        break;
    }

    mainContentEl.innerHTML = viewHtml;

    // Trigger onMounted hook if view implements it
    if (currentViewModule && typeof currentViewModule.onMounted === 'function') {
      setTimeout(() => {
        currentViewModule.onMounted(state);
      }, 20);
    }
  },

  renderCurrentView() {
    this.renderApp(medflowState.data);
  }
};

// Launch Application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  MedFlowApp.init();
});
