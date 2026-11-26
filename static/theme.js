/* Runs before the first paint. The static site needs no client framework. */
(() => {
  const key = 'duesenwissen-theme';
  const valid = (value) => ['light', 'dark', 'system'].includes(value) ? value : 'system';
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let preference = 'system';
  try { preference = valid(localStorage.getItem(key)); } catch { /* Storage can be disabled. */ }

  function apply() {
    const theme = preference === 'system' ? (system.matches ? 'dark' : 'light') : preference;
    document.documentElement.dataset.theme = theme;
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.setAttribute('content', theme === 'dark' ? '#141c22' : '#fcfdfd');
    });
    document.querySelectorAll('[data-theme-select]').forEach((select) => {
      select.value = preference;
    });
  }

  apply();
  document.addEventListener('DOMContentLoaded', () => {
    apply();
    document.querySelectorAll('[data-theme-picker]').forEach((picker) => { picker.hidden = false; });
  });
  document.addEventListener('change', (event) => {
    if (!(event.target instanceof HTMLSelectElement) || !event.target.matches('[data-theme-select]')) return;
    preference = valid(event.target.value);
    try { localStorage.setItem(key, preference); } catch { /* Keep the choice for this page. */ }
    apply();
  });
  system.addEventListener('change', () => { if (preference === 'system') apply(); });
  window.addEventListener('storage', (event) => {
    if (event.key !== key && event.key !== null) return;
    preference = valid(event.newValue);
    apply();
  });
})();
