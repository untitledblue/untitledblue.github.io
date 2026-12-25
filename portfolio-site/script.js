// Progressive enhancements: core content and case-study links work without JavaScript.
document.documentElement.classList.add('js');
const toggle=document.getElementById('mode');
function setTheme(theme){document.documentElement.dataset.theme=theme;if(toggle){toggle.setAttribute('aria-pressed',String(theme==='light'));toggle.setAttribute('aria-label',theme==='light'?'Switch to dark theme':'Switch to light theme')}const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=theme==='light'?'#eef2fa':'#0e1426'}
try{const saved=localStorage.getItem('ap-theme');if(saved==='light'||saved==='dark')setTheme(saved)}catch(_){}
if(toggle)toggle.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';setTheme(next);try{localStorage.setItem('ap-theme',next)}catch(_){}});
const buttons=[...document.querySelectorAll('.filters button')],cards=[...document.querySelectorAll('.project')],notice=document.getElementById('filterNotice');
buttons.forEach(button=>button.addEventListener('click',()=>{const category=button.dataset.category;buttons.forEach(b=>{b.classList.toggle('selected',b===button);b.setAttribute('aria-pressed',String(b===button))});let visible=0;cards.forEach(card=>{card.hidden=category!=='all'&&card.dataset.type!==category;if(!card.hidden)visible++});if(notice)notice.textContent=`${visible} projects shown.`}));
const print=document.getElementById('print');if(print)print.addEventListener('click',()=>window.print());