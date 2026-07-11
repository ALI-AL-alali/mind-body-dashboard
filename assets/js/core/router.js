/**
 * Simple page router for navigation
 */
const Router = {
  navigate(path) {
    window.location.href = path;
  },

  getCurrentPage() {
    return window.location.pathname.split('/').pop() || 'index.html';
  },

  isActive(path) {
    return this.getCurrentPage() === path;
  }
};
