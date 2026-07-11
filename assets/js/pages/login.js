/**
 * Login Page
 */
const LoginPage = {
  init() {
    this.initPasswordToggle();
    this.initFormValidation();
    this.initAnimations();
  },

  initPasswordToggle() {
    const toggle = document.getElementById('password-toggle');
    const input = document.getElementById('password');
    const icon = document.getElementById('password-icon');

    if (!toggle || !input) return;

    toggle.addEventListener('click', () => {
      const isPassword = input.type === 'password';
      input.type = isPassword ? 'text' : 'password';
      icon.textContent = isPassword ? 'visibility_off' : 'visibility';
    });
  },

  initFormValidation() {
    const form = document.getElementById('login-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;

      if (!email || !password) {
        Toast.error('يرجى ملء جميع الحقول المطلوبة');
        return;
      }

      Toast.success('جاري تسجيل الدخول...');
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 1500);
    });
  },

  initAnimations() {
    document.querySelectorAll('.animate-fade-up').forEach((el, i) => {
      el.style.animationDelay = `${0.1 + (i * 0.2)}s`;
    });
  }
};

document.addEventListener('DOMContentLoaded', () => LoginPage.init());
