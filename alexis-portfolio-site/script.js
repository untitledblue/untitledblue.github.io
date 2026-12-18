// Small, progressive enhancements. All content remains readable without JavaScript.
document.documentElement.classList.add('js');
const toggle = document.getElementById('mode');
const setTheme = (theme) => {
  document.documentElement.dataset.theme = theme;
  toggle.setAttribute('aria-pressed', String(theme === 'light'));
  toggle.setAttribute('aria-label', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === 'light' ? '#eef2fa' : '#0e1426';
};
try { const saved = localStorage.getItem('ap-theme'); if (saved === 'light' || saved === 'dark') setTheme(saved); }
catch (_) { /* Content still works if storage is disabled. */ }
toggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  try { localStorage.setItem('ap-theme', next); } catch (_) {}
});
const buttons = Array.from(document.querySelectorAll('.filters button'));
const cards = Array.from(document.querySelectorAll('.project'));
const notice = document.getElementById('filterNotice');
buttons.forEach((button) => button.addEventListener('click', () => {
  const category = button.dataset.category;
  buttons.forEach((b) => { b.classList.toggle('selected', b === button); b.setAttribute('aria-pressed', String(b === button)); });
  let visible = 0;
  cards.forEach((card) => { card.hidden = category !== 'all' && card.dataset.type !== category; if (!card.hidden) visible++; });
  notice.textContent = `${visible} illustrative case studies shown.`;
}));
document.getElementById('print').addEventListener('click', () => window.print());
