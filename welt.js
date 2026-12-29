/* Die Orte, an denen die App spielt: Stube, Geschenkschrank und das Auspacken. In der Stube liegt Wichtiges zwischen x=170 und x=630. */
const himmel=h=>h<6||h>=21?['#2c3a70','#53679f','nacht']:h<10?['#ffd9c2','#cfeaf2','frueh']:h<18?['#a9ddee','#def3f5','tag']:['#f7b79b','#ffe1b0','abend'];
const jahreszeit=m=>['winter','winter','fruehling','fruehling','fruehling','sommer','sommer','sommer','herbst','herbst','herbst','winter'][m];
const STERN='M0-11 3-3 11 0 3 3 0 11-3 3-11 0-3-3Z';
const funkeln=(x,y,w=1)=>`<g class="funkelt" fill="#fff3a8" stroke="#f3b13d" stroke-width="1.5">${[[-40,-60,1],[42,-52,.8],[-46,-14,.7],[46,-8,1],[0,-88,.9]].map(([a,b,s])=>`<path transform="translate(${x+a*w} ${y+b*w}) scale(${s*w})" d="${STERN}" stroke="#d9952b"/>`).join('')}</g>`;
/* Lichterkette: Bögen von x0 bis x1, die Lämpchen glimmen nacheinander */
const BUNT=['#ff7d7d','#ffd257','#6fc7d6','#9ed07a','#f79ac0','#a98be0'];
const lichter=(x0,x1,y,boegen,tief=22,r=8)=>{const b=(x1-x0)/boegen;return`<path d="M${x0} ${y}${viele(boegen,()=>`q${b/2} ${tief*2} ${b} 0`)}" stroke="#6b8f5e" stroke-width="3" fill="none"/>`+viele(boegen*3,i=>{const f=(i%3+1)/4,x=x0+b*(Math.floor(i/3)+f),yy=y+tief*4*f*(1-f)+r;return`<circle cx="${x}" cy="${yy}" r="${r*1.9}" fill="${BUNT[i%6]}" opacity=".3"/><circle cx="${x}" cy="${yy}" r="${r}" fill="${BUNT[i%6]}"/>`})+[0,1].map(k=>`<g class="lampe" style="animation-delay:${-k*1.35}s">${viele(boegen*3,i=>{if(i%2!==k)return'';const f=(i%3+1)/4;return`<circle cx="${x0+b*(Math.floor(i/3)+f)}" cy="${y+tief*4*f*(1-f)+r}" r="${r*.62}" fill="#fffbe0" stroke="none"/>`})}</g>`).join('')};
/* Paket mit Gesicht, Nullpunkt unten in der Mitte. offen: der Deckel fliegt weg */
const deckel=`<rect x="-52" y="-84" width="104" height="24" rx="7" fill="#f0788a"/><rect x="-10" y="-84" width="20" height="24" fill="#ffd257"/><path d="M0-86q-34-34-40-8 2 14 40 8zM0-86q34-34 40-8-2 14-40 8z" fill="#ffd257"/><circle cy="-88" r="9" fill="#f5b93a"/>`;
const paket=(auf=0)=>`<rect x="-45" y="-62" width="90" height="62" rx="8" fill="#ff9aa8"/><rect x="-10" y="-62" width="20" height="62" fill="#ffd257"/><g transform="translate(0 -30)"><circle r="21" fill="#fff3dc"/>${ges(0,-3,.8)}</g>${auf?'':deckel}`;
/* tippbar: hüpft beim Antippen */
const tipp=(inner,art='herz')=>`<g class="tipp" data-tipp="${art}">${inner}</g>`;
/* Was draußen vor dem Fenster fällt oder fliegt */
const wetterteil=(jz,i,x,y)=>jz==='winter'?`<circle cx="${x}" cy="${y}" r="${3+i%3}" fill="#fff" stroke="none"/>`:`<path transform="translate(${x} ${y}) rotate(${i*47})" d="M-8 0q8-9 16 0-8 9-16 0z" fill="${jz==='herbst'?['#e8873a','#d8574a','#f0b63c'][i%3]:['#ffb3c8','#ffd9e4'][i%2]}"/>`;
const draussen=jz=>jz==='sommer'?`<g class="flattert"><path d="M452 196q-16-18-20-2 2 12 20 6zM452 196q16-18 20-2-2 12-20 6z" fill="#f79a5a"/></g>`
 :[0,1].map(k=>`<g class="schneit" style="animation-duration:${k?17:11}s">${viele(jz==='winter'?9:4,i=>{const x=258+((i*2+k)*67)%284,y=80+((i*2+k)*89)%232;return wetterteil(jz,i*2+k,x,y)+wetterteil(jz,i*2+k,x,y-232)})}</g>`).join('');

function stube(gelesen,{brief,stunde=12,monat=0,tag=1}={}){
 const [o,u,z]=himmel(stunde),jz=jahreszeit(monat),fest=monat===11&&tag>=15||monat===0&&tag<=14;
 /* Im Schrank stehen die neuesten sieben Geschenke, bis drei in einer Reihe, danach in zwei. Alle zusammen zeigt die Liste, die Zahl steht auf der Schublade. */
 const mitPaket=gelesen<BRIEFE.length,wie=mitPaket?7:8,da=BRIEFE.slice(Math.max(0,gelesen-wie),gelesen),plaetze=[...da.map(b=>ANDENKEN[b.id]),...(mitPaket?[0]:[])],n=plaetze.length,oben=n>4?n>>1:0,
  platz=i=>{const r=oben&&i<oben,m=r?oben:n-oben,k=r?i:i-oben;return[400+(k-(m-1)/2)*(oben?106:112),r?476:570]},gr=oben?.78:1.12;
 return `<defs><linearGradient id="hi" x2="0" y2="1"><stop stop-color="${o}"/><stop offset="1" stop-color="${u}"/></linearGradient><clipPath id="fe"><rect x="250" y="76" width="300" height="232" rx="14"/></clipPath></defs>

<path d="M160 2Q280 36 400 16T640 2" stroke="#c98a5b" stroke-width="4" fill="none"/>${[['#f0788a',200,16],['#f7c948',262,25],['#7cc4d4',324,26],['#a9cf88',476,16],['#f79db1',538,12],['#a98be0',600,11]].map(([f,x,y])=>`<path d="M${x-15} ${y-6}h30L${x} ${y+22}z" fill="${f}"/>`).join('')}
<rect x="232" y="62" width="336" height="262" rx="24" fill="#fffaf0"/><g clip-path="url(#fe)"><rect x="250" y="76" width="300" height="232" fill="url(#hi)"/>${z=='nacht'?`<g class="funkelt">`+viele(14,i=>`<circle cx="${262+(i*83)%280}" cy="${90+(i*47)%110}" r="2.8" fill="#fff3c4"/>`)+'</g>'+tipp(g(490,170,.95,mond('zu')),'stern'):tipp(sonne(490,z=='tag'?124:156,28),'stern')}<g class="zieht">${tipp(wolke(330,128,.7)+ges(328,121,.74,z=='nacht'?'zu':'auf'))}</g>${g(-20,-62,1,huegel(330,jz==='winter'?(z=='nacht'?'#a9bfdb':'#f3f9fc'):z=='nacht'?'#5f8d79':jz==='herbst'?'#dcc27a':'#a9d48c',26))}<g transform="translate(330 248)"><rect x="-20" y="-28" width="40" height="28" fill="#fff6e4"/><path d="M-28-26 0-52 28-26z" fill="${jz==='winter'?'#fff':'#d97b5c'}"/><rect x="-6" y="-17" width="12" height="17" rx="6" fill="${z=='nacht'||z=='abend'?'#ffd257':'#8a5f45'}"/></g>${draussen(jz)}</g>
<path d="M400 76V308M250 176H550" stroke="#fffaf0" stroke-width="10"/>
<g class="vorhang"><path d="M228 58q48 70 0 190-10 6-26 4 14-110-6-194z" fill="#f28b8b"/></g><g class="vorhang rechts"><path d="M572 58q-48 70 0 190 10 6 26 4-14-110 6-194z" fill="#f28b8b"/></g><path d="M194 58h412v18q-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-2 2-4 0z" fill="#f28b8b"/><rect x="180" y="48" width="440" height="14" rx="7" fill="#c98a5b"/>${fest?lichter(196,604,60,4,20,7):''}
<rect x="206" y="318" width="388" height="22" rx="9" fill="#c98a5b"/>
${tipp(g(268,322,1.08,`<g class="${brief?'staunt':'atmet'}">`+katze()+(fest?`<g transform="translate(0 -88) rotate(-6)"><path d="M-24 4Q-10-42 26-26 14-20 22 4z" fill="#d8474a"/><rect x="-28" y="0" width="54" height="13" rx="6.5" fill="#fff"/><circle cx="27" cy="-25" r="8" fill="#fff"/></g>`:'')+'</g>'))}
${tipp(`<g transform="translate(362 320)"><path d="M-19-28h38l-5 28h-28z" fill="#e88b7a"/>${ges(0,-13,.55)}</g>${blume(['margerite','#fff'],362,296,30,.8,'wiegt')}`)}
${brief?`<g class="post einflug">${g(500,318,1.2,schwalbe(1),'wippt')}</g>`:tipp(g(492,318,1.08,schwalbe(0),'wippt'))}
<g class="regal"><path d="M196 606h26l-5 20h-14zM578 606h26l-7 20h-14z" fill="#a8703f"/>
<path d="M182 388 126 402V588L182 598z" fill="#d99a66"/><path d="M172 404 138 412V578L172 584z" fill="#dff2f5"/><path d="M618 388 674 402V588L618 598z" fill="#d99a66"/><path d="M628 404 662 412V578L628 584z" fill="#dff2f5"/><path d="M164 424 146 446M654 424 636 446" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="132" cy="496" r="5" fill="#ffd257"/><circle cx="668" cy="496" r="5" fill="#ffd257"/>
<rect x="180" y="378" width="440" height="230" rx="10" fill="#d99a66"/><rect x="194" y="390" width="412" height="182" rx="8" fill="#fff1d6"/>${oben?'<rect x="194" y="474" width="412" height="11" fill="#c98a5b"/>':''}${lichter(196,604,391,4,oben?9:16,oben?5:7)}
${plaetze.map((p,i)=>{const[x,y]=platz(i);return p?g(x,y,gr,p,'atmet'):g(x,y,gr*.84,paket(),brief?'wackelt':'atmet')}).join('')}
<path d="M168 384q0-16 18-16h112q102-26 204 0h112q18 0 18 16z" fill="#c98a5b"/>${herz(400,372,.75)}
<rect x="190" y="570" width="420" height="34" rx="7" fill="#c98a5b"/>${gelesen?`<rect x="352" y="574" width="96" height="26" rx="13" fill="#fff6dc"/>${herz(378,590,.62)}<text x="408" y="595" text-anchor="middle" font-size="23" font-weight="900" fill="#43302a">${gelesen}</text>`:'<circle cx="400" cy="587" r="7" fill="#ffd257"/>'}</g>`}

/* Obendrauf auf dem Schrank */
const schrankdach=()=>`<svg class="dach" viewBox="0 0 400 150" aria-hidden="true">${kontur(`${tipp(g(92,132,1.05,katze()))}${tipp(`<g transform="translate(196 132)"><path d="M-19-28h38l-5 28h-28z" fill="#6db3bf"/>${ges(0,-13,.55)}</g>${blume(['tulpe','#f0788a'],196,108,30,.95,'wiegt')}`)}${tipp(g(292,132,.98,schwalbe(0),'wippt'))}<path d="M6 150v-8q0-12 12-12h364q12 0 12 12v8z" fill="#c98a5b"/>`)}</svg>`;
const kette=`<svg class="kette" viewBox="0 0 400 40" aria-hidden="true">${lichter(4,396,3,4,15,6)}</svg>`;
/* Eine Nische mit Geschenk. Farben wechseln, damit jede anders aussieht */
const NISCHE=['#bfe3ea','#ffd3da','#ffe59b','#cfe8b5','#dccdf5','#ffd0a8'];
const nische=(inner,i,k='')=>`<span class="nische" style="background-color:${NISCHE[i%6]}"><svg viewBox="${k==='wackelt'?'-70 -124 140 130':'-60 -98 120 106'}" aria-hidden="true">${kontur(`<circle cy="-42" r="50" fill="#fff" opacity=".55"/><g class="${k||'atmet'}" style="animation-delay:${k==='plopp'?1.25:-(i%5)*.7}s">${inner}</g>${k==='plopp'?funkeln(0,2):`<path transform="translate(${i%2?44:-44} -78) scale(.8)" d="${STERN}" fill="#fff" stroke="#f3b13d" stroke-width="1.5"/>`}`)}</svg></span>`;

/* Auspacken: Paket wackelt, Deckel fliegt, Geschenk springt heraus */
const auspacken=id=>`<rect width="800" height="640" fill="#ffd98f"/><g transform="translate(400 300)"><g class="strahltauf"><g class="strahlen">${viele(12,i=>`<path d="M0 0-70-620H70Z" fill="#ffe9b8" stroke="none" transform="rotate(${i*30})"/>`)}</g><circle r="190" fill="#fff6dc" stroke="none"/></g><circle class="welle" r="150" stroke="#fff" stroke-width="26" fill="none"/></g>
<ellipse cx="400" cy="566" rx="190" ry="24" fill="#e8b765" stroke="none"/><g transform="translate(400 566) scale(1.75)"><g class="paketganz">${paket(1)}<g class="deckel">${deckel}</g></g></g>
<g class="springt">${g(400,410,2.7,ANDENKEN[id],'atmet')}</g><g class="funken">${funkeln(400,400,2.6)}</g>
${viele(28,i=>{const a=i*2.4,r=190+(i*53)%170;return`<g class="konfetti" style="--x:${Math.round(Math.cos(a)*r)}px;--y:${Math.round(Math.sin(a)*r*.9-90)}px;--d:${(i*97)%720}deg;animation-delay:${1.4+(i%5)*.05}s">${i%4?`<rect x="392" y="392" width="17" height="11" rx="3" fill="${BUNT[i%6]}" stroke="none"/>`:herz(400,402,.95,BUNT[i%6])}</g>`})}`;
