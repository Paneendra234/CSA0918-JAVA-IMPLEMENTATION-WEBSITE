/**
 * MedFlow Toast Notification Component
 */

window.MedFlowToast = {
  show({ title, message, type = 'info', duration = 4000 }) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `pointer-events-auto flex items-start gap-3 p-4 rounded-xl shadow-xl border backdrop-blur-md transform transition-all duration-300 translate-y-2 opacity-0 text-sm font-medium ${this.getTypeStyles(type)}`;

    const iconClass = this.getTypeIcon(type);

    toast.innerHTML = `
      <div class="text-lg flex-shrink-0 mt-0.5">
        <i class="${iconClass}"></i>
      </div>
      <div class="flex-1 min-w-0">
        <h4 class="font-bold font-heading text-base leading-tight">${this.escape(title)}</h4>
        <p class="mt-1 opacity-90 leading-snug">${this.escape(message)}</p>
      </div>
      <button class="toast-close opacity-60 hover:opacity-100 transition-opacity p-1">
        <i class="fa-solid fa-xmark"></i>
      </button>
    `;

    container.appendChild(toast);

    // Trigger animation
    setTimeout(() => {
      toast.classList.remove('translate-y-2', 'opacity-0');
    }, 10);

    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => this.dismiss(toast));

    if (duration > 0) {
      setTimeout(() => this.dismiss(toast), duration);
    }
  },

  dismiss(toast) {
    toast.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  },

  getTypeStyles(type) {
    switch (type) {
      case 'emergency':
        return 'bg-red-600 text-white border-red-700 dark:bg-red-700 dark:border-red-600 pulse-emergency';
      case 'success':
        return 'bg-emerald-600 text-white border-emerald-700 dark:bg-emerald-700 dark:border-emerald-600';
      case 'warning':
        return 'bg-amber-500 text-white border-amber-600 dark:bg-amber-600 dark:border-amber-500';
      case 'token':
        return 'bg-sky-600 text-white border-sky-700 dark:bg-sky-700 dark:border-sky-600';
      case 'error':
        return 'bg-rose-600 text-white border-rose-700 dark:bg-rose-700 dark:border-rose-600';
      default:
        return 'bg-slate-800 text-white border-slate-700 dark:bg-slate-900 dark:border-slate-800';
    }
  },

  getTypeIcon(type) {
    switch (type) {
      case 'emergency': return 'fa-solid fa-triangle-exclamation';
      case 'success': return 'fa-solid fa-circle-check';
      case 'warning': return 'fa-solid fa-circle-exclamation';
      case 'token': return 'fa-solid fa-ticket-simple';
      case 'error': return 'fa-solid fa-circle-xmark';
      default: return 'fa-solid fa-bell';
    }
  },

  escape(str) {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, function(m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[m];
    });
  }
};
