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
// טופס פנייה: אם הוגדר מזהה Formspree – נשלח ישירות למייל המשרד; אחרת נפתחת טיוטת מייל
const FORMSPREE_ID='xyejnwqp'; // למשל 'xyzabcd' מתוך https://formspree.io/f/xyzabcd
const form=document.getElementById('contact-form'),status=document.getElementById('form-status');
if(FORMSPREE_ID){const n=form.querySelector('.form-note');if(n)n.textContent='הפנייה נשלחת ישירות למשרד. נחזור אליכם בהקדם.'}
form.addEventListener('submit',async e=>{e.preventDefault();const fd=new FormData(form),v=Object.fromEntries(fd);
if(FORMSPREE_ID){const btn=form.querySelector('button[type=submit]');btn.disabled=true;status.textContent='שולח...';
 try{fd.append('_subject','פנייה מהאתר – '+v.type);const r=await fetch('https://formspree.io/f/'+FORMSPREE_ID,{method:'POST',body:fd,headers:{Accept:'application/json'}});
  if(r.ok){form.reset();status.textContent='תודה! הפנייה התקבלה ונחזור אליכם בהקדם.'}
  else{const d=await r.json().catch(()=>({}));const errs=(d.errors||[]).map(x=>x.field==='email'?'כתובת האימייל אינה תקינה':x.message).filter(Boolean);
   status.textContent=(errs.length?errs.join(' · ')+'. ':'משהו השתבש בשליחה. ')+'אפשר גם להתקשר: 02-590-1130'}}
 catch{status.textContent='אין חיבור לרשת כרגע. אפשר להתקשר אלינו: 02-590-1130'}
 btn.disabled=false;return}
const body='שלום, אני מעוניין/ת לתאם פגישה בנושא '+v.type+'.\n\nשם: '+v.name+'\nטלפון: '+v.phone+'\nאימייל: '+v.email+'\nפרטי הפרויקט: '+v.message;
status.textContent='טיוטת הפנייה נפתחה בתוכנת הדואר. נותר רק ללחוץ "שלח".';
location.href='mailto:nd@firer.pro?subject='+encodeURIComponent('פנייה מהאתר – '+v.type)+'&body='+encodeURIComponent(body)});
document.getElementById('year').textContent=new Date().getFullYear();
// סימון הקישור הפעיל בתפריט לפי האזור שבמסך
const navLinks=[...nav.querySelectorAll('a')];
if('IntersectionObserver' in window){const ob=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting)navLinks.forEach(l=>l.hash==='#'+e.target.id?l.setAttribute('aria-current','location'):l.removeAttribute('aria-current'))},{rootMargin:'-25% 0px -60% 0px'});document.querySelectorAll('main section[id]').forEach(s=>ob.observe(s))}
