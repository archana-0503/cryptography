/**
 * SecureStego - Toast Notification Manager
 * Provides sleek, cyber-themed animated notifications for success, error, warning, and info states.
 */

import { Icons } from './Icons.js';

export const Toast = {
  container: null,

  init() {
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.id = 'toast-container';
      this.container.className = 'fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-md w-full pointer-events-none px-4';
      document.body.appendChild(this.container);
    }
  },

  show({ title, message, type = 'info', duration = 4000 }) {
    this.init();

    const toast = document.createElement('div');
    toast.className = 'pointer-events-auto transform translate-y-4 opacity-0 transition-all duration-300 ease-out flex items-start gap-3 p-4 rounded-xl backdrop-blur-xl border shadow-2xl';

    let iconHtml = '';
    let borderCls = '';
    let bgCls = '';
    let titleColor = '';

    switch (type) {
      case 'success':
        iconHtml = Icons.shieldCheck('w-6 h-6 text-emerald-400 shrink-0 mt-0.5');
        borderCls = 'border-emerald-500/40 shadow-emerald-500/10';
        bgCls = 'bg-slate-900/90 text-slate-100';
        titleColor = 'text-emerald-400';
        break;
      case 'error':
        iconHtml = Icons.alertCircle('w-6 h-6 text-rose-400 shrink-0 mt-0.5');
        borderCls = 'border-rose-500/40 shadow-rose-500/10';
        bgCls = 'bg-slate-900/90 text-slate-100';
        titleColor = 'text-rose-400';
        break;
      case 'warning':
        iconHtml = Icons.alertCircle('w-6 h-6 text-amber-400 shrink-0 mt-0.5');
        borderCls = 'border-amber-500/40 shadow-amber-500/10';
        bgCls = 'bg-slate-900/90 text-slate-100';
        titleColor = 'text-amber-400';
        break;
      default: // info
        iconHtml = Icons.info('w-6 h-6 text-cyan-400 shrink-0 mt-0.5');
        borderCls = 'border-cyan-500/40 shadow-cyan-500/10';
        bgCls = 'bg-slate-900/90 text-slate-100';
        titleColor = 'text-cyan-400';
    }

    toast.classList.add(...borderCls.split(' '), ...bgCls.split(' '));

    toast.innerHTML = `
      ${iconHtml}
      <div class="flex-1 min-w-0">
        ${title ? `<h4 class="text-sm font-semibold tracking-wide ${titleColor}">${title}</h4>` : ''}
        <p class="text-xs text-slate-300 mt-0.5 leading-relaxed break-words">${message}</p>
      </div>
      <button class="text-slate-400 hover:text-slate-200 transition-colors shrink-0 ml-1 mt-0.5 focus:outline-none" aria-label="Close">
        ${Icons.close('w-4 h-4')}
      </button>
    `;

    const closeBtn = toast.querySelector('button');
    const dismiss = () => {
      toast.classList.remove('translate-y-0', 'opacity-100');
      toast.classList.add('translate-y-4', 'opacity-0');
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    };

    closeBtn.addEventListener('click', dismiss);
    this.container.appendChild(toast);

    // Animate in
    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-4', 'opacity-0');
      toast.classList.add('translate-y-0', 'opacity-100');
    });

    if (duration > 0) {
      setTimeout(dismiss, duration);
    }
  },

  success(message, title = 'Success') {
    this.show({ title, message, type: 'success' });
  },

  error(message, title = 'Error') {
    this.show({ title, message, type: 'error', duration: 6000 });
  },

  warning(message, title = 'Warning') {
    this.show({ title, message, type: 'warning' });
  },

  info(message, title = 'Notification') {
    this.show({ title, message, type: 'info' });
  }
};
