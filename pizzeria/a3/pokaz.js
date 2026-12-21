// Prywatny pokaz: strony i zdjecia leza na serwerze zaszyfrowane (AES-GCM), haslo odszyfrowuje je w przegladarce.
(async()=>{
if(location.protocol==='http:'&&!/^(localhost|127\.0\.0\.1)$/.test(location.hostname))return location.replace('https:'+location.href.slice(5))
const me=document.currentScript,R=new URL(me.dataset.root,location.href),V=me.dataset.v,SOL=me.dataset.sol,RUNDY=+me.dataset.rundy,SCHOWEK='pokaz-a3-'+SOL
const form=document.querySelector('form'),pole=document.querySelector('input'),info=document.querySelector('[role=alert]')
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),mem={get(){try{return localStorage.getItem(SCHOWEK)}catch{}},set(v){try{v?localStorage.setItem(SCHOWEK,v):localStorage.removeItem(SCHOWEK)}catch{}}}
const typy={html:'text/html',css:'text/css',js:'text/javascript',woff2:'font/woff2',webp:'image/webp',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png'}
const pobierz=async u=>{for(let i=0;;i++){try{const r=await fetch(u);if(!r.ok)throw Error(r.status);return await r.arrayBuffer()}catch(e){if(i>1)throw e;await new Promise(k=>setTimeout(k,500*(i+1)))}}}
const klucz=surowy=>crypto.subtle.importKey('raw',surowy,'AES-GCM',false,['decrypt'])
const odszyfruj=(k,b)=>crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},k,b.slice(12))
const strona=pobierz(new URL('strona.enc?v='+V,location.href));strona.catch(()=>0)

async function pokaz(k,tresc){
 const T=new TextDecoder(),baza=new URL('.',location.href),gotowe=new Map()
 const surowe=u=>pobierz(u.origin+u.pathname+'.enc?v='+V).then(b=>odszyfruj(k,b))
 const blob=(dane,u)=>URL.createObjectURL(new Blob([dane],{type:typy[u.pathname.split('.').pop()]}))
 const zasob=u=>{if(!gotowe.has(u.pathname))gotowe.set(u.pathname,surowe(u).then(d=>blob(d,u)));return gotowe.get(u.pathname)}
 const styl=async u=>{let s=T.decode(await surowe(u));const f=[...new Set([...s.matchAll(/url\(([^)]+)\)/g)].map(m=>m[1]))];const a=await Promise.all(f.map(x=>zasob(new URL(x.replace(/['"]/g,''),u))));f.forEach((x,i)=>s=s.split('url('+x+')').join('url('+a[i]+')'));return blob(s,u)}
 const d=new DOMParser().parseFromString(T.decode(tresc),'text/html'),teraz=[],potem=[]
 for(const e of d.querySelectorAll('[src],[srcset],[data-img],link[rel=stylesheet]'))for(const a of ['src','srcset','data-img','href']){
  const v=e.getAttribute(a);if(!v)continue
  const u=new URL(v,baza);if(!u.pathname.startsWith(R.pathname+'assets/'))continue
  const pilne=a==='data-img'||a==='href'||e.tagName==='SCRIPT'||(a==='srcset'?matchMedia(e.media||'all').matches:e.getAttribute('fetchpriority')==='high'&&![...(e.closest('picture')?.querySelectorAll('source')||[])].some(s=>matchMedia(s.media||'all').matches))
  if(pilne)teraz.push((a==='href'?styl(u):zasob(u)).then(x=>e.setAttribute(a,x)))
  else{e.removeAttribute(a);e.setAttribute('data-pokaz',a);potem.push(u)}
 }
 await Promise.all(teraz)
 const cofniecie=performance.getEntriesByType('navigation')[0]?.type==='back_forward',miejsce='pokaz-a3-y'+location.pathname
 document.open();document.write('<!doctype html>'+d.documentElement.outerHTML);document.close()
 if(document.readyState==='loading')await new Promise(r=>document.addEventListener('DOMContentLoaded',r,{once:true}))
 const luki=[...document.querySelectorAll('[data-pokaz]')];let n=0
 const zdjecia=Promise.all(Array.from({length:4},async()=>{while(n<potem.length){const i=n++,e=luki[i],a=e.dataset.pokaz;try{const x=await zasob(potem[i]);if(!e.hasAttribute(a))e.setAttribute(a,x);e.removeAttribute('data-pokaz')}catch(b){console.error('Nie wczytano zdjecia',b)}}}))
 addEventListener('pagehide',()=>{try{sessionStorage.setItem(miejsce,scrollY)}catch{}})
 await document.fonts.ready
 const y=cofniecie&&+sessionStorage.getItem(miejsce),cel=location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1)))
 let ruszone=false;for(const z of ['wheel','touchstart','keydown','pointerdown'])addEventListener(z,()=>ruszone=true,{once:true,passive:true})
 const ustaw=()=>{if(!ruszone)y?scrollTo(0,y):cel&&cel.scrollIntoView({behavior:'instant'})}
 requestAnimationFrame(ustaw);zdjecia.then(()=>setTimeout(ustaw,60))
}
const zapisany=mem.get()
if(zapisany){
 try{const k=await klucz(b64(zapisany));let t;const b=await strona;try{t=await odszyfruj(k,b)}catch{mem.set('')}
 if(t)return await pokaz(k,t)}catch(e){console.error(e);info.textContent='Nie udało się wczytać strony. Odśwież ją i spróbuj ponownie.'}
}
document.documentElement.classList.add('pytaj');pole.focus()
form.onsubmit=async e=>{
 e.preventDefault();const p=form.querySelector('button');p.disabled=true;p.textContent='Otwieram…';info.textContent=''
 try{
  const h=pole.value.toLowerCase().replaceAll('ł','l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().replace(/[\s\u2010-\u2015-]+/g,'-')
  const m=await crypto.subtle.importKey('raw',new TextEncoder().encode(h),'PBKDF2',false,['deriveBits'])
  const s=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:b64(SOL),iterations:RUNDY},m,256),k=await klucz(s),b=await strona
  let t;try{t=await odszyfruj(k,b)}catch{info.textContent='To hasło nie pasuje. Sprawdź litery i cyfry.';pole.select();return}
  mem.set(btoa(String.fromCharCode(...new Uint8Array(s))));await pokaz(k,t)
 }catch(x){console.error(x);info.textContent='Nie udało się wczytać strony. Odśwież ją i spróbuj ponownie.'}
 finally{p.disabled=false;p.textContent='Otwórz'}
}
})()
