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

// Load the 3D viewer only when asked, so the page stays fast.
(function(){var loaded=false;document.querySelectorAll('.model-load').forEach(function(b){b.addEventListener('click',function(){
b.disabled=true;b.textContent='Loading 3D model…';
if(!loaded){loaded=true;var s=document.createElement('script');s.type='module';s.src='https://ajax.googleapis.com/ajax/libs/model-viewer/4.4.0/model-viewer.min.js';document.head.appendChild(s);}
var st=document.getElementById(b.dataset.stage),m=document.createElement('model-viewer');
m.setAttribute('src',b.dataset.src);m.setAttribute('alt',b.dataset.alt||'Interactive 3D model');m.setAttribute('camera-controls','');m.setAttribute('auto-rotate','');m.setAttribute('touch-action','pan-y');m.setAttribute('shadow-intensity','1');if(b.dataset.autoplay){m.setAttribute('autoplay','');m.removeAttribute('auto-rotate');}
m.addEventListener('load',function(){st.querySelectorAll('.model-poster,.slot').forEach(function(e){e.remove()});b.remove()});
m.addEventListener('error',function(){m.remove();b.disabled=false;b.textContent='Could not load. Try again ↻'});
st.appendChild(m);});});})();
