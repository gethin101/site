(() => {
  const storageKey = 'site-theme';
  const root = document.documentElement;
  const savedTheme = localStorage.getItem(storageKey);

  root.dataset.theme = savedTheme === 'dark' ? 'dark' : 'light';

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('[data-theme-toggle]');
    if (!toggle) return;

    const updateToggle = () => {
      const isDark = root.dataset.theme === 'dark';
      toggle.textContent = isDark ? 'LIGHT MODE' : 'DARK MODE';
      toggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
      toggle.setAttribute('aria-pressed', String(isDark));
    };

    updateToggle();
    toggle.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem(storageKey, root.dataset.theme);
      updateToggle();
    });
  });
})();
