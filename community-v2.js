(()=>{
const host='https://jihawik-1bac-ma.redopossum8.chatgpt.site',fr=location.pathname.startsWith('/fr/'),t=(a,b)=>fr?b:a;
function init(){
 const main=document.querySelector('main.main');if(!main||document.getElementById('community'))return;
 const el=document.createElement('section');el.id='community';el.setAttribute('aria-label',t('التواصل وإحصائيات جهويك','Contact et fréquentation'));
 el.innerHTML=`<style>
 #community{margin:1.3rem 0;padding:1rem 1.15rem;border:1px solid var(--line);background:var(--paper);border-radius:20px;display:flex;flex-wrap:wrap;align-items:center;gap:1rem;justify-content:space-between}
 #community a{display:inline-flex;align-items:center;gap:.4rem;min-height:44px;padding:.5rem .8rem;border-radius:12px;font-weight:700;font-size:.95rem;text-decoration:none}
 #community .jc-links{display:flex;gap:.55rem;flex-wrap:wrap}
 #community .jc-count{display:flex;align-items:center;gap:1.2rem;flex-wrap:wrap}
 #community strong{display:block;font-size:1.45rem;line-height:1.25;font-variant-numeric:tabular-nums}
 #community small{color:var(--muted);font-size:.86rem}#community .jc-note{width:100%;font-size:.8rem}
 #community i{display:inline-block;border-radius:50%;width:9px;height:9px;margin-inline-end:5px;background:#17ab7c}
 #community .jc-mail{color:var(--ink);background:var(--soft);overflow-wrap:anywhere}
 @media(max-width:580px){#community .jc-count{width:100%;justify-content:space-around}#community .jc-links{width:100%}#community a{flex:auto;justify-content:center}}
 @media print{#community{display:none}}
 </style>
 <div class="jc-links"><a href="https://wa.me/212636151312" target="_blank" rel="noopener noreferrer" style="background:#087952;color:white"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 17a10 10 0 1 1 4 4l-6 1z"/><path d="M8 7q-2 2 2 6t7 3l-3-3-1 1-4-4 1-1z"/></svg>WhatsApp <bdi dir="ltr">06 36 15 13 12</bdi></a><a class="jc-mail" href="mailto:elbariki4073@gmail.com"><span aria-hidden="true">✉</span><bdi dir="ltr">elbariki4073@gmail.com</bdi></a></div>
 <div class="jc-count"><div><strong>—</strong><small>${t('مجموع الزوار','Visiteurs cumulés')}</small></div><div><strong>—</strong><small><i></i>${t('متصلون الآن','En ligne')}</small></div></div><small class="jc-note"></small>`;
 const hero=main.querySelector('.hero');if(hero)hero.after(el);else main.querySelector('.foot')?.before(el);
 const [total,online]=el.querySelectorAll('strong'),note=el.querySelector('.jc-note');
 const disabled=()=>{total.textContent=online.textContent='—';note.textContent=t('الإحصائيات غير متاحة حالياً.','Statistiques momentanément indisponibles.')};
 let busy=false;
 async function ping(){
 if(document.hidden||busy)return;
 if(!navigator.onLine){disabled();return}
 busy=true;
 try{
 const k='jihawik-audience-v1',now=Date.now();let current=JSON.parse(localStorage.getItem(k)||'null');
 if(!current||now-current.time>120000)current={id:Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join(''),time:now};
 current.time=now;localStorage.setItem(k,JSON.stringify(current));
 const first=!localStorage.getItem('jihawik-counted-v1');
 const res=await fetch(host+'/api/audience',{method:'POST',body:current.id+'.'+Number(first),credentials:'omit',referrerPolicy:'origin',signal:AbortSignal.timeout(12000)});
 if(!res.ok)throw Error();const data=await res.json();
 if(!Number.isSafeInteger(data.visitors)||!Number.isSafeInteger(data.online))throw Error();
 localStorage.setItem('jihawik-counted-v1','1');
 total.textContent=data.visitors.toLocaleString('fr-FR');online.textContent=data.online.toLocaleString('fr-FR');
 note.textContent=t('تقدير للموقعين معاً حسب المتصفح في كل موقع منذ بدء العدّ. المتصلون خلال آخر دقيقتين.','Deux sites réunis · estimation par navigateur et par site depuis l’activation. Activité des deux dernières minutes.');
 }catch{disabled()}finally{busy=false}
 }
 ping();setInterval(ping,45000);document.addEventListener('visibilitychange',ping);window.addEventListener('online',ping);window.addEventListener('offline',disabled);
}
function start(){
 if(document.documentElement.dataset.theme){init();return}
 const observer=new MutationObserver(()=>{if(document.documentElement.dataset.theme){observer.disconnect();init()}});
 observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
 setTimeout(()=>{observer.disconnect();init()},9000);
}
if(document.readyState==='complete')start();else window.addEventListener('load',start,{once:true});
})();
