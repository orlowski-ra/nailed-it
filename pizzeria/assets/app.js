const [imgs,pizzas,extra]=[{"1": BAZA+"879eeaf953.jpg", "3": BAZA+"993d64243c.jpg", "6": BAZA+"af5e6ad829.jpg", "14": BAZA+"8ff5f1dfae.png", "23": BAZA+"753f0ecd2a.webp", "25": BAZA+"9437da9510.webp", "27": BAZA+"e4234d9fb9.webp", "30": BAZA+"dafd25af8f.webp", "34": BAZA+"7bb00fddc5.webp", "37": BAZA+"b5a0e37148.webp", "40": BAZA+"9a9201b4f7.webp", "41": BAZA+"3448feed8e.webp", "42": BAZA+"11bcec8eb1.webp", "45": BAZA+"d4cd4b857e.webp", "47": BAZA+"ea3167885e.webp", "50": BAZA+"4a83cc5d59.webp", "51": BAZA+"216e8c972c.webp", "55": BAZA+"c6b0349ce5.webp", "57": BAZA+"7d278b6b46.webp", "125": BAZA+"ebd5549c9e.webp", "126": BAZA+"74db24a62a.webp"}, [["Focaccia", "–", "23", "oliwa extra virgin, sól, rozmaryn"], ["Solo", "27", "37", "sos, mozzarella"], ["Margherita", "29", "39", "sos, mozzarella fior di latte (biała)"], ["Funghi", "31", "41", "sos, mozzarella, pieczarki"], ["Cotto", "32", "42", "sos, mozzarella, szynka włoska gotowana"], ["Pepperoni", "32", "42", "sos, mozzarella, salami pepperoni"], ["Hawajska", "34", "44", "sos, mozzarella, szynka włoska gotowana, ananas"], ["Capricciosa", "35", "45", "sos, mozzarella, szynka włoska gotowana, pieczarki"], ["Wegetariańska", "36", "47", "sos, mozzarella, oliwki czarne, cebula, pieczarki, pomidorki koktajlowe, rukola"], ["Spianata Pikante", "37", "47", "sos, mozzarella, pikantne salami"], ["Diabelsko ostra", "38", "49", "sos ostry, mozzarella, salami pepperoni, papryczki jalapeno, oliwki czarne, tabasco"], ["Wiejska", "39", "50", "sos, mozzarella, kiełbasa, cebula, pieczarki, papryka, ogórki korniszony"], ["Parmeńska", "40", "51", "sos, mozzarella, szynka prosciutto crudo, rukola, ser Grana Padano"], ["Tuńczyk", "40", "51", "sos, mozzarella, tuńczyk, cebula, czarne oliwki, rukola, pomidorki koktajlowe"], ["Chorizo", "40", "51", "sos, mozzarella, chorizo, kapary, tabasco, miód"], ["BBQ", "41", "52", "sos BBQ, mozzarella, pepperoni, boczek, cebula, kukurydza"], ["4 sery", "42", "53", "sos, mozzarella, gorgonzola, provolone, parmigiano reggiano"], ["Pasterska", "42", "53", "sos, mozzarella, dojrzewający ser kozi, czerwona cebula, czarne oliwki, rukola, pomidorki cherry"], ["Kozi ser", "42", "53", "sos, mozzarella, boczek, dojrzewający ser kozi, daktyle, ser Grana Padano"], ["’Nduja", "44", "54", "sos, mozzarella, czerwona cebula, czarne oliwki, kapary, pikantna kiełbasa ’nduja"], ["Anchois", "44", "54", "sos, mozzarella, anchois, czarne oliwki, kapary, ser Grana Padano"], ["Słodka gruszka", "45", "56", "sos śmietanowy, mozzarella fior di latte, gruszka, gorgonzola, orzechy włoskie, miód"], ["Góralska", "46", "57", "sos, mozzarella, oscypek, bekon, cebula czerwona, żurawina suszona"]], [["Autorski sos pomidorowy lub czosnkowy, ręcznie robiony z naturalnych składników", "5 zł"], ["Dodatek warzywny", "5 zł"], ["Dodatek mięsny", "7 zł"], ["Dodatek serowy", "8 zł"], ["Karafka wody gazowanej lub niegazowanej, 1 l", "17 zł"], ["Domowa lemoniada cytrynowo-pomarańczowa (sezonowa), 0,35 l", "15 zł"], ["San Pellegrino, 0,33 l", "12 zł"], ["Coca-Cola, Fanta, Sprite, 0,25 l", "12 zł"], ["Sok Cappy, 0,25 l", "12 zł"], ["Napoje gazowane, 0,33 l", "12 zł"], ["Woda gazowana lub niegazowana, 0,33 l", "9 zł"], ["Herbata czarna lub smakowa", "10 zł"], ["Herbata zimowa (sezonowa)", "15 zł"], ["Espresso", "10 zł"], ["Americano", "12 zł"], ["Cappuccino", "14 zł"], ["Latte", "15 zł"], ["Tiramisu", "22 zł"], ["Lody Sammontana", "12 zł"], ["Kieliszek wina czerwonego lub białego (wytrawne, półwytrawne, półsłodkie)", "24 zł"], ["Wino grzane (sezonowe)", "22 zł"], ["Aperol Spritz", "20 zł"], ["Prosecco", "15 zł"], ["Piwo w butelce, 0,5 l", "22 zł"], ["Piwo w butelce, 0,3 l", "18 zł"]]];
function inlineCard(j){
 panel.close()
 const section=$('.specials')
 if(!$('#fullcard')){
  section.classList.add('expanded')
  section.querySelector('.headmenu button').outerHTML='<button data-act="fold" class="linebtn" aria-expanded="true" aria-controls="fullcard">Zwiń kartę ↑</button>'
  section.insertAdjacentHTML('beforeend',`<div id="fullcard">
   <div class="priceinfo">Serwis na miejscu 4 zł za zamówienie. Od 6 osób 10%.</div>
   <div class="jumpbar">${['Pizza','Kurczak','Napoje','Desery'].map((n,i)=>btn('jump'+i,n,'')).join('')}${btn('fold','↑','foldtop')}</div>
   <div id="cat0"><h3>Pizza</h3><input type="search" aria-label="Szukaj pizzy po nazwie lub składnikach" placeholder="Szukaj pizzy lub składnika"><div class="pies"></div><p>O pizzę miesiąca zapytaj w lokalu.</p>${portion('Dodatki',0,4)}</div>
   <div id="cat1"><h3>Kurczak</h3><p>${sides}</p>${sets.map((n,i)=>'<div class="row item">'+photo(i?30:1)+'<span>'+n+'</span><b>40 zł</b></div>').join('')}</div>
   <div id="cat2">${portion('Drinki i prosecco',21,23)+portion('Na zimno',4,11)+portion('Na gorąco',11,17)+portion('Wino',19,21)+portion('Piwo',23)}</div>
   <div id="cat3">${portion('Desery',17,19)}</div>
   <p>O alergeny zapytaj obsługę.</p>${btn('fold','Zwiń kartę ↑','linebtn')}</div>`)
  $('.foldtop').setAttribute('aria-label','Zwiń kartę')
  const filter=$('#cat0 input')
  filter.oninput=()=>{
   let found=pizzas.filter(([n,,,d])=>clean(n+' '+d).includes(clean(filter.value)))
   $('.pies').innerHTML='<div class="dish sizes"><span aria-live="polite">'+(filter.value?'Wyniki · '+found.length:'Ceny w zł')+'</span><b>27 cm</b><b>33 cm</b></div>'+ (found.map(([n,x,y,d])=>'<div class="dish"><strong>'+n+'</strong><b>'+x+'</b><b>'+y+'</b><div>'+d+'</div></div>').join('')||'<p>Brak wyników. Spróbuj innego składnika.</p>')
  }
  filter.oninput()
 }
 section.querySelector('.headmenu button').focus({preventScroll:true})
 if(j)jumpCard(j)
 else section.scrollIntoView()
}
function jumpCard(j){
 const part=$('#cat'+j)
 part.tabIndex=-1
 part.focus({preventScroll:true})
 part.scrollIntoView()
}
function foldCard(){
 const pos=$('.specials').getBoundingClientRect().top
 $('.specials').outerHTML=specials()
 routeTo('')
 $('.headmenu button').focus({preventScroll:true})
 if(pos<0) $('.specials').scrollIntoView()
}
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.open&&$('#fullcard')&&!e.target.matches('input'))foldCard()})


const $=s=>document.querySelector(s),root=$('#root'),panel=$('#panel'),phone='tel:+48796978752',place='ChIJwSTS7nO3HkcRe5dLF4SJkVU',map='https://www.google.com/maps/dir/?api=1&destination=Ko%C5%9Bcielna+Droga+14a+%C5%81omianki&destination_place_id='+place,reviews='https://www.google.com/maps/search/?api=1&query=Pizza+Łomianki&query_place_id='+place;
const variants={A:['Wieczór pod jabłoniami','Ogród i atmosfera',25],C:['Z wizytą u znajomych','Gospodarze i ich historia',45],D:['Przewijaj i odkrywaj','Fotografie na cały ekran',3],E:['Przy naszym stole','Gospodarze i wieczór w ogrodzie',51]};
const labels={1:'Polędwiczki z frytkami i surówką',3:'Pizza na stole z widokiem na ogród',6:'Pizza z salami i bazylią',8:'Dwie połówki pizzy na jednym cieście',11:'Gospodarz w kuchni z plakatem akcji charytatywnej',14:'Oryginalny znak Pizza Łomianki Foodtruck',21:'Pizza z bazylią i białym serem',23:'Stoły i leżaki pod drzewami',25:'Wieczór pod lampkami w ogrodzie z placem zabaw',27:'Wieczorne światła w restauracji',30:'Kurczak z frytkami',34:'Stół w bieli przygotowany na przyjęcie',37:'Widok z sali na kuchnię',40:'Przygotowanie pizzy w kuchni',42:'Pomarańczowy drink przy ogrodzie',41:'Nakryty stół pod dachem',45:'Gospodynie w kuchni pizzerii',47:'Ogrzewacze między stolikami',50:'Światła pizzerii zimą',51:'Jabłoń o zmroku',55:'Dwa kieliszki w ogrodzie',57:'Widok z sali na ogród'};
const paths={clock:"M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l4 2",arrow:'M3 12h17m-6-6 6 6-6 6',down:'M12 3v18m-7-7 7 7 7-7',pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',menu:'M4 3h7v18H4zM11 3h9v18h-9M15 8h2m-2 4h2',tel:'M4 3l4 0 2 5-3 2q2 5 7 7l2-3 5 2v4C12 23 1 12 4 3Z',bars:'M2 7h20M2 16h20',close:'M4 4l16 16M20 4 4 20',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',plus:'M4 12h16M12 4v16',left:'M21 12H4m6-6-6 6 6 6'};
const ic=k=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
function photo(i,cls=''){return '<img class="'+cls+'" alt="'+labels[i]+'" src="'+imgs[i]+'">'}
function btn(a,t,cl='cta'){return '<button type="button" class="'+cl+'" data-act="'+a+'">'+t+'</button>'}
function link(h,t,cl=''){return '<a class="'+cl+'" href="'+h+'" '+(h.startsWith('http')?'target="_blank" rel="noopener"':'')+'>'+t+'</a>'}
const stars=link(reviews,'<span>★★★★★</span> 4,9 w Google · 700+ ocen','stars');
const menuBtn=btn('menu','Zobacz menu '+ic('arrow')),eventBtn=btn('events','Zaplanuj spotkanie '+ic('arrow'),'linebtn');
const address=link(map,ic('pin')+'Kościelna Droga 14a, Łomianki','address');
let v;
function intro(){return `<div class="deck"><div class="row"><b>Pizzeria Łomianki</b><small>Prototypy &nbsp; / &nbsp; A · C · D · E</small></div><h1>Cztery spojrzenia<br>na <i>jedno miejsce.</i></h1><p>Wybierz stronę. Do porównania wrócisz przez ikonę czterech kwadratów.</p><div class="tiles">${Object.entries(variants).map(([k,[h,s,i]])=>link(k.toLowerCase()+'/',photo(i)+'<strong>'+k+'</strong><div><small>'+s+'</small><h2>'+h+'</h2>'+ic('arrow')+'</div>',k)).join('')}</div><aside>Wersja do rozmowy z gospodarzami · Dane i zdjęcia do zatwierdzenia przed publikacją. Połączenia i mapy prowadzą do prawdziwego lokalu.</aside></div>`}
function header(){return `<header><div class="row">${link('./','Pizzeria Łomianki','brand')}<nav>${btn('menu','Menu','')+btn('place','Nasze miejsce','')+btn('events','Przyjęcia','')+btn('kids','Warsztaty','')+btn('contact','Godziny i kontakt','')}</nav><div class="tools">${link(phone,ic('tel')+'<span>796 978 752</span>','phone')}<button class="bars" aria-label="Nawigacja" data-act="nav">${ic('bars')}</button><a href="../" class="switch" aria-label="Wszystkie projekty" title="Wszystkie projekty">${ic('grid')}</a></div></div></header>`}
const branch=`<svg class="twig" viewBox="0 0 110 46" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 12Q49 59 108 9M24 28v8m30-5v7m30-14v8"/><g fill="currentColor"><circle cx="24" cy="36" r="3"/><circle cx="54" cy="39" r="3"/><circle cx="84" cy="33" r="3"/></g></svg>`;
const note='Rodzinna pizzeria z ogrodem, placem zabaw i ogrzewaną salą.';
function opening(){
 if(v==='A'||v==='E'){
 const family=v==='E'
 return `<section class="vista">
 <picture class="orchard"><source media="(max-aspect-ratio: 4/5)" srcset="${imgs[126]}"><img class="garden-full" src="${imgs[125]}" alt="${labels[25]}"></picture>
 <div class="greeting">${family?'<div class="hello">Cześć, sąsiedzi!</div><h1>Wpadnijcie <i>na pizzę.</i></h1>':'<small>Łomianki &nbsp; · &nbsp; Kościelna Droga 14a</small><h1>Tu się dobrze <i>siedzi.</i></h1>'}</div>
 ${family?'<button data-act="place" class="faces" aria-label="Poznaj gospodarzy">'+photo(45)+'</button>':''}
 <div class="welcome"><p>${family?'Zapraszamy do stołu pod jabłoniami. W chłodne dni rozgośćcie się w naszej sali.':note}</p><div class="actions">${family?btn('menu','Menu i ceny '+ic('down'))+btn('place','Poznajmy się '+ic('arrow'),'linebtn'):menuBtn+eventBtn}</div>${stars}</div>
 </section>`
 }
 if(v==='C')return `<section class="album"><div><div class="pen">Cześć, sąsiedzi!</div><h1>Wpadnijcie<br>do nas<span>.</span></h1><p>W naszej rodzinnej pizzerii możecie usiąść w ogrodzie pod jabłoniami albo w ciepłej sali.</p><div class="actions">${menuBtn+btn('place','Poznajmy się '+ic('arrow'),'linebtn')}</div>${stars}</div><figure>${photo(45)}<figcaption>U nas w kuchni ♡</figcaption><div>${photo(3)}</div></figure></section>`
 return ''
}
const garden=[57,'Pod jabłoniami','Stolik przy placu zabaw.','Wy siadacie pod jabłonią, a dzieci mogą pobiec na zjeżdżalnię. Kiedy robi się chłodno, zapraszamy do ogrzewanej sali.','place','Obejrzyj ogród i salę'];
const people=[45,'Nasza historia','Tak się tu zaczęło.','Zaczynaliśmy w food trucku. Dziś mamy rodzinną restaurację z ogrodem. Najbardziej nas cieszy, kiedy wracacie z całą rodziną.','place','Zajrzyj do nas'];
const events=[34,'Przyjęcia i wigilie','Przy jednym stole.','Rodzinny obiad, urodziny czy firmowa wigilia w Łomiankach? Powiedzcie, ile osób planujecie zaprosić i kiedy. Ustalimy menu i miejsce.','events','Zapytaj o termin'];
const kids=[40,'Warsztaty dla dzieci','Małe ręce w kuchni.','Organizujemy warsztaty dla dzieci. Podaj wiek uczestników i wielkość grupy. Omówimy program, czas i koszt spotkania.','kids','Zaplanuj warsztaty'];
const food=[3,'Nasza pizza','Pierwszy kawałek dla Ciebie.','Od prostej Margherity po chorizo z miodem. Zerknij do karty i wybierz, czym się podzielicie.','menu','Pełne menu'];
const chicken=[1,'Poza pizzą','Dzisiaj kurczak?','Polędwiczki albo skrzydełka teriyaki. Do każdego zestawu podajemy frytki, surówkę i sos. Zestaw 40 zł.','food1','Zobacz dania'];
const drink=[55,'Drinki i wino','Zostaniecie jeszcze chwilę?','Aperol Spritz za 20 zł, Prosecco za 15 zł albo sezonowa domowa lemoniada.','food2','Karta napojów'];
function questions(){return '<section class="letters"><small>Przed wizytą</small><h2>Pytacie nas…</h2>'+[
['Czy można usiąść zimą?', 'Tak, zimą zapraszamy do ogrzewanej sali. '+btn('place','Obejrzyj zdjęcia','linebtn')],
['A jeśli ktoś nie ma ochoty na pizzę?', 'Polędwiczki lub skrzydełka teriyaki z frytkami, surówką i sosem kosztują 40 zł za zestaw. '+btn('food1','Zobacz dania','linebtn')],
['Jak umówić rodzinne spotkanie?', 'Najłatwiej zadzwonić. Dajcie znać, kiedy chcecie wpaść i ile osób będzie przy stole. '+btn('events','Przygotuj pytanie','linebtn')],
['Jak do Was trafić?',address]
].map(([q,t])=>'<details><summary>'+q+ic('plus')+'</summary><div>'+t+'</div></details>').join('')+'</section>'}
function sections(){
let rows={E:[garden,events,kids,drink],A:[food,garden,events,kids,people],C:[garden,kids,events,drink],D:[[3,'Łomianki · Kościelna Droga 14a','Głodni?','Pizza z widokiem na ogród.','menu','Otwórz menu'],chicken,[30,'Skrzydełka','Teriyaki na stół.','Skrzydełka, frytki, surówka i sos. Cały zestaw za 40 zł.','food1','Zobacz kurczaka'],drink,garden,people,events,kids,[50,'Pod dachem','Zimą też grzejemy.','Wpadnijcie na gorącą pizzę do ogrzewanej sali.','contact','Godziny i dojazd']]}[v];
return rows.map(([i,tag,h,s,a,b],idx)=>`${v==='D'&&idx===1?specials():''}<section class="story" id="s${idx}">${photo(i)}<div><small>${v==='D'?('0'+(idx+1)+' / 09 &nbsp; • &nbsp; '):''}${tag}</small><${v==='D'&&!idx?'h1':'h2'}>${h}</${v==='D'&&!idx?'h1':'h2'}><p>${s}</p>${btn(a,b+ic('arrow'),v==='D'?'cta':'linebtn')}${v==='D'&&!idx?stars+btn('next','Ceny '+ic('down'),'scroll'):''}</div></section>`).join('')
}
const sides='Frytki, surówka i sos w każdym zestawie.'
const sets=['Polędwiczki z kurczaka','Skrzydełka teriyaki']
function together(q=''){
 const match=sets.filter(n=>clean(n+' kurczak zestaw '+sides).includes(clean(q)))
 const drinks=extra.slice(21,23).filter(([n])=>clean(n).includes(clean(q)))
 return (match.length?'<div class="combo"><b>Kurczak · zestawy</b>'+match.map(n=>'<div class="row">'+n+'<b>40 zł</b></div>').join('')+'<div class="sides">'+sides+'</div></div>':'')+(drinks.length?'<div class="combo"><b>Drinki i wino</b>'+drinks.map(([n,x])=>'<div class="row">'+n+'<b>'+x+'</b></div>').join('')+'</div>':'')
}
function specials(){return `<section class="specials"><div class="row headmenu"><h2>Menu</h2>${v==='E'?'<button data-act="menu" class="linebtn" aria-expanded="false">Rozwiń kartę '+ic('down')+'</button>':btn('menu','Pełna karta '+ic('arrow'),'linebtn')}</div><div class="quick"><div><div class="dish sizes"><span>Pizza · ceny w zł</span><b>27 cm</b><b>33 cm</b></div>${[2,5,7].map(i=>{let [n,x,y]=pizzas[i];return '<div class="dish"><strong>'+n+'</strong><b>'+x+'</b><b>'+y+'</b></div>'}).join('')}${btn('menu','Wszystkie pizze i składniki '+ic('plus'),'linebtn')}</div><div>${together()}</div></div><div class="row endmenu"><span>Serwis na miejscu 4 zł. Od 6 osób 10%.</span>${btn('food2','Napoje i drinki '+ic('arrow'),'linebtn')}</div></section>`}
function tasting(){return `<section class="taste"><small>Na co macie ochotę?</small><div>${[ [6,'Pizza',0],[1,'Kurczak',1],[42,'Drinki',2]].map(([i,s,a])=>btn('food'+a,photo(i)+'<span>'+s+ic('arrow')+'</span>','')).join('')}</div></section>`}
const info=`<p>Kościelna Droga 14a<br>05-092 Łomianki</p><p>Środa – sobota &nbsp; 12:00–20:00<br>Niedziela &nbsp; 12:00–19:00<br>Poniedziałek i wtorek &nbsp; zamknięte</p><div class="actions">${link(phone,ic('tel')+'796 978 752','cta')+link(map,ic('pin')+'Jak dojechać','linebtn')}</div>`;
function footer(){return `<section class="review"><small>Goście o nas</small><h2>„Rodzinna pizzeria, w której czujesz się jak u przyjaciół!”</h2><p>Magdalena Markowicz · Google</p>${stars}</section><footer id="visit"><div><h2>Wpadnijcie!</h2>${info}</div><div>${photo(14,'old')}<p>${link('https://www.facebook.com/pizzalomianki','Facebook ↗')} &nbsp; ${link('https://www.instagram.com/pizzalomianki/','Instagram ↗')}</p>${link('../','Wszystkie projekty','linebtn')}</div></footer><div class="dock">${btn('menu',ic('menu')+'Menu','')+link(phone,ic('tel')+'Zadzwoń')+btn('contact',ic('clock')+'Godziny','')+link(map,ic('pin')+'Dojazd')}</div>`}
const routes={menu:'menu',events:'przyjecia',kids:'warsztaty',contact:'kontakt',place:'ogrod',food1:'kurczak',food2:'napoje',food3:'desery'}
function routeTo(slug){if(!v)return;const st=history.state?.okno;if(slug)history[st?'replaceState':'pushState']({okno:1},'','#'+slug);else if(st)history.back();else if(location.hash)history.replaceState(null,'',location.pathname+location.search)}
function render(){panel.close();v=PROJEKT;document.body.className=v||'home';root.innerHTML=v?header()+opening()+(v!=='D'?specials():'')+(v==='C'?tasting():'')+sections()+(['C','E'].includes(v)?questions():'')+footer():intro();scrollTo(0,0);if(v&&location.hash&&!history.state?.okno){const h=location.hash;history.replaceState(null,'',location.pathname+location.search);otworz(h.slice(1))}else if(v)otworz(location.hash.slice(1))}
function otworz(slug){const deep=Object.keys(routes).find(a=>routes[a]===slug);if(!deep)return;if(deep.startsWith('food')){routeTo(slug);menu(+deep.slice(4))}else $('nav [data-act='+deep+']').click()}
history.scrollRestoration='manual'
window.addEventListener('popstate',()=>{if(!v)return;const s=location.hash.slice(1);if(Object.values(routes).includes(s))otworz(s);else{if(panel.open)panel.close();if($('#fullcard'))foldCard()}})
function show(title,body,foot=''){
panel.innerHTML='<div class="top row"><h2 id="modalTitle">'+title+'</h2><button aria-label="Zamknij" data-act="close">'+ic('close')+'</button></div><div class="inside">'+body+'</div>'+ (foot?'<div class="base">'+foot+'</div>':'')
if(!panel.open)panel.showModal()
panel.querySelector('button').focus({preventScroll:true})
}
const names=['Pizza','Kurczak','Napoje i drinki','Desery']
const clean=s=>s.toLowerCase().replaceAll('ł','l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()
function list(q=''){
let res=pizzas.filter(([n,,,d])=>clean(n+' '+d).includes(clean(q)))
const combo=together(q);$('#items').innerHTML=(q?combo:'<div class="also"><b>Polędwiczki lub skrzydełka teriyaki · 40 zł</b><br>'+sides+'<br>Aperol Spritz 20 zł &nbsp; · &nbsp; Prosecco 15 zł</div>')+(res.length?'<div class="dish sizes"><span>Pizza · ceny w zł</span><b>27 cm</b><b>33 cm</b></div>'+res.map(([n,x,y,d])=>'<div class="dish"><strong>'+n+'</strong><b>'+x+'</b><b>'+y+'</b><div>'+d+'</div></div>').join('') :combo?'':'<p>Brak wyników. Spróbuj innego składnika.</p>')+(!q?'<p>O pizzę miesiąca zapytaj w lokalu.</p>'+portion('Dodatki',0,4):'')
}
function portion(t,a,b){return '<h3>'+t+'</h3>'+extra.slice(a,b).map(([n,p])=>'<div class="row item"><span>'+n+'</span><b>'+p+'</b></div>').join('')}
function menu(j){
if(v==='E')return inlineCard(j)
show('Menu','<div class="tabs" role="group" aria-label="Kategorie menu">'+names.map((n,k)=>btn('food'+k,n,k===j?'on':'')).join('')+'</div><div class="scrollarea">'+[
'<p class="fees">Serwis na miejscu 4 zł za zamówienie. Dla grup od 6 osób 10%.</p><div class="filter"><input type="search" aria-label="Szukaj w menu" placeholder="Nazwa lub składnik, np. rukola"></div><div id="items"></div>',
'<p>'+sides+'</p><h3>Polędwiczki z kurczaka · 40 zł</h3>'+photo(1)+'<h3>Skrzydełka teriyaki · 40 zł</h3>'+photo(30),
portion('Drinki i prosecco',21,23)+portion('Na zimno',4,11)+portion('Na gorąco',11,17)+portion('Wino',19,21)+portion('Piwo',23),
portion('Na słodko',17,19)][j]+'<p class="fine">'+(j?'Do każdego zamówienia na miejscu doliczamy 4 zł za serwis. Dla grup od 6 osób serwis 10%. ':'')+'O szczegóły i alergeny zapytaj obsługę.</p></div>',link(phone,ic('tel')+' Zadzwoń · 796 978 752','cta'))
document.querySelectorAll('.tabs button').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===j)))
if(!j){list();$('.filter input').oninput=e=>{list(e.target.value);$('.scrollarea').scrollTop=0}}
}
function plan(k){
const types=['Urodziny','Spotkanie rodzinne','Wigilia firmowa','Warsztaty dla dzieci','Inne spotkanie']
show(k?'Warsztaty dla dzieci':'Przyjęcia w Łomiankach',photo(k?40:34,'banner')+(k?'<p>W jakim wieku są dzieci? Ile osób będzie w grupie? Zadzwoń, żeby omówić program, czas i koszt warsztatów.</p>':'<p>Urodziny, spotkanie rodzinne czy wigilia firmowa? Termin, menu i koszty ustalimy przez telefon.</p>')+'<form><label>Okazja<select id="type">'+types.map((s,i)=>'<option '+(k&&i===3?'selected':'')+'>'+s+'</option>').join('')+'</select></label><div class="fields"><label>Kiedy?<input type="date" id="day" min="'+new Date().toLocaleDateString('sv-SE')+'"></label><label>Ile osób?<input id="count" type="number" min="1" inputmode="numeric" placeholder="np. 10"></label></div><label id="agebox">Wiek dzieci<input id="age" maxlength="35" placeholder="np. 8–10 lat"></label><button class="linebtn">Przygotuj treść '+ic('arrow')+'</button><p class="fine">Nic się nie wyśle. To notatka dla Ciebie.</p></form><div id="result" hidden><textarea readonly aria-label="Treść pytania" rows="5"></textarea>'+btn('copy','Kopiuj tekst','linebtn')+'</div>',link(phone,ic('tel')+' 796 978 752','cta'))
let type=$('#type')
type.onchange=()=>{$('#agebox').hidden=![0,3].includes(type.selectedIndex)}
type.onchange()
$('form').oninput=()=>$('#result').hidden=true
$('form').onsubmit=e=>{e.preventDefault()
let day=$('#day').value,num=$('#count').value,age=$('#agebox').hidden?'':$('#age').value
$('#result').hidden=false
$('textarea').value='Dzień dobry! Interesuje mnie organizacja spotkania w Pizzerii Łomianki ('+type.value.toLowerCase()+'). '+(day?'Termin '+day.split('-').reverse().join('.')+'. ':'')+(num?'Liczba osób '+num+'. ':'')+(age?'Wiek dzieci '+age+'. ':'')+'Czy mają Państwo wolny termin? Jaki byłby koszt i co obejmuje oferta?'
$('[data-act=copy]').textContent='Kopiuj tekst';$('textarea').focus();$('#result').scrollIntoView({block:'nearest'})}
}
let pic=0
const gallery=[25,23,57,47,50,37,45,41,51]
function slide(delta){pic=(pic+delta+gallery.length)%gallery.length;$('#slide').innerHTML=photo(gallery[pic],gallery[pic]===25?'garden-full':'')+'<p aria-live="polite">'+(pic+1)+' / '+gallery.length+' · '+labels[gallery[pic]]+'</p>'}
document.addEventListener('click',async e=>{
if(e.target.closest('.brand')){e.preventDefault();scrollTo(0,0)}
const a=e.target.closest('[data-act]')?.dataset.act
if(!a)return
if(routes[a]||a==='food0')routeTo(routes[a]||'menu')
if(a==='fold')foldCard()
if(a.startsWith('jump'))jumpCard(+a.slice(4))
if(a==='close')panel.close()
if(a==='next')$('.specials').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
if(a==='nav'&&!history.state?.okno)history.pushState({okno:1},'')
if(a==='nav')show('Na skróty','<div class="links">'+$('nav').innerHTML+'</div>'+info)
if(a==='menu'||a.startsWith('food'))menu(+a.slice(4)||0)
if(a==='contact')show('Kontakt',photo(27,'banner')+info+'<p>'+stars+'</p>')
if(a==='events'||a==='kids')plan(a==='kids')
if(a==='place'){pic=e.target.closest('.album,.vista')||e.target.closest('.story')?.querySelector('img')?.alt===labels[45]?gallery.indexOf(45):0;show('Nasze miejsce','<div id="slide"></div><div class="row">'+btn('prevPic',ic('left')+'Wstecz','linebtn')+btn('nextPic','Dalej'+ic('arrow'),'linebtn')+'</div><p>'+people[3]+'</p><p>'+garden[3]+'</p>',btn('events','Zaplanuj spotkanie '+ic('arrow')));slide(0)}
if(a==='prevPic'||a==='nextPic')slide(a==='prevPic'?-1:1)
if(a==='copy'){let b=$('[data-act=copy]'),t=$('textarea');t.select();try{await navigator.clipboard.writeText(t.value);b.textContent='Skopiowano'}catch{b.textContent=document.execCommand('copy')?'Skopiowano':'Zaznaczony tekst skopiuj ręcznie'}}
})
panel.onclick=e=>{if(e.target===panel)panel.close()}
panel.addEventListener('close',()=>{if(!panel.open&&!$('#fullcard'))routeTo('')})
render()
document.addEventListener('keydown',e=>{if(panel.open&&$('#slide')&&['ArrowLeft','ArrowRight'].includes(e.key))slide(e.key==='ArrowRight'?1:-1)})











