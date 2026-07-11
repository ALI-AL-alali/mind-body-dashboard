/**
 * Navbar Component
 */
class Navbar {
  constructor(element) {
    this.element = element;
    this.searchInput = element.querySelector('.header-search input');
    this.init();
  }

  init() {
    this.initSearch();
    this.initNotifications();
  }

  initSearch() {
    if (!this.searchInput) return;

    this.searchInput.addEventListener('focus', () => {
      this.searchInput.parentElement.classList.add('focused');
    });

    this.searchInput.addEventListener('blur', () => {
      this.searchInput.parentElement.classList.remove('focused');
    });
  }

  initNotifications() {
    const btn = this.element.querySelector('[aria-label="Notifications"]');
    const badge = btn?.querySelector('.header-action-badge');

    btn?.addEventListener('click', () => {
      if (badge) badge.style.display = 'none';
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const navbarEl = document.querySelector('.header');
  if (navbarEl) window.navbar = new Navbar(navbarEl);
});
