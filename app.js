/* Ablauf. Adresse mit ?probe zeigt die Leiste zum Ausprobieren (eigener Speicher), ?de zeigt alles auf Deutsch. */
const P=new URLSearchParams(location.search),PROBE=P.has('probe');
let L=P.has('de')?'de':'ru';
const APP=window.OmaStimme;
const W={
ru:{titel:'Бабушкин мир',nacht:'Доброй ночи!',morgen:'Доброе утро!',tag:'Добрый день!',abend:'Добрый вечер!',post:o=>`Ласточка принесла тебе письмо! На марке написано: ${o}.`,oeffnen:'Открыть письмо',
 briefe:'Мой шкаф',neueApp:'Обновить приложение',stube:'Домой',fertigHeute:'Письмо на сегодня прочитано. Завтра Ласточка прилетит снова.',alle:'Ты прочитала все письма! Ласточка полетела за новыми.',
 zurueck:'Назад',weiter:'Дальше',hoeren:'Послушать',halt:'Стоп',stumm:'Голоса нет',geschenk:'Подарок для тебя!',geschenkText:a=>`Теперь в твоём шкафу: ${a}.`,
 listeT:'Мой шкаф',listeText:'Нажми на подарок, и его письмо откроется снова.',aufsRegal:'Поставить в шкаф',wartetHeute:'Здесь будет новый подарок. Он ждёт в письме!',wartetMorgen:'Завтра здесь появится новый подарок.',schild:n=>`${n} подарков!`,bild:'Рисунок',mehrT:'Посмотри и почитай ещё',abholen:'Получить подарок',fertig:'Готово',zuDenBriefen:'К шкафу',film:'Смотреть видео',filmWeg:'Видео сейчас не открывается. Для него нужен интернет.',ytT:'Видео на YouTube',yt:'Смотреть на YouTube',minuten:n=>`${n} мин.`,linkT:'Хочешь узнать ещё больше?',link:'Читать в Википедии',unesco:'Страница ЮНЕСКО (на английском)',unescoFilm:'Видео на сайте ЮНЕСКО (на английском)',nachweis:'Откуда фото и видео',linkHin:APP?'Откроется интернет. Чтобы вернуться, нажми на телефоне «Назад».':'Откроется другая страница. Чтобы вернуться, закрой её.',foto:'Фото',video:'Видео'},
de:{titel:'Omas Welt',nacht:'Gute Nacht!',morgen:'Guten Morgen!',tag:'Guten Tag!',abend:'Guten Abend!',post:o=>`Die Schwalbe hat dir einen Brief gebracht! Auf der Marke steht: ${o}.`,oeffnen:'Brief öffnen',
 briefe:'Mein Schrank',neueApp:'App aktualisieren',stube:'Nach Hause',fertigHeute:'Der Brief für heute ist gelesen. Morgen kommt die Schwalbe wieder.',alle:'Du hast alle Briefe gelesen! Die Schwalbe holt gerade neue.',
 zurueck:'Zurück',weiter:'Weiter',hoeren:'Vorlesen',halt:'Stopp',stumm:'Keine Stimme',geschenk:'Ein Geschenk für dich!',geschenkText:a=>`In deinem Schrank steht jetzt: ${a}.`,
 listeT:'Mein Schrank',listeText:'Tippe auf ein Geschenk, dann öffnet sich sein Brief noch einmal.',aufsRegal:'In den Schrank stellen',wartetHeute:'Hier kommt ein neues Geschenk hin. Es wartet im Brief!',wartetMorgen:'Morgen steht hier ein neues Geschenk.',schild:n=>`${n} Geschenke!`,bild:'Zeichnung',mehrT:'Schau und lies noch mehr',abholen:'Geschenk abholen',fertig:'Fertig',zuDenBriefen:'Zum Schrank',film:'Video ansehen',filmWeg:'Das Video lässt sich gerade nicht öffnen. Es braucht Internet.',ytT:'Video auf YouTube',yt:'Auf YouTube ansehen',minuten:n=>`${n} Min., auf Russisch`,linkT:'Möchtest du noch mehr wissen?',link:'In der Wikipedia lesen',unesco:'Seite der UNESCO (auf Englisch)',unescoFilm:'Video bei der UNESCO (auf Englisch)',nachweis:'Bildnachweise',linkHin:APP?'Das Internet öffnet sich. Zum Zurückkehren am Handy auf „Zurück“ tippen.':'Es öffnet sich eine andere Seite. Zum Zurückkehren einfach schließen.',foto:'Foto',video:'Video'}};

/* Speicher: wie viele Briefe gelesen sind und an welchem Tag der letzte dran war */
const KEY=PROBE?'omas-welt-probe':'omas-welt';let S={gelesen:0,letzter:''},versatz=0;
try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&Number.isInteger(x.gelesen)&&x.gelesen>=0)S={gelesen:Math.min(x.gelesen,BRIEFE.length),letzter:String(x.letzter||'')}}catch{}
if(PROBE&&P.has('tag'))S={gelesen:Math.max(0,Math.min(+P.get('tag')||0,BRIEFE.length)),letzter:''};
const sichern=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const heute=()=>{const d=new Date();d.setDate(d.getDate()+versatz);return[d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')};
const briefDa=()=>S.gelesen<BRIEFE.length&&S.letzter!==heute();
const stunde=()=>P.has('stunde')?+P.get('stunde'):new Date().getHours();
const draussenJetzt=()=>{const d=new Date();return{stunde:stunde(),monat:P.has('monat')?P.get('monat')-1:d.getMonth(),tag:d.getDate()}};

/* Vorlesen, Satz für Satz, und nur mit einer Stimme in der richtigen Sprache */
/* In der Android-App übernimmt die Stimme des Handys (window.OmaStimme, siehe android/) */
const mund=window.speechSynthesis,kannSprechen=!!(APP||(mund&&window.SpeechSynthesisUtterance));let lauf=0,spricht=false;
if(mund)mund.getVoices();
function still(){lauf++;spricht=false;if(APP)APP.halt();else if(mund)mund.cancel()}
const schrift=(k,x)=>{k.textContent=x;k.classList.toggle('spricht',x===W[L].halt)};
function vorlesen(knopf,text){
 const t=W[L];if(spricht){still();schrift(knopf,t.hoeren);return}
 still();const meiner=lauf;
 if(APP){spricht=true;schrift(knopf,t.halt);window.stimmeFertig=(id,gut)=>{if(id===lauf){spricht=false;schrift(knopf,gut?t.hoeren:t.stumm)}};APP.sprich(text,L,meiner);return}
 const alle=mund.getVoices(),passt=alle.filter(v=>v.lang.toLowerCase().startsWith(L)),stimme=passt.find(v=>v.localService)||passt[0];
 const ende=w=>{if(meiner===lauf){spricht=false;schrift(knopf,w)}};
 if(alle.length&&!stimme)return ende(t.stumm);
 spricht=true;schrift(knopf,t.halt);
 const saetze=text.match(/[^.!?]+[.!?]+[«»“”]*\s*/g)||[text];
 saetze.forEach((s,i)=>{const u=new SpeechSynthesisUtterance(s);u.lang=L==='ru'?'ru-RU':'de-DE';if(stimme)u.voice=stimme;u.rate=.85;
  u.onerror=()=>ende(t.stumm);if(i===saetze.length-1)u.onend=()=>ende(t.hoeren);mund.speak(u)})}

/* Bildschirme: stube | liste | lesen | geschenk */
let richtung='',ort='stube',nr=0,seite=0,neu=null,nochmal=false;
const $=q=>document.querySelector(q),ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
const STILE=['trick','papier','flach'];let stil=STILE.includes(P.get('stil'))?P.get('stil'):'trick';
/* Die Schwalbe bringt den Umschlag, das Siegel springt ab, der Brief steigt heraus und wächst zur Seite. Antippen überspringt. */
function umschlag(id){if(ruhig)return;const d=document.createElement('div'),wurzel=document.documentElement,[o,u]=himmel(stunde());d.id='umschlag';d.setAttribute('aria-hidden','true');
 d.style.background=`linear-gradient(${o},${u})`;
 d.innerHTML=`<svg viewBox="0 0 400 300">${[[-150,-120,1.3],[330,-190,1],[-60,400,1.1],[430,350,1.4]].map(([x,y,w],i)=>`<g class="wolkenzug" style="animation-delay:${-i*.4}s">${wolke(x,y,w)}</g>`).join('')}
<g class="anflug"><g class="landet">
<g class="faelltweg"><path d="M18 60H382q18 0 18 18V282q0 18-18 18H18q-18 0-18-18V78q0-18 18-18Z" fill="#e58f86"/><g class="innen"><path d="M6 64H394L214-74q-14-10-28 0Z" fill="#f7b3a8"/>${[[200,-36],[160,2],[240,2],[110,40],[200,36],[290,40]].map(([x,y])=>herz(x,y,.8,'#fff3dc')).join('')}</g></g>
<g class="waechst"><g class="blatt"><rect x="30" y="74" width="340" height="212" rx="12" fill="#fffaf0"/><g class="schriftzug"><path d="M58 112H214M58 142H234M58 172H196" stroke="#ecc6a8" stroke-width="9" stroke-linecap="round" fill="none"/><g transform="rotate(5 300 142)"><rect x="252" y="92" width="96" height="104" rx="6" fill="#d9eef2" stroke="#ecc6a8" stroke-width="5" stroke-dasharray="1 9" stroke-linecap="round"/>${g(300,184,.95,ANDENKEN[id])}</g></g></g></g>
<g class="faelltweg vorne"><path d="M0 78V282q0 18 18 18H382q18 0 18-18V78L214 204q-14 9-28 0Z" fill="#fff3dc"/><path d="M6 294 150 180M394 294 250 180" stroke="#ecc6a8" stroke-width="4" stroke-linecap="round" fill="none"/></g>
<g class="aussen"><path d="M0 78Q0 60 18 60H382Q400 60 400 78L214 214q-14 10-28 0Z" fill="#fbe0b8"/></g>
<g class="siegel">${herz(200,196,3.1,'#e8596b')}${ges(200,184,1.1)}</g></g>
<g class="traegt">${g(214,66,1.9,schwalbe(0),'wippt')}</g></g>
${viele(12,i=>{const w=(i-5.5)*.24;return`<g class="stiebt" style="--x:${Math.round(Math.sin(w)*(210+i%3*40))}px;--y:${Math.round(-Math.cos(w)*(170+i*47%110))}px;--d:${(i*67)%80-40}deg;animation-delay:${1.75+(i*5%4)*.06}s">${i%3?herz(200,90,1.1,['#f0788a','#ff9db0','#ffd257'][i%3]):`<path d="${STERN}" transform="translate(200 90) scale(1.5)" fill="#ffd257"/>`}</g>`})}</svg>`;
 const weg=()=>{d.remove();wurzel.classList.remove('postkommt')},da=Date.now();
 /* Ein versehentlicher Doppeltipp soll nichts überspringen */
 d.onclick=()=>{if(Date.now()-da>700)weg()};
 wurzel.classList.add('postkommt');document.body.append(d);setTimeout(weg,3900)}
function geh(o,opt={}){
 if(ort==='stube'&&o!=='stube')try{history.pushState(1,'')}catch{}
 ort=o;if('nr'in opt)nr=opt.nr;if('seite'in opt)seite=opt.seite;if('nochmal'in opt)nochmal=opt.nochmal;richtung=opt.zur?'zur':'vor';zeig();richtung=''}
/* Zurück-Taste des Geräts führt immer nach Hause */
addEventListener('popstate',()=>{ort='stube';zeig()});

/* Kleine Freude beim Antippen: Figur hüpft, Herzen oder Sterne steigen auf */
let sprung=0;
const spaeter=f=>ruhig||P.has('sofort')?f():setTimeout(f,480);
function huepf(f,art){if(ruhig||!f)return;const r=f.getBoundingClientRect();
 const art3=['huepft','kugelt','tanzt'];f.classList.remove(...art3);void f.getBoundingClientRect();const neuer=art3[sprung++%3];f.classList.add(neuer);clearTimeout(f.ruhe);f.ruhe=setTimeout(()=>f.classList.remove(neuer),1000);
 const ring=document.createElement('div');ring.className='ring';ring.setAttribute('aria-hidden','true');ring.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px`;document.body.append(ring);setTimeout(()=>ring.remove(),700);
 for(let i=0;i<9;i++){const d=document.createElement('div');d.className='steigt';d.setAttribute('aria-hidden','true');d.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height*.4}px;--x:${(i-4)*24}px;--y:${-80-(i*37)%80}px;--d:${(i-4)*14}deg;animation-delay:${(i*5%9)*22}ms`;
  d.innerHTML=`<svg viewBox="-20 -20 40 40">${art==='stern'?`<path d="${STERN}" transform="scale(1.6)" fill="#ffd257" stroke="#b9791c" stroke-width="1.5"/>`:herz(0,6,1,['#f0788a','#ff9db0'][i%2])}</svg>`;document.body.append(d);setTimeout(()=>d.remove(),1500)}}
/* Wie stark das Handy die Schrift vergrößert: Bei wenig Platz zeigt der Zurück-Knopf nur den Pfeil */
function messen(){const m=document.createElement('span');m.className='mass';m.textContent='MMMM';document.body.append(m);const z=m.offsetHeight/100;m.remove();const k=document.documentElement.classList;k.toggle('eng',innerWidth/z<330);k.toggle('sehreng',innerWidth/z<275)}
addEventListener('resize',()=>{messen();pfeil()});
/* Pfeil über den Knöpfen, solange unten noch etwas kommt */
function pfeil(){const a=$('#app');a.classList.toggle('weiterunten',a.scrollHeight-a.clientHeight-a.scrollTop>60)}
$('#app').addEventListener('scroll',pfeil,{passive:true});$('#app').addEventListener('load',pfeil,true);

/* Kamerafahrt: Beim Blättern in einem Brief gleitet das Bild vom alten zum neuen Ausschnitt */
let gezeigt='';
function ausschnitt(){const s=$('#bild svg');if(!s)return null;const c=getComputedStyle(s),w=parseFloat(c.width),h=parseFloat(c.height);if(!(w&&h))return null;
 const[x,y,bw,bh]=s.getAttribute('viewBox').split(' ').map(Number),k=Math.max(w/bw,h/bh);
 return{k,x:x+bw/2,y:y+(bh-h/k)*(s.getAttribute('preserveAspectRatio').includes('YMax')?1:.5)+h/k/2,w,h}}
function kamera(a){const s=$('#bild svg'),n=ausschnitt();if(ruhig||!n||!s.animate)return;$('#app').classList.add('fahrt');s.style.transformOrigin='0 0';
 const z=a.k/n.k,tx=n.w/2-(a.x-n.x)*a.k-n.w/2*z,ty=n.h/2-(a.y-n.y)*a.k-n.h/2*z;
 s.animate([{transform:`translate(${tx}px,${ty}px) scale(${z})`},{transform:'translate(0px,0px) scale(1)'}],{duration:1100,easing:'cubic-bezier(.6,0,.15,1)'})}
/* Alle Figuren bewegen sich in eigenem Takt */
function bewegen(){document.querySelectorAll('#bild :is(.wippt,.wiegt,.atmet,.blinzelt,.flattert)').forEach((e,i)=>{if(!e.style.animationDelay)e.style.animationDelay=-(i*1.37%5).toFixed(2)+'s'})}

const knopf=(text,tat,haupt,art='')=>({text,tat,haupt,art});
function zeig(){
 still();const t=W[L];document.documentElement.lang=L;document.title=t.titel;
 let bild='',label=t.bild,inhalt='',k=[],b;
 const sorte={liste:'liste schrank',mehr:'liste mehr'}[ort]||ort;
 if(ort==='stube'){const da=briefDa(),h=stunde();
  const gruss=h<5?t.nacht:h<11?t.morgen:h<18?t.tag:h<23?t.abend:t.nacht;
  bild=svg('0 0 800 640',stube(S.gelesen,{brief:da,...draussenJetzt()}),label);
  inhalt=`<h1 tabindex="-1">${gruss}</h1><p>${da?t.post(BRIEFE[S.gelesen].ort[L]):S.gelesen>=BRIEFE.length?t.alle:t.fertigHeute}</p>`;
  if(da)k.push(knopf(t.oeffnen,()=>{umschlag(BRIEFE[S.gelesen].id);geh('lesen',{nr:S.gelesen,seite:0,nochmal:false})},1,'lockt'));
  if(S.gelesen)k.push(knopf(t.briefe,()=>geh('liste')));
  if(APP&&APP.neuDa&&APP.neuDa())k.push(knopf(t.neueApp,()=>APP.einbauen()))}
 else if(ort==='liste'){
  const fach=i=>{const b=BRIEFE[i],frisch=i===neu;return`<button class="fach${frisch?' frisch':''}" data-b="${i}">${nische(ANDENKEN[b.id],i,frisch?'plopp':'')}<span class="name">${b.andenken[L]}</span></button>`+(i%10===0&&i?`<div class="schild">${t.schild(i)}</div>`:'')};
  const wartet=S.gelesen<BRIEFE.length&&neu===null?`<div class="fach breit">${nische(paket(),4,'wackelt')}<span class="name">${briefDa()?t.wartetHeute:t.wartetMorgen}</span></div>`:'';
  const voll=S.gelesen&&S.gelesen%10===0?`<div class="schild">${t.schild(S.gelesen)}</div>`:'';
  inhalt=`<h1 tabindex="-1">${t.listeT}</h1><p>${t.listeText}</p><div class="moebel">${schrankdach()}<div class="korpus"><div class="tueren" aria-hidden="true"><i></i><i></i></div>${kette}<div class="faecher">${wartet}${voll}${Array.from({length:S.gelesen},(_,i)=>fach(S.gelesen-1-i)).join('')}</div></div><div class="sockel"></div></div>`;
  k.push(knopf(t.stube,()=>{neu=null;geh('stube')},1))}
 else if(ort==='lesen'){b=BRIEFE[nr];const[box,tx]=b.seiten[seite],[h,p]=tx[L];
  bild=svg(box,SZENE[b.id](),h,seite?'YMid':'YMax');
  inhalt=`<div class="inhalt"><div class="marke${seite||richtung!=='vor'?'':' stempelt'}" aria-hidden="true"><svg viewBox="-46 -84 92 92">${ANDENKEN[b.id]}</svg></div><h1 tabindex="-1">${h}</h1><p>${p}</p></div><div class="punkte" aria-hidden="true">${[0,1,2].map(i=>`<i class="${i<=seite?'an':''}${i===seite?' jetzt':''}"></i>`).join('')}</div>`;
  k.push(knopf(t.zurueck,()=>seite?geh('lesen',{seite:seite-1,zur:1}):geh(nochmal?'liste':'stube',{zur:1}),0,'rueck'));
  if(kannSprechen)k.push(knopf(t.hoeren,e=>vorlesen(e.currentTarget,h+'. '+p),0,'hoer'));
  k.push(knopf(t.weiter,()=>seite<2?geh('lesen',{seite:seite+1}):geh('mehr'),1))}
 else if(ort==='mehr'){b=BRIEFE[nr];const M=MEHR[b.id],D=MEDIEN[b.id],q=x=>`<small>${x.autor}, ${x.lizenz}</small>`,
  bildchen=i=>D.fotos[i]?`<figure><img src="medien/${D.fotos[i].f}" alt="${D.fotos[i][L]}" width="${D.fotos[i].w}" height="${D.fotos[i].h}"><figcaption>${D.fotos[i][L]}${q(D.fotos[i])}</figcaption></figure>`:'',
  text=i=>`<h2>${M[L][i][0]}</h2><p>${M[L][i][1]}</p>${kannSprechen?`<button class="k klein hoer" data-h="${i}">${t.hoeren}</button>`:''}`;
  inhalt=`<h1 tabindex="-1">${t.mehrT}</h1>${bildchen(0)}${text(0)}${bildchen(1)}${text(1)}${D.video?`<figure class="film"><button data-film aria-label="${t.film}"><img src="medien/${b.id}.jpg" alt=""><span>▶ ${t.film}</span></button><figcaption>${D.video[L]}${q(D.video)}</figcaption></figure>`:''}${text(2)}${bildchen(2)}${YOUTUBE[b.id]?(y=>`<h2>${t.ytT}</h2><a class="k yt" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=${y.v}"><span class="play" aria-hidden="true"></span><span>${t.yt}</span><small>«${y.titel}»<br>${y.kanal}, ${t.minuten(y.min)}</small></a>`)(YOUTUBE[b.id]):''}<h2>${t.linkT}</h2><a class="k" target="_blank" rel="noopener noreferrer" href="https://${L}.wikipedia.org/wiki/${encodeURIComponent(M.wiki[L==='ru'?0:1].replace(/ /g,'_'))}">${t.link} ↗</a>${M.unesco?`<a class="k" target="_blank" rel="noopener noreferrer" href="${M.unesco}">${M.unesco.includes('/video/')?t.unescoFilm:t.unesco} ↗</a>`:""}<p class="hinweis">${t.linkHin}</p><p class="nachweis"><a target="_blank" href="nachweise.html">${t.nachweis}</a></p>`;
  k.push(knopf(t.zurueck,()=>geh('lesen',{seite:2,zur:1}),0,'rueck'));
  k.push(knopf(nochmal?t.zuDenBriefen:t.abholen,()=>{if(nochmal)return geh('liste');
   if(nr===S.gelesen){S={gelesen:nr+1,letzter:heute()};sichern()}neu=nr;geh('geschenk')},1))}
 else if(ort==='geschenk'){b=BRIEFE[nr];bild=svg('0 0 800 640',auspacken(b.id),b.andenken[L]);
  inhalt=`<h1 tabindex="-1">${t.geschenk}</h1><p>${t.geschenkText(b.andenken[L])}</p>`;
  k.push(knopf(t.aufsRegal,()=>geh('liste'),1))}
 const vorher=richtung==='vor'||richtung==='zur'?ausschnitt():null;
 document.body.className=stil;messen();const app=$('#app');app.className=sorte;if(richtung&&!ruhig){void app.offsetWidth;app.classList.add(richtung)}$('#bild').hidden=!bild;$('#bild').innerHTML=bild;
 $('#text').innerHTML=inhalt+`<div class="knoepfe">${k.map((x,i)=>`<button class="k${x.haupt?' haupt':''}${x.art?' '+x.art:''}" data-k="${i}" aria-label="${x.text}">${x.text}</button>`).join('')}</div>`;
 document.querySelectorAll('[data-k]').forEach(e=>e.onclick=k[e.dataset.k].tat);
 document.querySelectorAll('[data-b]').forEach(e=>e.onclick=()=>{huepf(e.querySelector('svg'),'stern');spaeter(()=>{if(ort==='liste'){neu=null;geh('lesen',{nr:+e.dataset.b,seite:0,nochmal:true})}})});
 document.querySelectorAll('[data-h]').forEach(e=>e.onclick=()=>{const andere=spricht&&e.textContent!==t.halt;if(andere){still();document.querySelectorAll('[data-h]').forEach(x=>schrift(x,t.hoeren))}vorlesen(e,MEHR[BRIEFE[nr].id][L][e.dataset.h].join('. '))});
 const film=$('[data-film]');if(film)film.onclick=()=>{still();document.querySelectorAll('[data-h]').forEach(x=>schrift(x,t.hoeren));const v=document.createElement('video');Object.assign(v,{src:`medien/${BRIEFE[nr].id}.mp4`,poster:`medien/${BRIEFE[nr].id}.jpg`,controls:true,playsInline:true,autoplay:true});
  v.onerror=()=>{const p=document.createElement('p');p.className='hinweis';p.textContent=t.filmWeg;v.replaceWith(p)};film.replaceWith(v)};
 /* Antippen: Schwalbe mit Brief öffnet ihn, der Schrank öffnet die Liste, alle anderen Figuren hüpfen nur */
 $('#app').onclick=e=>{const w=q=>e.target.closest&&e.target.closest(q),f=w('.tipp');
  if(f)huepf(f,f.dataset.tipp);else if(ort==='stube'&&w('.post')&&briefDa())k[0].tat();else if(ort==='stube'&&w('.regal')&&S.gelesen)geh('liste')};
 bewegen();if(ort==='lesen'&&vorher&&gezeigt===BRIEFE[nr].id)kamera(vorher);gezeigt=ort==='lesen'?BRIEFE[nr].id:'';
 $('#app').scrollTop=0;pfeil();if(document.activeElement===document.body&&gestartet)$('h1').focus({preventScroll:true})}
let gestartet=false;

if(PROBE){const p=$('#probe');p.hidden=P.has('ohne');p.innerHTML='Probe <button data-p="s">Русский / Deutsch</button><button data-p="z">Zeichenstil</button><button data-p="t">nächster Tag</button><button data-p="n">von vorn</button>';
 p.onclick=e=>{const a=e.target.dataset.p;if(!a)return;if(a==='s')L=L==='ru'?'de':'ru';else if(a==='z')stil=STILE[(STILE.indexOf(stil)+1)%3];else{if(a==='t')versatz++;else S={gelesen:0,letzter:''};neu=null;ort='stube';sichern()}zeig()};
 const m=location.hash.match(/^#(liste|geschenk|lesen|mehr)([0-2])?$/);
 if(m){ort=m[1];nr=ort==='geschenk'?Math.max(0,S.gelesen-1):Math.min(S.gelesen,BRIEFE.length-1);seite=+(m[2]||0);if(P.has('neu'))neu=S.gelesen-1}}
/* Bleibt die App über Nacht offen, wartet morgens trotzdem der neue Brief */
document.addEventListener('visibilitychange',()=>{if(document.hidden)still();else if(ort==='stube'){neu=null;zeig()}});
zeig();gestartet=true;if(APP&&APP.bereit)APP.bereit();
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
if(!APP&&'serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(r=>r.active.postMessage('fotos')).catch(()=>{});
