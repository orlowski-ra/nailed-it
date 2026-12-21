(()=>{
const q=(s,r=document)=>[...r.querySelectorAll(s)]
// Status otwarcia (czas warszawski). Do podgladu innego dnia: ?teraz=2026-12-16T15:00
const par=new URLSearchParams(location.search).get('teraz'),pod=par&&new Date(par)
const z=pod&&!isNaN(pod)?pod:new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Warsaw'}))
const G={0:19,3:20,4:20,5:20,6:20},D=['w niedzielę','w poniedziałek','we wtorek','w środę','w czwartek','w piątek','w sobotę'],M=['stycznia','lutego','marca','kwietnia','maja','czerwca','lipca','sierpnia','września','października','listopada','grudnia']
const k=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')
const przerwa=d=>k(d)>='2026-12-21'&&k(d)<='2026-12-30',zamyka=d=>przerwa(d)?0:G[d.getDay()]||0
const h=z.getHours(),c=zamyka(z),otwarte=c&&h>=12&&h<c
let t
if(otwarte)t=`Dziś otwarte do ${c}:00`
else if(c&&h<12)t=`Dziś otwieramy o 12:00`
else{let i=1,e;do{e=new Date(z);e.setDate(z.getDate()+i++)}while(!zamyka(e))
 const kiedy=i===2?'jutro':D[e.getDay()]+(przerwa(z)||i>7?` ${e.getDate()} ${M[e.getMonth()]}`:'')
 t=`${przerwa(z)?'Przerwa świąteczna':'Teraz zamknięte'}. Otwieramy ${kiedy} o 12:00`}
q('[data-stan]').forEach(p=>{p.lastElementChild.textContent=t.replace(/ (w|we|o) /g,' $1\u00a0').replace(/(\d) ([a-zś])/g,'$1\u00a0$2');p.classList.toggle('swieci',!!otwarte)})
q('.k-lampa').forEach(p=>p.classList.toggle('ciemna',!otwarte))
q('[data-do]').forEach(p=>{if(k(z)>p.dataset.do)p.hidden=true})

// Jedyny ruch na stronie: przy zdaniu "Potem zapalaja sie lampki" sznur rozswietla sie zarowka po zarowce.
const spokoj=matchMedia('(prefers-reduced-motion:reduce)').matches
if(!spokoj&&'IntersectionObserver'in window){
 const io=new IntersectionObserver(w=>w.forEach(x=>{if(x.isIntersecting){x.target.classList.remove('czeka');io.unobserve(x.target)}}),{rootMargin:'0px 0px -18% 0px'})
 q('.g3').forEach(g=>{if(g.getBoundingClientRect().top>innerHeight*.8){g.classList.add('czeka');io.observe(g)}})
}

// Spis tresci na telefonie zamyka sie po wyborze
q('.wiecej').forEach(d=>{d.addEventListener('click',e=>{if(e.target.closest('a'))d.open=false});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&d.open){d.open=false;d.querySelector('summary').focus()}});document.addEventListener('click',e=>{if(!d.contains(e.target))d.open=false})})

// Wiadomosc o warsztatach
q('[data-list]').forEach(f=>{const a=document.querySelector('[data-sms]'),baza=a.href.split('body=')[0]
 const pisz=()=>{const v=n=>f.elements[n].value.trim()||'…';a.href=baza+'body='+encodeURIComponent(`Dzień dobry, pytam o warsztaty pizzy dla dzieci. Termin: ${v('termin')}. Liczba dzieci: ${v('ile')}. Wiek: ${v('wiek')}.`)}
 f.addEventListener('input',pisz);f.addEventListener('submit',e=>{e.preventDefault();pisz();a.focus()})})

// Szukanie w karcie: bez ogonkow, po wszystkich slowach
const s=document.getElementById('szukaj')
if(s){const n=x=>x.toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f’']/g,'')
 const poz=q('[data-s]').map(e=>[e,n(e.dataset.s)]),dz=q('.dzial'),karta=document.querySelector('.m-karta'),wyn=document.querySelector('[data-wynik]'),nic=document.querySelector('[data-nic]')
 const szukaj=()=>{const w=n(s.value).split(/\s+/).filter(Boolean);let ile=0
  poz.forEach(([e,x])=>{const jest=w.every(y=>x.includes(y));e.hidden=!jest;ile+=jest})
  dz.forEach(d=>d.hidden=!d.querySelector('[data-s]:not([hidden])'))
  q('.dwie>div').forEach(d=>d.hidden=!d.querySelector('[data-s]:not([hidden])'))
  karta.classList.toggle('szuka',w.length>0);nic.hidden=ile>0
  wyn.textContent=w.length&&ile?`Znalezione w karcie: ${ile}`:''}
 s.addEventListener('input',()=>{szukaj();const g=karta.getBoundingClientRect().top,p=document.querySelector('.pasek').offsetHeight;if(s.value&&g<p-4)scrollTo(0,scrollY+g-p)})
 if(s.value)szukaj()
 const l=q('.pasek nav a'),pasek=l[0].parentNode
 l.forEach(a=>a.addEventListener('click',()=>{if(s.value){s.value='';szukaj()}}))
 const gdzie=()=>{const y=document.querySelector('.pasek').offsetHeight+60;let naj=null,nt=-1e9;dz.forEach(d=>{const r=d.getBoundingClientRect();if(!d.hidden&&r.top<=y&&r.bottom>y&&r.top>nt){nt=r.top;naj=d}})
  l.forEach(a=>{const tu=naj&&a.hash==='#'+naj.id;if(tu&&!a.hasAttribute('aria-current')){a.setAttribute('aria-current','true');pasek.scrollTo({left:a.offsetLeft-pasek.offsetWidth/2+a.offsetWidth/2,behavior:spokoj?'auto':'smooth'})}else if(!tu)a.removeAttribute('aria-current')});if(!naj)pasek.scrollLeft=0}
 let r=0;addEventListener('scroll',()=>{if(!r)r=requestAnimationFrame(()=>{r=0;gdzie()})},{passive:true});gdzie()}
})()
