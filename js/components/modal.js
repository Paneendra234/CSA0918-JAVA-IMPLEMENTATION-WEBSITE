/**
 * MedFlow Reusable Modal Manager Component
 */

window.MedFlowModal = {
  open({ title, body, footer, maxWidth = 'max-w-2xl' }) {
    const container = document.getElementById('modal-container');
    const content = document.getElementById('modal-content');
    if (!container || !content) return;

    content.className = `bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 w-full ${maxWidth} max-h-[90vh] flex flex-col overflow-hidden transform scale-95 transition-all duration-200`;

    content.innerHTML = `
      <!-- Modal Header -->
      <div class="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50">
        <h3 class="text-xl font-bold font-heading text-slate-800 dark:text-slate-100 flex items-center gap-2">
          ${title}
        </h3>
        <button id="modal-close-btn" class="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-2 rounded-lg transition-colors">
          <i class="fa-solid fa-xmark text-lg"></i>
        </button>
      </div>

      <!-- Modal Body -->
      <div class="px-6 py-5 overflow-y-auto flex-1 text-slate-700 dark:text-slate-200 space-y-4">
        ${body}
      </div>

      <!-- Modal Footer -->
      ${footer ? `<div class="px-6 py-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 flex items-center justify-end gap-3">${footer}</div>` : ''}
    `;

    container.classList.remove('hidden');
    setTimeout(() => {
      container.classList.remove('opacity-0');
      content.classList.remove('scale-95');
      content.classList.add('scale-100');
    }, 10);

    const closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.close());
    }

    // Close on backdrop click
    container.onclick = (e) => {
      if (e.target === container) {
        this.close();
      }
    };
  },

  close() {
    const container = document.getElementById('modal-container');
    const content = document.getElementById('modal-content');
    if (!container || !content) return;

    container.classList.add('opacity-0');
    content.classList.remove('scale-100');
    content.classList.add('scale-95');

    setTimeout(() => {
      container.classList.add('hidden');
      content.innerHTML = '';
    }, 200);
  }
};
