/* תפריט נגישות – פירר ניהול ופיקוח. ללא צד שלישי; ההגדרות נשמרות בדפדפן. */
(function(){
const KEY='firer-a11y',root=document.documentElement;
const opts=[
 ['contrast','ניגודיות גבוהה','<circle cx="12" cy="12" r="9"/><path d="M12 3v18" /><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>'],
 ['gray','גווני אפור','<circle cx="12" cy="12" r="9"/><path d="M5 12h14"/>'],
 ['links','הדגשת קישורים','<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'],
 ['readable','גופן קריא','<path d="M4 20 10 4h1l6 16M6.5 14h8"/>'],
 ['spacing','ריווח טקסט','<path d="M4 6h16M4 12h16M4 18h16"/>'],
 ['noanim','עצירת אנימציות','<rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/>'],
 ['cursor','סמן גדול','<path d="M5 3l14 8-6 2-3 6z"/>'],
 ['headings','הדגשת כותרות','<path d="M6 4v16M18 4v16M6 12h12"/>']
];
let st={};try{st=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
function apply(){opts.forEach(([k])=>root.classList.toggle('a11y-'+k,!!st[k]));root.style.setProperty('--a11y-zoom',1+(st.font||0)*0.12);root.classList.toggle('a11y-zoomed',!!st.font);
 try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}
 document.querySelectorAll('.a11y-opt').forEach(b=>b.setAttribute('aria-pressed',!!st[b.dataset.k]));
 const f=document.getElementById('a11y-font-val');if(f)f.textContent=Math.round((1+(st.font||0)*0.12)*100)+'%';}
apply();
const svg=p=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
const wrap=document.createElement('aside');wrap.setAttribute('aria-label','נגישות');wrap.className='a11y-widget';
wrap.innerHTML='<button class="a11y-toggle" type="button" aria-expanded="false" aria-controls="a11y-panel" aria-label="תפריט נגישות">'+svg('<circle cx="12" cy="4.5" r="1.8" fill="currentColor" stroke="none"/><path d="M5 8.5l7 1.5 7-1.5M12 10v5m0 0-3.5 6M12 15l3.5 6"/>')+'</button>'+
'<div class="a11y-panel" id="a11y-panel" role="dialog" aria-modal="false" aria-labelledby="a11y-title" hidden>'+
'<div class="a11y-head"><strong id="a11y-title">תפריט נגישות</strong><button type="button" class="a11y-close" aria-label="סגירת תפריט הנגישות">✕</button></div>'+
'<div class="a11y-font" role="group" aria-label="גודל טקסט"><span>גודל טקסט</span><button type="button" data-f="-1" aria-label="א- הקטנת טקסט">א-</button><output id="a11y-font-val">100%</output><button type="button" data-f="1" aria-label="א+ הגדלת טקסט">א+</button></div>'+
'<div class="a11y-grid">'+opts.map(([k,t,p])=>'<button type="button" class="a11y-opt" data-k="'+k+'" aria-pressed="false">'+svg(p)+'<span>'+t+'</span></button>').join('')+'</div>'+
'<button type="button" class="a11y-reset">איפוס הגדרות</button>'+
'<a class="a11y-statement" href="/accessibility/">הצהרת נגישות</a></div>';
document.body.appendChild(wrap);
const tg=wrap.querySelector('.a11y-toggle'),pn=wrap.querySelector('.a11y-panel');
function open(o){pn.hidden=!o;tg.setAttribute('aria-expanded',o);if(o)pn.querySelector('button').focus();else tg.focus()}
tg.addEventListener('click',()=>open(pn.hidden));
wrap.querySelector('.a11y-close').addEventListener('click',()=>open(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!pn.hidden)open(false)});
document.addEventListener('click',e=>{if(!pn.hidden&&!wrap.contains(e.target))open(false)});
wrap.querySelectorAll('.a11y-opt').forEach(b=>b.addEventListener('click',()=>{st[b.dataset.k]=!st[b.dataset.k];apply()}));
wrap.querySelectorAll('[data-f]').forEach(b=>b.addEventListener('click',()=>{st.font=Math.max(0,Math.min(4,(st.font||0)+Number(b.dataset.f)));apply()}));
wrap.querySelector('.a11y-reset').addEventListener('click',()=>{st={};apply()});
apply();
})();
