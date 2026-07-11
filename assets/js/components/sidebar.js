/**
 * Sidebar Component
 */
class Sidebar {
  constructor(element) {
    this.element = element;
    this.overlay = document.querySelector('.sidebar-overlay');
    this.toggle = document.querySelector('.sidebar-toggle');
    this.init();
  }

  init() {
    this.toggle?.addEventListener('click', () => this.toggleSidebar());
    this.overlay?.addEventListener('click', () => this.close());

    this.element.querySelectorAll('.sidebar-nav-item').forEach(item => {
      item.addEventListener('click', (e) => {
        this.setActive(item);
        if (window.innerWidth <= 1024) this.close();
      });
    });
  }

  toggleSidebar() {
    this.element.classList.toggle('active');
    this.overlay?.classList.toggle('active');
  }

  open() {
    this.element.classList.add('active');
    this.overlay?.classList.add('active');
  }

  close() {
    this.element.classList.remove('active');
    this.overlay?.classList.remove('active');
  }

  setActive(item) {
    this.element.querySelectorAll('.sidebar-nav-item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
  }

  collapse() {
    this.element.classList.add('collapsed');
  }

  expand() {
    this.element.classList.remove('collapsed');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const sidebarEl = document.querySelector('.sidebar');
  if (sidebarEl) window.sidebar = new Sidebar(sidebarEl);
});
