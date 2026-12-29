const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)]
const przerwy=JSON.parse($('#przerwy').textContent)
const wpis=d=>przerwy.find(([od,kon])=>od<=d&&d<=kon)
const tydzien=d=>new Date(d+'T12:00Z').getUTCDay(),nastepny=d=>new Date(Date.parse(d+'T12:00Z')+864e5).toISOString().slice(0,10)
function godziny(d){const p=wpis(d),t=tydzien(d);return p?p[2]&&p.slice(2):t===0?['12:00','19:00']:t>=3&&['12:00','20:00']}
function otwarcie(d){for(let i=0;i<90;i++){d=nastepny(d);if(godziny(d))return d}}
const krotko=d=>d.slice(8)+'.'+d.slice(5,7)
function update(d=new Date()){
 const pl=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Warsaw',hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).formatToParts(d).map(s=>[s.type,s.value]))
 const date=pl.year+'-'+pl.month+'-'+pl.day,h=pl.hour+':'+pl.minute,g=godziny(date),p=wpis(date),breaktime=!!p&&!p[2],dalej=otwarcie(date)
 const open=!!g&&h>=g[0]&&h<g[1]
 const kiedy=dalej?godziny(dalej)[0]:''
 const text=breaktime?'Przerwa do '+krotko(p[1])+(dalej?' · wracamy '+krotko(dalej)+' o '+kiedy:''):!g?'Dziś zamknięte'+(dalej?' · otwieramy '+['w niedzielę','w poniedziałek','we wtorek','w środę','w czwartek','w piątek','w sobotę'][tydzien(dalej)]+' o '+kiedy:''):h<g[0]?'Dziś otwarte '+g[0]+'–'+g[1]:open?'Otwarte dziś do '+g[1]:'Dziś już zamknięte'
 all('[data-hours]').forEach(x=>{x.textContent=text;x.parentNode.classList.toggle('open',open);x.parentNode.classList.toggle('przerwa',breaktime)})
 all('[data-do]').forEach(x=>x.hidden=date>x.dataset.do)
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




