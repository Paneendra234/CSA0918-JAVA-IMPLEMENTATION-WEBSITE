/**
 * MedFlow Authentication & Role Login View
 */

window.MedFlowAuthView = {
  render() {
    return `
      <div class="max-w-md mx-auto my-8 sm:my-12">
        <div class="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 p-8 space-y-6">
          
          <!-- Logo & Header -->
          <div class="text-center space-y-2">
            <div class="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-sky-600 to-med-500 text-white flex items-center justify-center shadow-lg shadow-sky-500/30 text-2xl">
              <i class="fa-solid fa-heart-pulse"></i>
            </div>
            <h2 class="text-2xl font-black font-heading text-slate-900 dark:text-white">Portal Sign In</h2>
            <p class="text-xs text-slate-500 dark:text-slate-400">Access Intelligent Hospital Workflow Platform</p>
          </div>

          <!-- Error Alert Banner -->
          <div id="auth-error-alert" class="hidden p-3 rounded-xl bg-red-100 dark:bg-red-950/80 text-red-700 dark:text-red-300 text-xs font-semibold border border-red-200 dark:border-red-800 flex items-center gap-2">
            <i class="fa-solid fa-circle-exclamation text-base flex-shrink-0"></i>
            <span id="auth-error-msg">Invalid email or password. Please try again.</span>
          </div>

          <!-- Form -->
          <form id="auth-login-form" onsubmit="MedFlowAuthView.handleLogin(event)" class="space-y-4">
            
            <!-- Role Selection -->
            <div>
              <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">Select Access Role</label>
              <div class="relative">
                <select id="auth-role-select" onchange="MedFlowAuthView.onRoleChange(this.value)" class="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-700/60 border border-slate-300 dark:border-slate-600 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-100 outline-none focus:border-sky-500">
                  <option value="admin">Admin Dashboard</option>
                  <option value="receptionist">Receptionist Desk</option>
                  <option value="doctor">Consultant Doctor</option>
                  <option value="nurse">Triage Nurse</option>
                  <option value="emergency">Emergency Staff</option>
                  <option value="patient">Patient Portal</option>
                </select>
                <i class="fa-solid fa-user-shield absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
              </div>
            </div>

            <!-- Email -->
            <div>
              <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">Email Address</label>
              <div class="relative">
                <input type="email" id="auth-email-input" value="admin@medflow.com" required class="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-700/60 border border-slate-300 dark:border-slate-600 rounded-xl text-sm text-slate-800 dark:text-slate-100 outline-none focus:border-sky-500" />
                <i class="fa-solid fa-envelope absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
              </div>
            </div>

            <!-- Password -->
            <div>
              <div class="flex items-center justify-between mb-1">
                <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Password</label>
                <a href="#" onclick="MedFlowAuthView.forgotPassword(event)" class="text-xs text-sky-600 dark:text-sky-400 font-semibold hover:underline">Forgot?</a>
              </div>
              <div class="relative">
                <input type="password" id="auth-password-input" value="password123" required class="w-full pl-10 pr-10 py-2.5 bg-slate-50 dark:bg-slate-700/60 border border-slate-300 dark:border-slate-600 rounded-xl text-sm text-slate-800 dark:text-slate-100 outline-none focus:border-sky-500" />
                <i class="fa-solid fa-lock absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
                <button type="button" onclick="MedFlowAuthView.togglePasswordVisibility()" class="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                  <i id="password-toggle-icon" class="fa-solid fa-eye text-sm"></i>
                </button>
              </div>
            </div>

            <!-- Remember me -->
            <div class="flex items-center">
              <input type="checkbox" id="auth-remember-check" checked class="w-4 h-4 text-sky-600 rounded border-slate-300 dark:border-slate-600 focus:ring-sky-500" />
              <label for="auth-remember-check" class="ml-2 text-xs font-medium text-slate-600 dark:text-slate-300">Remember my session</label>
            </div>

            <!-- Submit Button -->
            <button type="submit" id="auth-submit-btn" class="w-full py-3 px-4 bg-sky-600 hover:bg-sky-700 text-white font-extrabold rounded-xl shadow-lg shadow-sky-600/30 transition-all flex items-center justify-center gap-2">
              <span>Sign In to Dashboard</span>
              <i class="fa-solid fa-right-to-bracket"></i>
            </button>
          </form>

          <!-- 1-Click Demo Login Preset Box -->
          <div class="pt-4 border-t border-slate-200 dark:border-slate-700/80 space-y-3">
            <span class="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block text-center">
              1-Click Demo Accounts (Instant Test)
            </span>

            <div class="grid grid-cols-2 gap-2">
              <button type="button" onclick="MedFlowApp.quickDemoLogin('admin')" class="px-3 py-2 rounded-xl bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 text-xs font-bold hover:bg-purple-100 transition-colors flex items-center gap-2">
                <i class="fa-solid fa-user-shield text-purple-500"></i> Admin
              </button>

              <button type="button" onclick="MedFlowApp.quickDemoLogin('receptionist')" class="px-3 py-2 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-300 text-xs font-bold hover:bg-sky-100 transition-colors flex items-center gap-2">
                <i class="fa-solid fa-headset text-sky-500"></i> Receptionist
              </button>

              <button type="button" onclick="MedFlowApp.quickDemoLogin('doctor')" class="px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold hover:bg-emerald-100 transition-colors flex items-center gap-2">
                <i class="fa-solid fa-user-doctor text-emerald-500"></i> Doctor
              </button>

              <button type="button" onclick="MedFlowApp.quickDemoLogin('nurse')" class="px-3 py-2 rounded-xl bg-pink-50 dark:bg-pink-950/60 border border-pink-200 dark:border-pink-800 text-pink-700 dark:text-pink-300 text-xs font-bold hover:bg-pink-100 transition-colors flex items-center gap-2">
                <i class="fa-solid fa-user-nurse text-pink-500"></i> Nurse
              </button>

              <button type="button" onclick="MedFlowApp.quickDemoLogin('emergency')" class="px-3 py-2 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs font-bold hover:bg-red-100 transition-colors flex items-center gap-2">
                <i class="fa-solid fa-truck-medical text-red-500"></i> Emergency
              </button>

              <button type="button" onclick="MedFlowApp.quickDemoLogin('patient')" class="px-3 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 text-xs font-bold hover:bg-amber-100 transition-colors flex items-center gap-2">
                <i class="fa-solid fa-hospital-user text-amber-500"></i> Patient
              </button>
            </div>
          </div>

        </div>
      </div>
    `;
  },

  onRoleChange(role) {
    const emailInput = document.getElementById('auth-email-input');
    if (!emailInput) return;

    const emailMap = {
      admin: 'admin@medflow.com',
      receptionist: 'reception@medflow.com',
      doctor: 'dr.arun@medflow.com',
      nurse: 'nurse.sarah@medflow.com',
      emergency: 'emergency@medflow.com',
      patient: 'patient.john@medflow.com'
    };

    emailInput.value = emailMap[role] || 'admin@medflow.com';
  },

  handleLogin(e) {
    e.preventDefault();
    const role = document.getElementById('auth-role-select').value;
    const email = document.getElementById('auth-email-input').value.trim();
    const password = document.getElementById('auth-password-input').value;
    const errorAlert = document.getElementById('auth-error-alert');

    if (!email || !password) {
      errorAlert.classList.remove('hidden');
      document.getElementById('auth-error-msg').textContent = 'Please provide both email and password.';
      return;
    }

    // Attempt matching user in state
    const user = medflowState.data.users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (user) {
      MedFlowToast.show({ title: 'Authentication Successful', message: `Welcome back, ${user.name}!`, type: 'success' });
      medflowState.setCurrentUser(user);
      MedFlowApp.navigate('dashboard');
    } else {
      // Fallback create user for selected role
      const fallbackUser = {
        id: `u-${Date.now()}`,
        name: `${role.toUpperCase()} User`,
        email: email,
        role: role,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'
      };
      medflowState.setCurrentUser(fallbackUser);
      MedFlowApp.navigate('dashboard');
    }
  },

  togglePasswordVisibility() {
    const input = document.getElementById('auth-password-input');
    const icon = document.getElementById('password-toggle-icon');
    if (!input || !icon) return;

    if (input.type === 'password') {
      input.type = 'text';
      icon.className = 'fa-solid fa-eye-slash text-sm';
    } else {
      input.type = 'password';
      icon.className = 'fa-solid fa-eye text-sm';
    }
  },

  forgotPassword(e) {
    e.preventDefault();
    MedFlowModal.open({
      title: 'Reset Password',
      body: `
        <p class="text-xs text-slate-600 dark:text-slate-300">Enter your hospital email address to receive a secure password reset link.</p>
        <div>
          <label class="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Email</label>
          <input type="email" id="reset-email-input" placeholder="name@medflow.com" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-sm" />
        </div>
      `,
      footer: `
        <button onclick="MedFlowModal.close()" class="px-4 py-2 text-xs font-semibold text-slate-500 hover:text-slate-700">Cancel</button>
        <button onclick="MedFlowAuthView.sendResetLink()" class="px-4 py-2 bg-sky-600 text-white font-bold text-xs rounded-xl hover:bg-sky-700">Send Reset Link</button>
      `
    });
  },

  sendResetLink() {
    MedFlowToast.show({ title: 'Reset Link Sent', message: 'Password reset instructions have been emailed.', type: 'info' });
    MedFlowModal.close();
  }
};
