/**
 * Modal Component
 */
class Modal {
  constructor(element) {
    this.element = element;
    this.overlay = element.closest('.modal-overlay');
    this.closeBtn = element.querySelector('.modal-close');
    this.init();
  }

  init() {
    this.closeBtn?.addEventListener('click', () => this.close());
    this.overlay?.addEventListener('click', (e) => {
      if (e.target === this.overlay) this.close();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.close();
    });
  }

  open() {
    this.overlay?.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.overlay?.classList.remove('active');
    document.body.style.overflow = '';
  }

  static create(options = {}) {
    const { title = '', content = '', footer = '', size = '' } = options;

    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
      <div class="modal ${size ? `modal-${size}` : ''}">
        <div class="modal-header">
          <h3>${title}</h3>
          <button class="modal-close" aria-label="Close">
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>
        <div class="modal-body">${content}</div>
        ${footer ? `<div class="modal-footer">${footer}</div>` : ''}
      </div>
    `;

    document.body.appendChild(modal);
    return new Modal(modal.querySelector('.modal'));
  }
}
