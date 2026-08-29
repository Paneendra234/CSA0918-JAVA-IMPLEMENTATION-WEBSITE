/**
 * MedFlow Platform Settings View
 */

window.MedFlowSettingsView = {
  render(state) {
    const isDark = state.darkMode;

    return `
      <div class="space-y-6 max-w-4xl mx-auto">
        
        <!-- Header Banner -->
        <div class="p-6 rounded-3xl bg-gradient-to-r from-slate-800 to-med-900 text-white shadow-xl flex items-center justify-between">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-sky-200 text-xs font-bold mb-2">
              <i class="fa-solid fa-sliders"></i> Platform Administration
            </div>
            <h1 class="text-2xl sm:text-3xl font-black font-heading">System Preferences & Settings</h1>
            <p class="text-xs sm:text-sm text-slate-200 mt-1">Configure hospital branding, queue parameters, notifications, and dark mode.</p>
          </div>
        </div>

        <!-- Settings Cards -->
        <div class="space-y-6">
          
          <!-- Card 1: Appearance & Theme -->
          <div class="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <h3 class="text-base font-bold font-heading text-slate-900 dark:text-white flex items-center gap-2">
              <i class="fa-solid fa-palette text-sky-500"></i> Theme & Visual Interface
            </h3>

            <div class="flex items-center justify-between pt-2">
              <div>
                <span class="text-xs font-bold text-slate-800 dark:text-slate-200 block">Dark Mode Aesthetics</span>
                <span class="text-[11px] text-slate-400">Switch high-contrast medical dark theme</span>
              </div>

              <button onclick="medflowState.toggleDarkMode(); MedFlowApp.renderCurrentView();" class="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-100 font-bold text-xs flex items-center gap-2">
                <i class="fa-solid ${isDark ? 'fa-sun text-amber-400' : 'fa-moon'}"></i>
                <span>${isDark ? 'Dark Mode Active' : 'Light Mode Active'}</span>
              </button>
            </div>
          </div>

          <!-- Card 2: Hospital Metadata -->
          <div class="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <h3 class="text-base font-bold font-heading text-slate-900 dark:text-white flex items-center gap-2">
              <i class="fa-solid fa-hospital text-sky-500"></i> Hospital Branding & Helplines
            </h3>

            <form onsubmit="MedFlowSettingsView.saveSettings(event)" class="space-y-4 text-xs">
              <div class="grid sm:grid-cols-2 gap-4">
                <div>
                  <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Hospital Facility Name</label>
                  <input type="text" id="set-hosp-name" value="MedFlow Medical Center & Trauma Care" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold" />
                </div>
                <div>
                  <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Emergency Hotline</label>
                  <input type="text" id="set-hosp-phone" value="+1 (800) 999-MEDFLOW" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs font-semibold text-red-500 font-bold" />
                </div>
              </div>

              <div class="grid sm:grid-cols-2 gap-4">
                <div>
                  <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Facility Address</label>
                  <input type="text" id="set-hosp-addr" value="742 Healthway Boulevard, Metro Medical Zone" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs" />
                </div>
                <div>
                  <label class="block font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">Contact Email</label>
                  <input type="email" id="set-hosp-email" value="contact@medflow.org" class="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-xs" />
                </div>
              </div>

              <div class="pt-2 flex justify-end">
                <button type="submit" class="px-5 py-2 bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-xs rounded-xl shadow-md">
                  Save Configurations
                </button>
              </div>
            </form>
          </div>

        </div>

      </div>
    `;
  },

  saveSettings(e) {
    e.preventDefault();
    MedFlowToast.show({ title: 'Settings Saved', message: 'Hospital preferences updated successfully.', type: 'success' });
  }
};
