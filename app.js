/* Ablauf. Adresse mit ?probe zeigt die Leiste zum Ausprobieren (eigener Speicher), ?de zeigt alles auf Deutsch. */
const P=new URLSearchParams(location.search),PROBE=P.has('probe');
let L=P.has('de')?'de':'ru';
const APP=window.OmaStimme;
const W={
ru:{titel:'Бабушкин мир',nacht:'Доброй ночи!',morgen:'Доброе утро!',tag:'Добрый день!',abend:'Добрый вечер!',post:o=>`Ласточка принесла тебе письмо! На марке написано: ${o}.`,oeffnen:'Открыть письмо',
 briefe:'Мои письма',neueApp:'Обновить приложение',stube:'Домой',fertigHeute:'Письмо на сегодня прочитано. Завтра Ласточка прилетит снова.',alle:'Ты прочитала все письма! Ласточка полетела за новыми.',
 zurueck:'Назад',weiter:'Дальше',hoeren:'Послушать',halt:'Стоп',stumm:'Голоса нет',geschenk:'Подарок для тебя!',geschenkText:a=>`Теперь на твоей полке: ${a}.`,
 listeT:'Мои письма',bild:'Рисунок',mehrT:'Посмотри и почитай ещё',abholen:'Получить подарок',fertig:'Готово',zuDenBriefen:'К письмам',film:'Смотреть видео',filmWeg:'Видео сейчас не открывается. Для него нужен интернет.',linkT:'Хочешь узнать ещё больше?',link:'Читать в Википедии',unesco:'Страница ЮНЕСКО (на английском)',unescoFilm:'Видео на сайте ЮНЕСКО (на английском)',nachweis:'Откуда фото и видео',linkHin:APP?'Откроется интернет. Чтобы вернуться, нажми на телефоне «Назад».':'Откроется другая страница. Чтобы вернуться, закрой её.',foto:'Фото',video:'Видео'},
de:{titel:'Omas Welt',nacht:'Gute Nacht!',morgen:'Guten Morgen!',tag:'Guten Tag!',abend:'Guten Abend!',post:o=>`Die Schwalbe hat dir einen Brief gebracht! Auf der Marke steht: ${o}.`,oeffnen:'Brief öffnen',
 briefe:'Meine Briefe',neueApp:'App aktualisieren',stube:'Nach Hause',fertigHeute:'Der Brief für heute ist gelesen. Morgen kommt die Schwalbe wieder.',alle:'Du hast alle Briefe gelesen! Die Schwalbe holt gerade neue.',
 zurueck:'Zurück',weiter:'Weiter',hoeren:'Vorlesen',halt:'Stopp',stumm:'Keine Stimme',geschenk:'Ein Geschenk für dich!',geschenkText:a=>`Auf deinem Regal steht jetzt: ${a}.`,
 listeT:'Meine Briefe',bild:'Zeichnung',mehrT:'Schau und lies noch mehr',abholen:'Geschenk abholen',fertig:'Fertig',zuDenBriefen:'Zu den Briefen',film:'Video ansehen',filmWeg:'Das Video lässt sich gerade nicht öffnen. Es braucht Internet.',linkT:'Möchtest du noch mehr wissen?',link:'In der Wikipedia lesen',unesco:'Seite der UNESCO (auf Englisch)',unescoFilm:'Video bei der UNESCO (auf Englisch)',nachweis:'Bildnachweise',linkHin:APP?'Das Internet öffnet sich. Zum Zurückkehren am Handy auf „Zurück“ tippen.':'Es öffnet sich eine andere Seite. Zum Zurückkehren einfach schließen.',foto:'Foto',video:'Video'}};

/* Speicher: wie viele Briefe gelesen sind und an welchem Tag der letzte dran war */
const KEY=PROBE?'omas-welt-probe':'omas-welt';let S={gelesen:0,letzter:''},versatz=0;
try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&Number.isInteger(x.gelesen)&&x.gelesen>=0)S={gelesen:Math.min(x.gelesen,BRIEFE.length),letzter:String(x.letzter||'')}}catch{}
if(PROBE&&P.has('tag'))S={gelesen:Math.max(0,Math.min(+P.get('tag')||0,BRIEFE.length)),letzter:''};
const sichern=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const heute=()=>{const d=new Date();d.setDate(d.getDate()+versatz);return[d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')};
const briefDa=()=>S.gelesen<BRIEFE.length&&S.letzter!==heute();
const stunde=()=>P.has('stunde')?+P.get('stunde'):new Date().getHours();

/* Vorlesen, Satz für Satz, und nur mit einer Stimme in der richtigen Sprache */
/* In der Android-App übernimmt die Stimme des Handys (window.OmaStimme, siehe android/) */
const mund=window.speechSynthesis,kannSprechen=!!(APP||(mund&&window.SpeechSynthesisUtterance));let lauf=0,spricht=false;
if(mund)mund.getVoices();
function still(){lauf++;spricht=false;if(APP)APP.halt();else if(mund)mund.cancel()}
function vorlesen(knopf,text){
 const t=W[L];if(spricht){still();knopf.textContent=t.hoeren;return}
 still();const meiner=lauf;
 if(APP){spricht=true;knopf.textContent=t.halt;window.stimmeFertig=(id,gut)=>{if(id===lauf){spricht=false;knopf.textContent=gut?t.hoeren:t.stumm}};APP.sprich(text,L,meiner);return}
 const alle=mund.getVoices(),passt=alle.filter(v=>v.lang.toLowerCase().startsWith(L)),stimme=passt.find(v=>v.localService)||passt[0];
 const ende=w=>{if(meiner===lauf){spricht=false;knopf.textContent=w}};
 if(alle.length&&!stimme)return ende(t.stumm);
 spricht=true;knopf.textContent=t.halt;
 const saetze=text.match(/[^.!?]+[.!?]+[«»“”]*\s*/g)||[text];
 saetze.forEach((s,i)=>{const u=new SpeechSynthesisUtterance(s);u.lang=L==='ru'?'ru-RU':'de-DE';if(stimme)u.voice=stimme;u.rate=.85;
  u.onerror=()=>ende(t.stumm);if(i===saetze.length-1)u.onend=()=>ende(t.hoeren);mund.speak(u)})}

/* Bildschirme: stube | liste | lesen | geschenk */
let richtung='',ort='stube',nr=0,seite=0,neu=null,nochmal=false;
const $=q=>document.querySelector(q),ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
const STILE=['trick','papier','flach'];let stil=STILE.includes(P.get('stil'))?P.get('stil'):'trick';
/* Umschlag geht auf, danach steht der Brief da */
function umschlag(){if(ruhig)return;const d=document.createElement('div');d.id='umschlag';d.setAttribute('aria-hidden','true');
 d.innerHTML=`<svg viewBox="0 0 400 300"><rect y="60" width="400" height="240" rx="18" fill="#f3d6a8"/><g class="blatt"><rect x="28" y="72" width="344" height="210" rx="10" fill="#fffdf6"/>${herz(200,170,4,'#f0788a')}${ges(200,158,1.3)}</g><path d="M0 78V282q0 18 18 18H382q18 0 18-18V78L200 214Z" fill="#fff3dc"/><path class="klappe" d="M8 60H392L200 206Z" fill="#fbe6c4"/></svg>`;
 document.body.append(d);setTimeout(()=>d.remove(),2150)}
function geh(o,opt={}){
 if(ort==='stube'&&o!=='stube')try{history.pushState(1,'')}catch{}
 ort=o;if('nr'in opt)nr=opt.nr;if('seite'in opt)seite=opt.seite;if('nochmal'in opt)nochmal=opt.nochmal;richtung=opt.zur?'zur':'vor';zeig();richtung=''}
/* Zurück-Taste des Geräts führt immer nach Hause */
addEventListener('popstate',()=>{ort='stube';zeig()});

const knopf=(text,tat,haupt)=>({text,tat,haupt});
function zeig(){
 still();const t=W[L];document.documentElement.lang=L;document.title=t.titel;
 let bild='',label=t.bild,inhalt='',k=[],b;
 const sorte={lesen:'lesen',liste:'liste',mehr:'liste mehr'}[ort]||'';
 if(ort==='stube'){const da=briefDa(),h=stunde();
  const gruss=h<5?t.nacht:h<11?t.morgen:h<18?t.tag:h<23?t.abend:t.nacht;
  bild=svg('0 0 800 640',stube(S.gelesen,{brief:da,stunde:h}),label);
  inhalt=`<h1 tabindex="-1">${gruss}</h1><p>${da?t.post(BRIEFE[S.gelesen].ort[L]):S.gelesen>=BRIEFE.length?t.alle:t.fertigHeute}</p>`;
  if(da)k.push(knopf(t.oeffnen,()=>{umschlag();geh('lesen',{nr:S.gelesen,seite:0,nochmal:false})},1));
  if(S.gelesen)k.push(knopf(t.briefe,()=>geh('liste')));
  if(APP&&APP.neuDa&&APP.neuDa())k.push(knopf(t.neueApp,()=>APP.einbauen()))}
 else if(ort==='liste'){
  inhalt=`<h1 tabindex="-1">${t.listeT}</h1>`+BRIEFE.slice(0,S.gelesen).map((b,i)=>`<button class="brief" data-b="${i}"><svg viewBox="-46 -84 92 92" aria-hidden="true">${ANDENKEN[b.id]}</svg><span>${b.seiten[0][1][L][0]}<small>${b.ort[L]}</small></span></button>`).reverse().join('');
  k.push(knopf(t.stube,()=>geh('stube'),1))}
 else if(ort==='lesen'){b=BRIEFE[nr];const[box,tx]=b.seiten[seite],[h,p]=tx[L];
  bild=svg(box,SZENE[b.id](),h,seite?'YMid':'YMax');
  inhalt=`<div class="inhalt"><div class="marke" aria-hidden="true"><svg viewBox="-46 -84 92 92">${ANDENKEN[b.id]}</svg></div><h1 tabindex="-1">${h}</h1><p>${p}</p></div><div class="punkte" aria-hidden="true">${[0,1,2].map(i=>`<i class="${i<=seite?'an':''}"></i>`).join('')}</div>`;
  k.push(knopf(t.zurueck,()=>seite?geh('lesen',{seite:seite-1,zur:1}):geh(nochmal?'liste':'stube',{zur:1})));
  if(kannSprechen)k.push(knopf(t.hoeren,e=>vorlesen(e.currentTarget,h+'. '+p)));
  k.push(knopf(t.weiter,()=>seite<2?geh('lesen',{seite:seite+1}):geh('mehr'),1))}
 else if(ort==='mehr'){b=BRIEFE[nr];const M=MEHR[b.id],D=MEDIEN[b.id],q=x=>`<small>${x.autor}, ${x.lizenz}</small>`,
  bildchen=i=>D.fotos[i]?`<figure><img src="medien/${D.fotos[i].f}" alt="${D.fotos[i][L]}" width="${D.fotos[i].w}" height="${D.fotos[i].h}"><figcaption>${D.fotos[i][L]}${q(D.fotos[i])}</figcaption></figure>`:'',
  text=i=>`<h2>${M[L][i][0]}</h2><p>${M[L][i][1]}</p>${kannSprechen?`<button class="k klein" data-h="${i}">${t.hoeren}</button>`:''}`;
  inhalt=`<h1 tabindex="-1">${t.mehrT}</h1>${bildchen(0)}${text(0)}${bildchen(1)}${text(1)}${D.video?`<figure class="film"><button data-film aria-label="${t.film}"><img src="medien/${b.id}.jpg" alt=""><span>▶ ${t.film}</span></button><figcaption>${D.video[L]}${q(D.video)}</figcaption></figure>`:''}${text(2)}${bildchen(2)}<h2>${t.linkT}</h2><a class="k" target="_blank" rel="noopener noreferrer" href="https://${L}.wikipedia.org/wiki/${encodeURIComponent(M.wiki[L==='ru'?0:1].replace(/ /g,'_'))}">${t.link} ↗</a>${M.unesco?`<a class="k" target="_blank" rel="noopener noreferrer" href="${M.unesco}">${M.unesco.includes('/video/')?t.unescoFilm:t.unesco} ↗</a>`:""}<p class="hinweis">${t.linkHin}</p><p class="nachweis"><a target="_blank" href="nachweise.html">${t.nachweis}</a></p>`;
  k.push(knopf(t.zurueck,()=>geh('lesen',{seite:2,zur:1})));
  k.push(knopf(nochmal?t.zuDenBriefen:t.abholen,()=>{if(nochmal)return geh('liste');
   if(nr===S.gelesen){S={gelesen:nr+1,letzter:heute()};sichern()}neu=nr;geh('geschenk')},1))}
 else if(ort==='geschenk'){b=BRIEFE[nr];bild=svg('0 0 800 640',stube(S.gelesen,{neu:nr,stunde:stunde()}),label);
  inhalt=`<h1 tabindex="-1">${t.geschenk}</h1><p>${t.geschenkText(b.andenken[L])}</p>`;
  k.push(knopf(t.stube,()=>{neu=null;geh('stube')},1))}
 document.body.className=stil;const app=$('#app');app.className=sorte;if(richtung&&!ruhig){void app.offsetWidth;app.classList.add(richtung)}$('#bild').hidden=!bild;$('#bild').innerHTML=bild;
 $('#text').innerHTML=inhalt+`<div class="knoepfe">${k.map((x,i)=>`<button class="k${x.haupt?' haupt':''}" data-k="${i}">${x.text}</button>`).join('')}</div>`;
 document.querySelectorAll('[data-k]').forEach(e=>e.onclick=k[e.dataset.k].tat);
 document.querySelectorAll('[data-b]').forEach(e=>e.onclick=()=>geh('lesen',{nr:+e.dataset.b,seite:0,nochmal:true}));
 document.querySelectorAll('[data-h]').forEach(e=>e.onclick=()=>{const andere=spricht&&e.textContent!==t.halt;if(andere){still();document.querySelectorAll('[data-h]').forEach(x=>x.textContent=t.hoeren)}vorlesen(e,MEHR[BRIEFE[nr].id][L][e.dataset.h].join('. '))});
 const film=$('[data-film]');if(film)film.onclick=()=>{still();document.querySelectorAll('[data-h]').forEach(x=>x.textContent=t.hoeren);const v=document.createElement('video');Object.assign(v,{src:`medien/${BRIEFE[nr].id}.mp4`,poster:`medien/${BRIEFE[nr].id}.jpg`,controls:true,playsInline:true,autoplay:true});
  v.onerror=()=>{const p=document.createElement('p');p.className='hinweis';p.textContent=t.filmWeg;v.replaceWith(p)};film.replaceWith(v)};
 $('#bild').onclick=ort==='stube'&&briefDa()?k[0].tat:null;
 $('#app').scrollTop=0;if(document.activeElement===document.body&&gestartet)$('h1').focus({preventScroll:true})}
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
