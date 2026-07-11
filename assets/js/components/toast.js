/**
 * Toast Notification Component
 */
class Toast {
  constructor() {
    this.container = this.getContainer();
  }

  getContainer() {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    return container;
  }

  show(message, options = {}) {
    const { type = 'info', title = '', duration = 5000 } = options;

    const icons = {
      success: 'check_circle',
      error: 'error',
      warning: 'warning',
      info: 'info'
    };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <div class="toast-icon">
        <span class="material-symbols-outlined">${icons[type]}</span>
      </div>
      <div class="toast-content">
        ${title ? `<h4>${title}</h4>` : ''}
        <p>${message}</p>
      </div>
      <button class="toast-close" aria-label="Close notification">
        <span class="material-symbols-outlined">close</span>
      </button>
    `;

    toast.querySelector('.toast-close').addEventListener('click', () => {
      this.remove(toast);
    });

    this.container.appendChild(toast);

    if (duration > 0) {
      setTimeout(() => this.remove(toast), duration);
    }

    return toast;
  }

  remove(toast) {
    toast.style.animation = 'fadeOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  }

  static success(message, options) {
    return new Toast().show(message, { ...options, type: 'success' });
  }

  static error(message, options) {
    return new Toast().show(message, { ...options, type: 'error' });
  }

  static warning(message, options) {
    return new Toast().show(message, { ...options, type: 'warning' });
  }

  static info(message, options) {
    return new Toast().show(message, { ...options, type: 'info' });
  }
}
