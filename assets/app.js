document.documentElement.classList.remove('no-js');
// שלבי העבודה – לשוניות
const stepBtns=[...document.querySelectorAll('.step-button')],panels=[...document.querySelectorAll('.step-panel')];
function showStep(i){stepBtns.forEach((b,j)=>{b.classList.toggle('active',i===j);b.setAttribute('aria-selected',i===j)});panels.forEach((p,j)=>p.classList.toggle('active',i===j))}
stepBtns.forEach((b,i)=>b.addEventListener('click',()=>showStep(i)));showStep(0);
// תפריט נייד
const toggle=document.querySelector('.menu-toggle'),nav=document.getElementById('nav');
function closeMenu(){toggle.setAttribute('aria-expanded','false');nav.classList.remove('open')}
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
// כרטיס שירות -> בחירת סוג פרויקט בטופס
const typeSel=document.querySelector('select[name=type]');
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{const v=a.dataset.service;typeSel.value=[...typeSel.options].some(o=>o.value===v)?v:'אחר'}));
// טופס -> טיוטת מייל
document.getElementById('contact-form').addEventListener('submit',e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.currentTarget));
const body='שלום, אני מעוניין/ת לתאם פגישה בנושא '+v.type+'.\n\nשם: '+v.name+'\nטלפון: '+v.phone+'\nאימייל: '+v.email+'\nפרטי הפרויקט: '+v.message;
document.getElementById('form-status').textContent='טיוטת הפנייה נפתחה בתוכנת הדואר. נותר רק ללחוץ "שלח".';
location.href='mailto:nd@firer.pro?subject='+encodeURIComponent('פנייה מהאתר – '+v.type)+'&body='+encodeURIComponent(body)});
document.getElementById('year').textContent=new Date().getFullYear();
