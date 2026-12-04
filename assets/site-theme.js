(() => {
  const storageKey = 'site-theme';
  const root = document.documentElement;
  const savedTheme = localStorage.getItem(storageKey);

  root.dataset.theme = savedTheme === 'light' ? 'light' : 'dark';

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('[data-theme-toggle]');
    if (!toggle) return;

    const updateToggle = () => {
      const isDark = root.dataset.theme === 'dark';
      toggle.setAttribute('aria-checked', String(isDark));
      toggle.querySelector('[data-theme-active-icon]').textContent = isDark ? '☾' : '☀';
      toggle.querySelector('[data-theme-idle-icon]').textContent = isDark ? '☀' : '☾';
    };

    updateToggle();
    toggle.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem(storageKey, root.dataset.theme);
      updateToggle();
    });
  });
})();
