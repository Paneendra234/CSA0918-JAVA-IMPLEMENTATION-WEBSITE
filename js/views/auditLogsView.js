/**
 * MedFlow Audit Logs View
 */

window.MedFlowAuditLogsView = {
  render(state) {
    const logs = state.auditLogs || [];

    return `
      <div class="space-y-6">
        
        <!-- Header Banner -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-med-900 to-slate-900 text-white shadow-xl">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-sky-200 text-xs font-bold mb-2">
              <i class="fa-solid fa-list-check"></i> Security & Audit Trail
            </div>
            <h1 class="text-2xl sm:text-3xl font-black font-heading">System Audit Log History</h1>
            <p class="text-xs sm:text-sm text-slate-200 mt-1">Immutable security activity audit stream tracking user actions, token updates, and triage assignments.</p>
          </div>
        </div>

        <!-- Audit Table Card -->
        <div class="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Audit Records: ${logs.length}</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 dark:bg-slate-700/60 text-slate-500 uppercase font-bold text-[11px] tracking-wider border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th class="p-3">Timestamp</th>
                  <th class="p-3">User & Role</th>
                  <th class="p-3">Action Event</th>
                  <th class="p-3">Target Record</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-700/50 font-mono text-[11px]">
                ${logs.map(l => `
                  <tr class="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors">
                    <td class="p-3 text-slate-400 font-semibold">${l.timestamp}</td>
                    <td class="p-3 font-bold text-sky-600 dark:text-sky-400">${this.escape(l.user)}</td>
                    <td class="p-3 font-bold text-slate-800 dark:text-slate-200">${this.escape(l.action)}</td>
                    <td class="p-3 text-slate-600 dark:text-slate-300">${this.escape(l.record)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;
  },

  escape(str) {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, function(m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
    });
  }
};
