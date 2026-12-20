// תפריט נייד
const menu=document.querySelector('.menu'),nav=document.getElementById('nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});

// שיטת העבודה: לשוניות (התוכן כבר קיים בעמוד, הכפתור מחליף תצוגה)
const stepBtns=[...document.querySelectorAll('#steps button')],stepPanels=[...document.querySelectorAll('#step-detail .step-content')];
if(stepBtns.length){
 const show=i=>{stepBtns.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));stepPanels.forEach((p,j)=>p.hidden=i!==j)};
 stepBtns.forEach((b,i)=>b.addEventListener('click',()=>show(i)));show(0);
}

// "לתיאום שיחה" מתוך כרטיס שירות: בחירת סוג השירות בטופס
const typeSel=document.querySelector('select[name=type]');
document.querySelectorAll('[data-type]').forEach(a=>a.addEventListener('click',()=>{if(typeSel)typeSel.value=a.dataset.type}));

// טופס פנייה: נשלח דרך Formspree ישירות למייל המשרד
const form=document.getElementById('contact-form');
if(form){
 const FORMSPREE_ID='xyejnwqp',status=document.getElementById('form-status');
 form.addEventListener('submit',async e=>{e.preventDefault();const fd=new FormData(form),v=Object.fromEntries(fd),btn=form.querySelector('button[type=submit]');
  btn.disabled=true;status.textContent='שולח...';
  try{fd.append('_subject','פנייה מהאתר – '+v.type);
   const r=await fetch('https://formspree.io/f/'+FORMSPREE_ID,{method:'POST',body:fd,headers:{Accept:'application/json'}});
   if(r.ok){form.reset();status.textContent='תודה! הפנייה התקבלה ונחזור אליכם בהקדם.'}
   else{const d=await r.json().catch(()=>({}));const errs=(d.errors||[]).map(x=>x.field==='email'?'כתובת האימייל אינה תקינה':x.message).filter(Boolean);
    status.textContent=(errs.length?errs.join(' · ')+'. ':'משהו השתבש בשליחה. ')+'אפשר גם להתקשר: 02-590-1130'}}
  catch{status.textContent='אין חיבור לרשת כרגע. אפשר להתקשר אלינו: 02-590-1130'}
  btn.disabled=false});
}

// סימון הקישור הפעיל בתפריט לפי האזור שבמסך (בדף הבית)
const navLinks=[...nav.querySelectorAll('a')],sections=document.querySelectorAll('main section[id]');
if(sections.length&&'IntersectionObserver' in window){const ob=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting)navLinks.forEach(l=>l.hash==='#'+e.target.id?l.setAttribute('aria-current','location'):l.removeAttribute('aria-current'))},{rootMargin:'-20% 0px -60% 0px'});sections.forEach(s=>ob.observe(s))}
