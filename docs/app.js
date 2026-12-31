const el=id=>document.getElementById(id);
function applyTheme(light){
 document.documentElement.classList.toggle('light',light);
 el('theme').textContent=light?'☾ Dark':'☀ Light';
 try{localStorage.setItem('devoptimizer.docs.light',String(light))}catch{}
}
try{applyTheme(localStorage.getItem('devoptimizer.docs.light')==='true')}catch{}
el('theme').onclick=()=>applyTheme(!document.documentElement.classList.contains('light'));
function menu(open){
 el('side').classList.toggle('open',open);
 el('menu').setAttribute('aria-expanded',String(open));
}
el('menu').onclick=()=>menu(!el('side').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const sections=[...document.querySelectorAll('section')];
function highlight(){
 const current=sections.filter(s=>s.getBoundingClientRect().top<140).pop()||sections[0];
 const id=window.scrollY+innerHeight>=document.documentElement.scrollHeight-2?'faq':current.id;
 for(const a of document.querySelectorAll('nav a:not(.search)'))a.classList.toggle('active',a.hash==='#'+id);
}
window.addEventListener('scroll',highlight,{passive:true});highlight();
const rows=[...document.querySelectorAll('article')];
function filterCommands(){
 let n=0;
 for(const row of rows){
  row.hidden=!row.querySelector('div').textContent.toLowerCase().includes(el('filter').value.trim().toLowerCase());
  if(!row.hidden)n++;
 }
 el('count').textContent=n?n+' of '+rows.length+' commands':'No results. Try “web” or “health”.';
}
el('filter').oninput=filterCommands;filterCommands();
for(const row of rows){
 const button=row.querySelector('button'),code=row.querySelector('code');
 button.setAttribute('aria-label','Copy '+code.textContent);
 button.onclick=async()=>{
  try{await navigator.clipboard.writeText(code.textContent);button.textContent='Copied!'}
  catch{const range=document.createRange();range.selectNodeContents(code);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);button.textContent='Copy selection'}
  setTimeout(()=>button.textContent='Copy',2400)
 };
}
