const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)]
function update(d=new Date()){
 const pl=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Warsaw',hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit'}).formatToParts(d).map(s=>[s.type,s.value]))
 const date=pl.year+'-'+pl.month+'-'+pl.day,h=+pl.hour,day=new Date(date+'T12:00Z').getUTCDay()
 let end=['2026-12-31','2027-01-01'].includes(date)?20:day===0?19:day>=3?20:0
 let breaktime=date>='2026-12-21'&&date<='2026-12-30'
 const open=!breaktime&&h>=12&&h<end
 all('[data-hours]').forEach(x=>{x.textContent=breaktime?'Przerwa do 30.12 · wracamy 31.12 o 12:00':!end?'Dziś zamknięte · otwieramy w środę o 12:00':h<12?'Dziś otwarte 12:00–'+end+':00':open?'Otwarte dziś do '+end+':00':'Dziś już zamknięte';x.parentNode.classList.toggle('open',open);x.parentNode.classList.toggle('przerwa',breaktime)})
 all('[data-holiday]').forEach(x=>x.hidden=date>'2027-01-01')
}
update();setInterval(()=>update(),30000)
function fly(open){$('#fly').hidden=!open;$('#toggle').setAttribute('aria-expanded',open)}
$('#toggle')?.addEventListener('click',()=>fly($('#fly').hidden))
document.addEventListener('click',e=>{if($('#fly')&&!e.target.closest('#toggle'))fly(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#fly')&&!$('#fly').hidden){fly(false);$('#toggle').focus()}})
all('.gallery').forEach(g=>{const btns=[...g.querySelectorAll('button')];btns.forEach((b,i)=>b.onclick=()=>{btns.forEach(k=>k.setAttribute('aria-pressed',k===b));g.querySelectorAll('figure').forEach((f,j)=>f.hidden=j!==i)})})
all('details').forEach(d=>d.ontoggle=()=>{if(d.open){let i=$('.panels img');i.src=d.dataset.img;i.alt=d.dataset.alt}})
const input=$('.filter input')
function norm(s){return s.toLowerCase().replaceAll('ł','l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()}
function filter(){
 const q=norm(input.value);let n=0
 all('.group').forEach(g=>{
 let found=0
 g.querySelectorAll('.price').forEach(x=>{const text=norm(g.querySelector('h2').textContent+' '+x.textContent);x.hidden=!q.split(/\s+/).every(term=>text.includes(term));if(!x.hidden)found++})
 g.querySelectorAll('.course').forEach(c=>c.hidden=!c.querySelector('.price:not([hidden])'))
 const cake=g.querySelector('.cakeNote')
 if(cake){
  const showCake=q&&(norm(cake.textContent).includes(q)||q==='ciasto')
  cake.hidden=!!q&&!showCake
  if(showCake){cake.closest('.course').hidden=false;found++}
 }
 g.hidden=!found;n+=found
 })
 $('.result').textContent=!q?'':n?'Wyniki · '+n:'Brak wyników. Spróbuj innej nazwy lub składnika.'
}
if(input){input.oninput=filter;all('.categories a').forEach(x=>x.onclick=()=>{input.value='';filter()})}



// Zdjęcie dania: nowe kładzie się na poprzednim i zostaje, dopóki nie wskaże się następnego
all('.price[data-foto]').forEach(x=>{
 const zdjecia=x.closest('.course').querySelector('.foodphoto'),moje=zdjecia.querySelector('.podmiana[data-foto="'+x.dataset.foto+'"]')
 const pokaz=()=>{if(zdjecia.lastElementChild===moje&&moje.classList.contains('widac'))return;zdjecia.append(moje);moje.classList.add('widac')}
 x.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')pokaz()})
 x.addEventListener('click',pokaz)
})
const trail=$('.history')
if(trail){
 const frame=$('.pinned'),steps=all('.step'),dots=all('.steps button')
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 let active=-1,span=0,live=false
 function activate(i){
  if(active===i)return
  active=i
  steps.forEach((s,j)=>{s.classList.toggle('now',j===i);s.classList.toggle('before',j<i);s.setAttribute('aria-hidden',String(live&&i!==j));dots[j].setAttribute('aria-pressed',String(j===i))})
 }
 function draw(){
  if(!live)return
  const progress=Math.max(0,Math.min(1,-trail.getBoundingClientRect().top/span))
  activate(Math.min(steps.length-1,Math.floor(progress*steps.length)))
  frame.style.setProperty('--pos',(progress*100)+'%')
 }
 function measure(){
  live=!motion.matches&&innerHeight>=570&&CSS.supports('position','sticky')
  trail.classList.toggle('live',live)
  active=-1
  if(live){
   span=Math.round(frame.offsetHeight*(document.body.matches('.v1,.v2')?1.55:3.1))
   trail.style.height=frame.offsetHeight+span+'px'
   if(steps.some(s=>s.scrollHeight>s.clientHeight+3||s.querySelector('div').offsetHeight>s.offsetHeight-10)){
    live=false;trail.classList.remove('live')
   }
  }
  if(!live){trail.style.height='';activate(0)}else draw()
 }
 dots.forEach((dot,i)=>dot.onclick=()=>{
  const top=scrollY+trail.getBoundingClientRect().top+(i+.46)*span/steps.length
  scrollTo({top,behavior:'instant'})
  activate(i)
 })
 document.fonts.ready.then(measure)
 measure()
 let pending=false
 addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;draw()})}},{passive:true})
 addEventListener('resize',measure);motion.addEventListener('change',measure)
}




