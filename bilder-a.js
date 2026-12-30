/* Zeichnungen Paket A */
{
/* Linie mit dunklem Rand, für Arme, Schwänze, Äste */
const dick=(d,f,w)=>`<path d="${d}" stroke="#5b3a2e" stroke-width="${w+5}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${f}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const strich=(d,f,w=3)=>`<path d="${d}" stroke="${f}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
/* kleines Gesicht mit wenig Zeichen, für viele kleine Figuren */
const klein=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-18 9h.1M18 9h.1" stroke="#ffb0a8" stroke-width="10" stroke-linecap="round"/><path d="M-12 0h.1M12 0h.1" stroke="#3a2a26" stroke-width="9" stroke-linecap="round"/><path d="M-5 7q5 5 10 0" stroke="#3a2a26" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
const spiegel=(x,y,s,inner)=>`<g transform="translate(${x} ${y}) scale(${-s} ${s})">${inner}</g>`;

/* Sauna */
const quast=`${dick('M0-8V-44','#a8703f',8)}<g fill="#7dbb62"><ellipse cy="-74" rx="15" ry="20"/><ellipse cx="-19" cy="-62" rx="14" ry="18" transform="rotate(-32 -19 -62)"/><ellipse cx="19" cy="-62" rx="14" ry="18" transform="rotate(32 19 -62)"/><ellipse cy="-54" rx="17" ry="14"/></g>${strich('M0-48V-84M0-54l-22-14M0-54l22-14','#5c9a48')}`;
const eimer=`${g(10,-24,.78,quast,'',12)}${dick('M-18-44-32-78','#c98a5b',7)}<path d="M-36-50h72L28 0h-56z" fill="#e9b777"/>${strich('M-18-48l4 46M18-48l-4 46','#cf9857',2.5)}<path d="M-35-42h70l-1.500 8h-67zM-30-10h60l-1.300 7h-57.400z" fill="#b98046"/>${ges(0,-24,.95)}`;
const stein=(x,y,r,f)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.76}" fill="${f}"/>`;
const saunaofen=`<path d="M-42 0h84v-74h-84z" fill="#6c7480"/><rect x="-24" y="-28" width="48" height="20" rx="5" fill="#ffb84d"/>${strich('M-14-12q4-10 8-2 4-12 10 0 4-8 8 2','#e2503f',4)}${ges(0,-54,1,'zu')}${[[-34,-80],[-12,-83],[12,-83],[34,-80],[-23,-95],[1,-98],[24,-95]].map(([x,y],i)=>stein(x,y,14,['#a9b0ba','#c3c9d1','#939ba6'][i%3])).join('')}`;

/* Lavendel */
const rispe=(x,y,s=1,r=0,f='#9a7bd6')=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0V-46" stroke="#6fa765" stroke-width="5"/><path d="M0-41q-15 2-15-9 0-6 4-8-6-7 1-13-4-9 4-10 1-8 6-8t6 8q8 1 4 10 7 6 1 13 4 2 4 8 0 11-15 9z" fill="${f}"/><path d="M-6-55l6 5 6-5M-6-67l6 5 6-5M-4-78l4 4 4-4" stroke="#6f52b5" stroke-width="2.5" fill="none"/></g>`;
const strauss=`${rispe(-10,-30,.7,-34,'#8a6bcb')}${rispe(10,-30,.7,34,'#8a6bcb')}${rispe(-5,-32,.74,-15)}${rispe(5,-32,.74,15)}${rispe(0,-30,.76,0,'#ab8fe3')}<path d="M-30-46q30-12 60 0L12 0h-24z" fill="#fff3dc"/><path d="M-30-46q30 14 60 0-14 18-30 18t-30-18z" fill="#f7dfb8"/>${ges(0,-20,.72)}`;
const saeckchen=`<path d="M-30 0q-12-26 4-46h52q16 20 4 46-30 8-60 0z" fill="#cdb8ee"/><path d="M-24-46q-10-16-2-20 26 8 52 0 8 4-2 20z" fill="#e2d5f7"/><path d="M-25-46h50" stroke="#f0788a" stroke-width="6" stroke-linecap="round"/>${ges(0,-24,.95)}`;
const busch=(x,y,s=1)=>g(x,y,s,`${rispe(-16,0,.85,-26,'#8a6bcb')}${rispe(16,0,.85,26,'#8a6bcb')}${rispe(0,0,1.08,0,'#ab8fe3')}<path d="M-26 4q-4-22 10-26 8-10 16-2 10-8 18 4 12 4 8 24z" fill="#7fb573"/>`);

/* Seepferdchen, schaut nach links */
const seepferd=(f='#f7a94b',bauch='#ffe0a3',tasche=0)=>`${dick('M4-30Q14-8-2-5-16-4-14-14-11-21-5-15',f,10)}<path d="M20-58q20-4 20 12 0 14-19 10z" fill="#ffd77a"/>${strich('M25-52l10-2M25-46h11M24-41l10 3','#e39a3c',2)}<path d="M-8-66q32-2 32 20 0 18-14 30-10 2-13-8-14-8-13-24z" fill="${f}"/><path d="M-9-58q-10 8-6 20 4 9 12 11 6-14-6-31z" fill="${bauch}"/>${tasche?`<ellipse cx="-7" cy="-32" rx="15" ry="13" fill="${bauch}"/>${strich('M-16-37q9 6 18 0','#e39a3c',2.5)}`:strich('M-11-50l8 1M-13-42l9 1M-11-34l8-1','#f0bd6e',2.5)}<path d="M-20-92-14-80-6-93 0-80 10-88 8-70h-28z" fill="#ffd257"/><path d="M-24-70-42-65q-6-5-7 1l1 9q2 5 7 1l19-4z" fill="${f}"/><circle cx="-9" cy="-68" r="19" fill="${f}"/>${ges(-9,-70,.72)}`;
const pferdchen=(f)=>`${dick('M4-30Q14-8-2-5-16-4-12-16',f,9)}<path d="M18-58q20-4 20 12 0 14-19 10z" fill="#ffd77a"/><path d="M-8-66q32-2 32 20 0 18-14 30-10 2-13-8-14-8-13-24z" fill="${f}"/><path d="M-20-90-14-80-6-93 0-80 10-88 8-70h-28z" fill="#ffd257"/><path d="M-24-70-42-65q-6-5-7 1l1 9q2 5 7 1l19-4z" fill="${f}"/><circle cx="-9" cy="-68" r="19" fill="${f}"/>${klein(-9,-70,.72)}`;
const algen=(x,y,h,f)=>strich(`M${x} ${y}q-14 ${-h/4} 0 ${-h/2}t0 ${-h/2}`,f,9);
const blasen=(x,y)=>`<g fill="#fff" opacity=".7"><circle cx="${x}" cy="${y}" r="7"/><circle cx="${x+12}" cy="${y-20}" r="5"/><circle cx="${x-2}" cy="${y-36}" r="4"/></g>`;

/* Brot */
const laib=(gesicht=1)=>`<path d="M-58 8Q-38-18-2-20T58-18Q38 14 4 18T-58 8z" fill="#e6a652"/><path d="M-44 4Q-28-12 0-13T42-12Q26 6 2 9T-44 4z" fill="#f6cc83" stroke="none"/>${strich('M-34-8l5 6M-20-14l4 7M22-16l1 7M36-17l-2 6','#b97633',3.5)}${gesicht?ges(1,-1,.82):''}`;
const schoti=(gesicht=1)=>`<g transform="translate(0 -36) rotate(-20) scale(.86)">${laib(gesicht)}</g>`;
const baecker=`<path d="M-30 0q-6-52 30-52T30 0z" fill="#fff"/>${dick('M-24-36-44-20','#fff',13)}${dick('M24-36 46-44','#fff',13)}<path d="M-16 0v-32h32V0z" fill="#e2604f"/><circle cy="-70" r="27" fill="#fbdcc0"/><path d="M-27-78q-6-22 12-26 15-12 30 0 18 4 12 26-27-10-54 0z" fill="#fff"/><path d="M-15-59q8-7 15-1 7-6 15 1-8 8-15 3-7 5-15-3z" fill="#6b4a38"/>${ges(0,-72,.8)}`;
const kaese=`<path d="M-34 0v-22L22-40q14 6 14 18V0z" fill="#ffe08a"/><path d="M-34-22 22-40q14 6 14 18z" fill="#fff0bd"/><circle cx="24" cy="-8" r="4" fill="#efc65c"/>${ges(-2,-13,.7)}`;
const traube=(x,y,s=1,f='#9070c8')=>g(x,y,s,`<path d="M0-4q-22-8-24 10 16 10 24-10zM0-4q22-10 26 8-16 12-26-8z" fill="#7fb95f"/><g fill="${f}"><circle cx="-12" cy="10" r="9"/><circle cy="8" r="9"/><circle cx="12" cy="10" r="9"/><circle cx="-7" cy="23" r="9"/><circle cx="7" cy="23" r="9"/><circle cy="36" r="9"/></g>`);

/* Giraffe, schaut nach links; h = Halslänge */
const giraffe=(h=90,art='auf')=>`${dick('M56-74q14 14 8 32','#f3c56d',5)}<ellipse cx="65" cy="-38" rx="6" ry="9" fill="#8a5a36"/>${[-24,-4,30,48].map((x,i)=>`<rect x="${x-7}" y="-56" width="14" height="56" rx="6" fill="${i%2?'#f3c56d':'#e3b053'}"/><path d="M${x-7}-10h14V0h-14z" fill="#8a5a36"/>`).join('')}<path d="M-40-66-46 ${-88-h}h28L6-88z" fill="#f3c56d"/><ellipse cx="14" cy="-68" rx="48" ry="27" fill="#f3c56d"/><path d="M-34-62-38-78 4-90 20-80-4-56z" fill="#f3c56d" stroke="none"/><path stroke="none" fill="#c07f3e" d="${[[8,-80,9],[30,-76,10],[18,-58,9],[44,-60,8],[-6,-62,8],[-22,-76,7]].map(([x,y,r])=>`M${x-r} ${y-3}l${r-2}-${r-2} ${r} 3 3 ${r}-${r} ${r-3}-${r-1}-2z`).join('')}${viele(Math.floor(h/20),i=>`M${-36+i%2*9} ${-94-i*20}l8-6 7 6-3 9-9 0z`)}"/>${strich(`M-39 ${-118-h}l-5-18M-23 ${-118-h}l5-18`,'#d9a24a',6)}<circle cx="-44" cy="${-137-h}" r="5.5" fill="#8a5a36"/><circle cx="-18" cy="${-137-h}" r="5.5" fill="#8a5a36"/><ellipse cx="-62" cy="${-108-h}" rx="13" ry="7" fill="#e3b053" transform="rotate(20 -62 ${-108-h})"/><ellipse cx="0" cy="${-108-h}" rx="13" ry="7" fill="#e3b053" transform="rotate(-20 0 ${-108-h})"/><ellipse cx="-31" cy="${-100-h}" rx="25" ry="24" fill="#f3c56d"/><ellipse cx="-31" cy="${-87-h}" rx="19" ry="13" fill="#ffe9c4"/>${ges(-31,-101-h,.88,art)}`;
const akazie=(x,y,s=1)=>g(x,y,s,`${dick('M0 0Q-4-50 0-86M0-60-34-104M0-70 36-108','#9a6a46',11)}<g fill="#8dbb62"><ellipse cx="-40" cy="-116" rx="48" ry="19"/><ellipse cx="42" cy="-120" rx="50" ry="19"/><ellipse cy="-136" rx="58" ry="22"/></g>`);

/* Weltall */
const rakete=`<path class="flackert" d="M-13-18Q-16-4 0 0 16-4 13-18z" fill="#ffb84d"/><path d="M-18-46q-22 12-20 36l22-9zM18-46q22 12 20 36l-22-9z" fill="#e2503f"/><path d="M0-92q32 28 21 76h-42Q-32-64 0-92z" fill="#fff6e8"/><path d="M0-92q17 14 21 32-21 7-42 0Q-17-78 0-92z" fill="#e2503f"/>${ges(0,-40,.9)}<path d="M-21-20h42l-3 8h-36z" fill="#5fa8c4"/>`;
const kosmonautin=`<path d="M-34 0q-6-46 34-46T34 0z" fill="#f58a3c"/><path d="M-13-40h26v14h-26z" fill="#fff6e8"/><circle cy="-66" r="37" fill="#fff"/><circle cy="-64" r="27" fill="#fbdcc0"/><path d="M-27-66q0-26 27-26t27 26q-10-14-24-14-6 9-30 14z" fill="#7a5236"/>${ges(0,-62,.95)}<circle cx="-37" cy="-62" r="7" fill="#e2503f"/><circle cx="37" cy="-62" r="7" fill="#e2503f"/>`;
const moewe=`<path d="M24-20q18-2 24 6-8 10-24 4z" fill="#8fa3b5"/><ellipse cy="-20" rx="28" ry="18" fill="#fff"/><g class="flattert"><path d="M2-26Q16-70 52-66 48-34 20-16z" fill="#c8d6e2"/></g><circle cx="-24" cy="-38" r="18" fill="#fff"/><path d="M-38-33-56-28-38-25z" fill="#f3a03d"/>${ges(-25,-40,.58)}`;
const stern=(x,y,r,f='#fff3b8')=>`<path class="funkelt" opacity=".95" transform="translate(${x} ${y}) scale(${r/10})" d="M0-10 2.5-2.5 10 0 2.5 2.5 0 10-2.5 2.5-10 0-2.5-2.5z" fill="${f}"/>`;
const radio=`<path d="M22-52 40-84" stroke="#8b9aa8" stroke-width="4" stroke-linecap="round"/><rect x="-40" y="-54" width="80" height="54" rx="10" fill="#e88b5a"/><rect x="-32" y="-46" width="64" height="30" rx="8" fill="#ffe9c4"/>${ges(0,-33,.8)}<circle cx="-20" cy="-8" r="5" fill="#fff3e2"/><circle cx="20" cy="-8" r="5" fill="#fff3e2"/>`;
const garnrolle=`<rect x="-26" y="-12" width="52" height="12" rx="5" fill="#d9a066"/><rect x="-20" y="-52" width="40" height="42" fill="#f0788a"/>${strich('M-19-45h38M-19-17h38','#d95f73',2.5)}<rect x="-26" y="-62" width="52" height="12" rx="5" fill="#d9a066"/>${ges(0,-33,.78)}`;

/* Regenbogen in sieben Farben */
const farben=['#ee6f6f','#f7a552','#fbdc66','#8cc97a','#7fcbe8','#6f92dc','#a98be0'];
const siebenfarben=(x,y,r,w,rand=5)=>`<path d="M${x-r+w*3} ${y}a${r-w*3} ${r-w*3} 0 0 1 ${2*(r-w*3)} 0" stroke="#5b3a2e" stroke-width="${w*7+rand}" fill="none"/>${farben.map((f,i)=>`<path d="M${x-r+i*w} ${y}a${r-i*w} ${r-i*w} 0 0 1 ${2*(r-i*w)} 0" stroke="${f}" stroke-width="${w+.6}" fill="none"/>`).join('')}`;
const ring=(x,y,r,w)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#5b3a2e" stroke-width="${w*7+4}"/>${farben.map((f,i)=>`<circle cx="${x}" cy="${y}" r="${r+w*3-i*w}" fill="none" stroke="${f}" stroke-width="${w+.5}"/>`).join('')}`;
const tropfen=(f='#8fd0ef')=>`<path d="M0-92Q34-50 32-30 28 0 0 0T-32-30Q-34-50 0-92z" fill="${f}"/><path d="M-20-32q-1-10 6-20" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>${ges(0,-28,1)}`;
const flieger=`<path d="M6-18 30-46h12L30-16zM40-24l14-18h10L56-18z" fill="#e2503f"/><path d="M-50-14q4-18 34-18h52q20 2 26 12-4 14-26 16h-54q-28 0-32-10z" fill="#fff6e8"/><path d="M4-10h26l-14 20H2z" fill="#e2503f"/><circle cx="6" cy="-22" r="4" fill="#8fd0ef"/><circle cx="20" cy="-22" r="4" fill="#8fd0ef"/><circle cx="34" cy="-22" r="4" fill="#8fd0ef"/>${ges(-26,-20,.62)}`;
const wolkebogen=`${siebenfarben(0,-24,42,3.6,4)}<g fill="#fff"><circle cx="-32" cy="-14" r="12"/><circle cx="-14" cy="-20" r="15"/><circle cx="8" cy="-21" r="16"/><circle cx="29" cy="-14" r="13"/><rect x="-44" y="-16" width="87" height="16" rx="8"/></g>${ges(-1,-15,.8)}`;

/* Teppich */
const teppich=`${strich(viele(12,i=>`M${-38+i*6.9}-88v8M${-38+i*6.9}-8v8`),'#f3dcae',4)}<rect x="-43" y="-82" width="86" height="76" rx="3" fill="#c94a44"/><rect x="-35" y="-74" width="70" height="60" fill="#2f5f8a"/><rect x="-29" y="-68" width="58" height="48" fill="#d9604f"/>${[[-39,-78],[39,-78],[-39,-10],[39,-10],[0,-78],[0,-10],[-39,-44],[39,-44],[-20,-78],[20,-78],[-20,-10],[20,-10]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.400" fill="#ffd98a" stroke="none"/>`).join('')}<path d="M0-70 27-44 0-18-27-44z" fill="#ffe2a0"/>${ges(0,-46,.78)}<path d="M-29-68h12l-12 12zM29-68H17l12 12zM-29-20h12l-12-12zM29-20H17l12-12z" fill="#7fb2c9"/>`;
const kessel=(f,art='auf')=>`<ellipse cy="-4" rx="30" ry="6" fill="#8a5a36"/><path d="M-40-52q-8 50 24 52h32q32-2 24-52z" fill="#8d97a5"/><ellipse cy="-52" rx="42" ry="11" fill="#a9b3bf"/><ellipse cy="-52" rx="34" ry="7" fill="${f}"/>${ges(0,-26,1,art)}`;
const strang=(x,y,f)=>`<g transform="translate(${x} ${y})"><path d="M-10 0q-10 34-2 56h24q8-22-2-56z" fill="${f}"/>${strich('M-4 4q-5 26 0 48M4 4q5 26 0 48','#00000030',2)}<rect x="-12" y="20" width="24" height="7" rx="3" fill="#fff3dc"/></g>`;
const granatapfel=`<path d="M-10-54-13-66-4-60 0-70 4-60 13-66 10-54z" fill="#c9403c"/><circle cy="-28" r="29" fill="#e2564c"/>${ges(0,-30,.9)}`;
const knuepferin=`<path d="M-34 0q-8-56 34-56T34 0z" fill="#3f8f8a"/><circle cy="-76" r="32" fill="#f2b84b"/><path d="M-20-52q20 16 40 0l-4 20q-16 8-32 0z" fill="#f2b84b"/><circle cy="-74" r="23" fill="#f3cda8"/><path d="M-23-76q2-20 23-21 21 1 23 21-10-11-23-11t-23 11z" fill="#4a342b"/>${ges(0,-72,.8)}`;

/* Faultier: Nullpunkt am Ast, hängt nach unten; l = Armlänge */
const faultier=(l=26,art='auf')=>`${dick(`M44 ${l+34}Q52 ${l} 46 2`,'#a88a63',15)}${dick(`M-10 ${l+30}Q-6 ${l} -10 2`,'#a88a63',15)}<path d="M-46 ${l+24}q44-26 92-6 26 14 16 36-22 24-62 22-46-4-46-52z" fill="#b99a70"/><path d="M-10 ${l+62}q28 10 56-2" stroke="#8fae62" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>${strich(`M8 ${l+28}l4 9M24 ${l+26}l4 9M40 ${l+32}l3 8M20 ${l+46}l4 8M38 ${l+48}l3 7`,'#8fae62',4)}${dick(`M26 ${l+38}Q36 ${l} 28 2`,'#c6a87d',15)}${dick(`M-50 ${l+44}Q-58 ${l} -50 2`,'#c6a87d',15)}${strich('M-56-4v-9M-50-5v-9M-44-4v-9M-16-4v-9M-10-5v-9M-4-4v-9M22-4v-9M28-5v-9M34-4v-9M40-4v-9M46-5v-9M52-4v-9','#5b3a2e',4)}<circle cx="-34" cy="${l+42}" r="29" fill="#b99a70"/><ellipse cx="-34" cy="${l+45}" rx="23" ry="20" fill="#f3e0bd"/><path d="M-57 ${l+42}q6-9 17-4 0 9-14 11zM-11 ${l+42}q-6-9-17-4 0 9 14 11z" fill="#8a6a48" stroke="none"/>${ges(-34,l+42,.85,art,art==='zu'?'#3a2a26':'#2c1f1b')}<ellipse cx="-34" cy="${l+44}" rx="5" ry="3.5" fill="#4a342b"/>`;
const blatt=(x,y,r,s=1,f='#6fb560')=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0Q-22-24 0-60 22-24 0 0z" fill="${f}"/><path d="M0-4V-46" stroke="#4f9048" stroke-width="3" stroke-linecap="round"/></g>`;
const frosch=`<ellipse cx="-24" cy="-8" rx="15" ry="8" fill="#5fae52"/><ellipse cx="24" cy="-8" rx="15" ry="8" fill="#5fae52"/><ellipse cy="-22" rx="29" ry="21" fill="#7cc866"/><circle cx="-13" cy="-42" r="11" fill="#7cc866"/><circle cx="13" cy="-42" r="11" fill="#7cc866"/><ellipse cy="-14" rx="17" ry="12" fill="#e6f5c8"/>${ges(0,-40,1.05)}`;

/* Spitze */
const um=(n,rad,w=0)=>Array.from({length:n},(_,i)=>{const a=(i+w)*2*Math.PI/n;return[(rad*Math.cos(a)).toFixed(1),(-46+rad*Math.sin(a)).toFixed(1)]});
const stern6=`<path d="M${um(12,37,-.5)[0].join(' ')}${[...um(12,37,.5)].map(q=>`A10 10 0 0 1 ${q.join(' ')}`).join('')}z" fill="#fffdf8"/><path d="${um(6,24).map((q,i)=>`M${q.join(' ')}L${um(6,34)[i].join(' ')}`).join('')}" stroke="#9cc7e6" stroke-width="9" stroke-linecap="round"/><path d="${um(6,33,.5).map(q=>`M${q.join(' ')}h.1`).join('')}" stroke="#9cc7e6" stroke-width="8" stroke-linecap="round"/><circle cy="-46" r="19" fill="none" stroke="#bcd9ec" stroke-width="2.5"/>${ges(0,-49,.8)}`;
const kloeppel=()=>`<path d="M-3-52h6v14h-6z" fill="#e9b777"/><circle cy="-55" r="6" fill="#d99b5a"/><rect x="-7" y="-46" width="14" height="13" rx="3" fill="#fffdf8"/><path d="M-6-33H6q8 14 4 30Q0 4-10-3-14-19-6-33z" fill="#e9b777"/>${klein(0,-17,.42)}`;
const wellenband=(x,y,n,b,h,f='#fff',w=8)=>strich(`M${x} ${y}`+viele(n,i=>`q${b/2} ${i%2?h:-h} ${b} 0`),f,w);

/* Moai */
const moai=(hut=0,f='#a7a49b',art='auf')=>`${hut?'<path d="M-24-104q-2-20 24-20t24 20z" fill="#c9604a"/>':''}<path d="M-31-94q-9 4-8 26l7 8zM31-94q9 4 8 26l-7 8z" fill="#8f8c84"/><path d="M-34 0Q-40-34-27-50-34-62-32-98-30-108 0-108T32-98Q34-62 27-50 40-34 34 0z" fill="${f}"/><path d="M-30-96Q0-108 30-96l-1 10Q0-94-29-86z" fill="#8f8c84"/>${ges(0,-74,1,art)}<path d="M-5-90h10l4 19q-9 6-18 0z" fill="#bcb9b0"/>${strich('M-27-34q0 20 20 24M27-34q0 20-20 24M-20-48q20 8 40 0','#807d75',3.5)}`;
const palme=(x,y,s=1)=>g(x,y,s,`${dick('M0 0Q10-50 0-108','#b07c4f',11)}${[-80,-35,35,80].map((w,i)=>`<path transform="translate(0 -108) rotate(${w})" d="M0 4Q-17-30 0-66 17-30 0 4z" fill="${i%2?'#6fb560':'#86c46f'}"/>`).join('')}<path transform="translate(0 -108)" d="M0 4Q-17-30 0-60 17-30 0 4z" fill="#6fb560"/><circle cx="-7" cy="-102" r="7" fill="#8a5a36"/><circle cx="7" cy="-100" r="7" fill="#8a5a36"/>`);

Object.assign(ANDENKEN,{
sauna:g(-2,0,.96,eimer),
lavendel:g(0,0,.95,strauss),
seepferd:g(4,0,.95,seepferd()),
georgbrot:`<g transform="translate(-2 -52) rotate(38) scale(.74)">${laib(0)}</g><g transform="translate(0 -26) rotate(-16) scale(.8)">${laib()}</g>`,
giraffe:g(4,0,.56,giraffe(20)),
tereschkowa:g(0,0,.98,rakete),
regenbogen:g(0,0,1.02,wolkebogen),
teppich:g(0,0,1,teppich),
faultier:`${g(0,-78,.68,`${dick('M-62-3Q0-9 62-3','#9a6a46',10)}${blatt(56,-6,38,.42)}${blatt(-58,-6,-30,.42)}${faultier(38)}`)}`,
spitze:g(0,0,.98,stern6),
osterinsel:g(0,0,.83,moai())
});

Object.assign(SZENE,{
sauna:()=>`<rect width="800" height="500" fill="#ffe3cf"/>${sonne(560,92,36)}${wolke(690,70,.8)}${wolke(440,56,.6)}
${huegel(270,'#a9c9b4',22)}${[0,1].map(k=>`<path d="${viele(7,i=>`M${20+i*128+k*64} ${196+(i+k)%3*9}l28 44h-10l24 36h-84l24-36h-10z`)}" fill="${k?'#4f8f78':'#3f7d69'}"/>`).join('')}
<path d="M0 280h800v220H0z" fill="#a8d08a"/><path d="M420 330q60-34 180-32t200-8v210H400q-20-90 20-170z" fill="#8fd0e4"/>${strich('M520 330h60M660 316h70M700 410h60M590 474h56','#fff',5)}
<path d="M54 432V214h360v218z" fill="#c98a5b"/><path d="M20 226 234 96l214 130-16 22L234 128 36 248z" fill="#8a5f45"/><path d="M234 128 66 230h336z" fill="#d99f6c"/>${herz(234,190,1.5)}
<path d="M76 240h316v180H76z" fill="#f3cf9a"/>${strich('M76 276h316M76 312h316M76 348h316','#e3b87c',3)}
<path d="M236 348h156v18H236zM262 366h130v54H262z" fill="#d99f6c"/><path d="M236 348h156v14H236z" fill="#e9b777"/>
<path d="M44 420h380v22H44z" fill="#a8703f"/>
${g(150,422,1.05,saunaofen)}
<g class="raucht" fill="#fff" opacity=".92"><circle cx="126" cy="292" r="13"/><circle cx="148" cy="282" r="18"/><circle cx="172" cy="290" r="14"/><circle cx="150" cy="298" r="14"/></g>${ges(149,286,.72,'zu')}${strich('M112 262q-10-8 0-18M188 262q-10-8 0-18','#fff',6)}
${g(296,350,.95,hase)}<path d="M271 291q0-24 25-24t25 24q-25-9-50 0z" fill="#f0788a"/>${g(356,350,.8,igel)}${g(228,424,.8,eimer)}
<path d="M424 414h150v16H424z" fill="#b98046"/>${strich('M446 432v34M500 432v36M556 432v34','#8a5f45',9)}
${g(478,414,.85,katze())}<path d="M520 414v-16h44v16zM524 398v-13h36v13z" fill="#ffd3da"/>
${g(668,424,1.25,hase,'wippt')}<path d="M618 404q50 20 100 0l10 44H608z" fill="#8fd0e4" stroke="none"/><path d="M622 404q12-14 24 0 12-12 24 0 12-12 24 0 12-14 24 0-48 22-96 0z" fill="#fff"/>${strich('M612 384l-10-18M728 384l10-18M600 408l-18-8M742 408l18-8','#fff',6)}
${g(748,350,.7,vogel('#fff'),'wippt')}${gras(30,470)}${blume(['margerite','#fff'],96,488,36,.8)}`,

lavendel:()=>`<rect width="800" height="500" fill="#dcefff"/>${sonne(120,78,38)}${wolke(320,70,.9)}
<path d="M0 214Q140 120 300 190T620 150 800 200v80H0z" fill="#b9c9e0"/>${huegel(232,'#a8cf8a',18)}
<g transform="translate(566 222)"><rect x="-54" y="-58" width="108" height="62" fill="#ffe9c4"/><path d="M-64-56 0-92l64 36z" fill="#e08a5f"/><rect x="-40" y="-42" width="20" height="24" rx="3" fill="#7fb2d9"/><rect x="20" y="-42" width="20" height="24" rx="3" fill="#7fb2d9"/><path d="M-10 4v-28q10-10 20 0V4z" fill="#a8703f"/></g>
${[470,498,642,668].map((x,i)=>`<path d="M${x} 226q-14-40 0-${78+i%2*14} 14 ${38+i%2*14} 0 ${78+i%2*14}z" fill="#5f9a6a"/>`).join('')}
<path d="M0 230h800v270H0z" fill="#cdb5ef"/>${viele(9,i=>`<path d="M${330+i*18} 228h10L${-330+i*190} 500h-110z" fill="${i%2?'#9a7bd6':'#8a6bcb'}"/>`)}
${(R=>`<g transform="scale(.5)"><path d="${R((x,y)=>`M${x} ${y}v-46`)}" stroke="#6fa765" stroke-width="6" fill="none"/><path d="${R((x,y)=>`M${x} ${y-41}q-15 2-15-9 0-6 4-8-6-7 1-13-4-9 4-10 1-8 6-8t6 8q8 1 4 10 7 6 1 13 4 2 4 8 0 11-15 9z`)}" fill="#9a7bd6"/></g>`)(f=>viele(15,i=>f(828+i*52,602+i%2*22)))}
<g transform="translate(200 448)"><path d="M-112-204h224V0h-224z" fill="#d99f6c"/><path d="M-122-218h244v20h-244z" fill="#b98046"/><path d="M-98-186H98V-12H-98z" fill="#8a5f45"/><path d="M-98-104H98v12H-98z" fill="#d99f6c"/>
${[['#fff',0],['#ffd3da',16],['#cfe6f7',32]].map(([f,y])=>`<rect x="-88" y="${-122-y}" width="76" height="17" rx="7" fill="${f}"/>`).join('')}${g(44,-104,1.02,saeckchen)}
${[['#cfe6f7',0],['#fff',16],['#ffe9a8',32]].map(([f,y])=>`<rect x="12" y="${-30-y}" width="76" height="17" rx="7" fill="${f}"/>`).join('')}${g(-46,-12,.78,tasse('#a98be0'))}
<path d="M-112 0v12M112 0v12" stroke="#b98046" stroke-width="14" stroke-linecap="round"/></g>
${busch(466,474,1.35)}${busch(560,482,1.6)}${busch(660,474,1.5)}${busch(750,484,1.35)}
${g(500,328,1,biene,'wippt')}${g(620,304,1.15,biene,'wippt')}${g(360,478,.95,katze())}`,

seepferd:()=>`<rect width="800" height="500" fill="#8fdcea"/><path d="M80 0h90L60 420H-60zM330 0h70l-30 400H240zM610 0h80l80 400H640z" fill="#fff" opacity=".22"/><path d="M0 0h800v26q-50 16-100 0t-100 0-100 0-100 0-100 0-100 0-100 0-100 0z" fill="#d6f5f8"/>
<path d="M0 360Q160 300 320 350T640 340 800 320v180H0z" fill="#6cc3d4"/><path d="M0 436Q200 396 420 432T800 420v80H0z" fill="#f7dfa8"/>
${algen(36,446,190,'#5fae7a')}${algen(62,456,140,'#7cc48a')}${algen(430,440,150,'#5fae7a')}${algen(456,446,200,'#7cc48a')}${algen(744,440,220,'#5fae7a')}${algen(774,452,160,'#7cc48a')}
<g fill="#f28fa0"><rect x="104" y="392" width="16" height="62" rx="8"/><rect x="84" y="404" width="14" height="34" rx="7"/><rect x="126" y="400" width="14" height="34" rx="7"/><rect x="88" y="426" width="46" height="13" rx="6"/></g>
<g fill="#f7b267"><rect x="654" y="396" width="16" height="60" rx="8"/><rect x="634" y="404" width="14" height="36" rx="7"/><rect x="676" y="408" width="14" height="32" rx="7"/><rect x="638" y="428" width="48" height="13" rx="6"/></g>
${g(230,424,2.55,seepferd('#f7a94b','#ffe0a3',1),'wiegt')}
${[[90,236,.5,'#ffc36b'],[336,250,.5,'#ffd257'],[388,318,.52,'#f79a8a'],[330,390,.48,'#ffc36b'],[408,226,.42,'#ffd257'],[400,410,.42,'#ffc36b']].map(([x,y,s,f])=>g(x,y,s,pferdchen(f),'wippt')).join('')}
${g(686,400,1.7,seepferd('#b79be8','#e6d9fa'))}${spiegel(544,400,1.7,seepferd('#f490a8','#ffd9e2'))}${herz(615,240,1.5)}
${blasen(300,140)}${blasen(500,150)}${blasen(700,130)}
<g transform="translate(560 96)"><g class="wippt"><path d="M26 0 50-18v36z" fill="#f7b733"/><ellipse rx="32" ry="20" fill="#ffd257"/>${ges(-8,-2,.62)}</g></g>
${g(520,470,.7,muschel)}<path d="M706 474l8-18 8 18 19 1-14 12 5 18-18-10-17 10 4-18-14-12z" fill="#f28a5c"/>`,

georgbrot:()=>`<rect width="800" height="500" fill="#d9f0f7"/>${sonne(420,72,34)}${wolke(250,60,.7)}
<path d="M0 260 90 110l70 90L270 80l120 170 90-110 90 100 110-130 120 150v80H0z" fill="#a9bfdc"/><path d="M270 80l42 60-22-4-20 14-16-14-22 6zM90 110l24 32-14-2-10 10-12-10-8 2zM680 110l30 38-18-2-12 12-14-12-14 2z" fill="#fff"/>
${huegel(268,'#a4d08c',22)}<path d="M700 262v-60h40v60z" fill="#f3dcae"/><path d="M692 204 720 160l28 44z" fill="#d8745a"/>
<path d="M0 330h800v170H0z" fill="#efd6a6"/>
${strich('M440 214Q600 170 800 206','#8a5f45',9)}${strich('M452 212V440M790 206V440','#a8703f',11)}${[[500,204],[590,192],[690,194]].map(([x,y],i)=>traube(x,y,1.05,i%2?'#a8cf62':'#9070c8')).join('')}
<path d="M60 452q-34-90 6-168 20-34 60-40h148q40 6 60 40 40 78 6 168z" fill="#d38a5c"/><ellipse cx="200" cy="246" rx="86" ry="19" fill="#e6a878"/><ellipse cx="200" cy="246" rx="66" ry="12" fill="#7a3f2c"/>
<path d="M88 440q-22-70 8-134 14-26 40-28h128q26 2 40 28 30 64 8 134z" fill="#8f4a33"/><path d="M118 440q80-46 164 0z" fill="#ffb84d"/><path class="flackert" d="M150 440q4-30 18-8 10-38 30-8 12-32 26 2 14-20 22 14z" fill="#f2703f"/>
${g(134,392,.88,schoti())}${spiegel(266,392,.88,schoti())}${g(200,360,.82,schoti())}${ges(200,428,.9)}
${g(378,456,1.2,baecker)}
<path d="M470 384h300v18H470z" fill="#c98a5b"/><path d="M480 402h280v34q-140 22-280 0z" fill="#fff"/>${strich('M490 420q130 20 260 0','#e2503f',5)}${strich('M500 436v36M742 436v36','#a8703f',11)}
${g(528,386,.98,schoti())}${g(610,384,1,kaese)}${g(690,386,.95,schoti())}${traube(748,346,.85)}
${g(566,484,.95,igel)}${g(676,486,.85,katze())}${g(32,482,.75,vogel())}`,

giraffe:()=>`<rect width="800" height="500" fill="#ffe7bd"/>${sonne(96,92,40)}${wolke(650,60,.8)}
<g transform="translate(76 0)"><path d="M420 280 560 150q30-16 60 0l150 130z" fill="#a9b3d6"/><path d="M526 182l34-32q30-16 60 0l36 32-24-6-20 16-22-16-20 14-18-14z" fill="#fff"/></g>
${huegel(290,'#e6d28a',14)}${akazie(80,316,1)}${huegel(340,'#d8c270',10)}<path d="M0 392Q200 366 400 388T800 376v124H0z" fill="#c9b45c"/>
${akazie(470,398,1.75)}
${g(330,462,1.62,giraffe(104))}
${g(560,452,1.05,giraffe(22,'zu'))}${g(662,456,.8,giraffe(6))}${g(738,470,.74,giraffe(4))}
${g(104,466,1.3,elefant())}${g(176,186,.75,vogel('#f28a5c'),'wippt')}${gras(230,480,'#8f9a3e')}${gras(470,484,'#8f9a3e')}${gras(610,482,'#8f9a3e')}${gras(30,484,'#8f9a3e')}`,

tereschkowa:()=>`<rect width="800" height="500" fill="#33417c"/><circle cx="650" cy="380" r="220" fill="#4a5a9e" opacity=".5"/><circle cx="180" cy="100" r="150" fill="#4a5a9e" opacity=".45"/>
${viele(18,i=>stern((i*149+40)%800,(i*83+24)%360,5+i%4*2))}
${g(690,146,1.35,mond('auf'))}
<circle cx="190" cy="660" r="276" fill="#6cbfe6"/><path d="M40 432q40-34 90-36 30 14 12 40-30 14-34 50-30 14-60 0zM214 396q60-14 116 22 30 26 60 82H270q-6-40-34-56-32-16-22-48z" fill="#8fcf7a"/>
<g transform="translate(108 412)"><rect x="-34" y="-46" width="68" height="50" fill="#ffe9c4"/><path d="M-44-44 0-80l44 36z" fill="#e2604f"/><rect x="-24" y="-32" width="18" height="18" rx="3" fill="#ffd257"/><rect x="6" y="-28" width="16" height="32" rx="3" fill="#a8703f"/></g>
${g(212,402,.88,radio)}${g(290,420,.72,katze())}${strich('M252 326q8-6 0-14M264 332q14-12 0-28','#fff3b8',4)}${herz(166,322,1)}
<path d="M24 330Q190 220 380 330" stroke="#fff3b8" stroke-width="4" stroke-dasharray="3 14" fill="none" stroke-linecap="round"/>${`<g transform="translate(66 300) rotate(62) scale(.55)">${rakete}</g>`}
<path d="M560 330 628 402l34-14-32-88z" fill="#c3ccd8"/><path d="M612 388l30 38 34-14-10-42z" fill="#8f9bb0"/>${strich('M420 160 380 96M560 150 600 84','#dfe6ef',5)}<circle cx="380" cy="94" r="7" fill="#e2503f"/><circle cx="600" cy="82" r="7" fill="#e2503f"/>
<circle cx="492" cy="246" r="112" fill="#dfe6ef"/><path d="M390 290q100 44 204 0-22 68-102 68t-102-68z" fill="#b5c1d0"/><circle cx="492" cy="240" r="80" fill="#f3b13d"/><circle cx="492" cy="240" r="70" fill="#8fd0ef"/>
<g transform="translate(492 306) scale(1.12)">${kosmonautin}</g><path d="M424 256a70 70 0 0 0 136 0l12 10a84 84 0 0 1-160 0z" fill="#f3b13d"/>${[[404,196],[580,196],[420,322],[564,322]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="#8f9bb0"/>`).join('')}
${g(352,328,.85,garnrolle,'wippt')}${strich('M372 288q22-20 30-4t26 0','#f0788a',3)}
<g transform="translate(344 226)"><g class="wippt"><path d="M-34-40q0-34 34-34t34 34q-9-9-17 0-8-9-17 0-9-9-17 0-8-9-17 0z" fill="#f0788a"/>${strich('M-32-40-6 2M32-40 6 2','#fff',2.5)}${g(0,28,.42,hase)}</g></g>
${g(650,300,.9,moewe,'wippt')}${g(726,470,.95,rakete)}`,

regenbogen:()=>`<rect width="800" height="500" fill="#cfe9f7"/>${wolke(90,80,1.1)}${wolke(706,86,1.2)}
${siebenfarben(400,320,304,13)}
${ring(400,176,78,4.500)}${g(396,192,.92,flieger,'wippt')}${wolke(300,238,.55)}${wolke(516,246,.6)}
${huegel(300,'#b8dc98',16)}${huegel(352,'#9fce82',12)}<path d="M0 430Q200 404 420 426T800 412v88H0z" fill="#86bd6c"/>
${sonne(74,306,34)}
<path d="M110 324 192 356" stroke="#fff3b8" stroke-width="13" stroke-linecap="round"/><path d="M110 324 192 356" stroke="#ffd257" stroke-width="6" stroke-linecap="round"/>
${farben.map((f,i)=>`<path d="M196 ${392+i*2}L${104-i*2} ${402+i*9}" stroke="${f}" stroke-width="8" stroke-linecap="round"/>`).join('')}
${g(224,438,1.42,tropfen())}${g(312,400,.6,tropfen('#a9ddf4'),'wippt')}${g(348,340,.44,tropfen('#a9ddf4'),'wippt')}${g(150,484,.36,tropfen('#a9ddf4'))}
<g transform="translate(520 470)">${strich('M34-52V-126','#8a5f45',5)}<path d="M-34-122q6-52 68-52t68 52q-11-10-22 0-12-10-23 0-11-10-23 0-11-10-23 0-11-10-22 0-12-10-23 0z" fill="#f0788a"/>${g(0,0,1.15,katze('#f2a65a','#fff1dd','auf'))}</g>
${g(690,466,1.3,schaf)}${g(424,474,.95,hase)}${blume(['margerite','#fff'],760,490,44,.9)}${gras(50,480)}${gras(278,484)}`,

teppich:()=>`<rect width="800" height="500" fill="#fbe3c0"/><path d="M0 0h800v34H0z" fill="#5fa8b8"/>${viele(16,i=>`<path d="M${i*50+25} 6l14 11-14 11-14-11z" fill="${i%2?'#ffe2a0':'#fff'}"/>`)}
<path d="M492 238V150q0-62 88-88 88 26 88 88v88z" fill="#5fa8b8"/><path d="M508 238v-84q0-50 72-74 72 24 72 74v84z" fill="#d4effa"/><path d="M508 204q36-22 72-6t72-4v44H508z" fill="#a4d08c"/>${[[536,236],[626,236]].map(([x,y])=>`<path d="M${x} ${y}q-14-40 0-72 14 32 0 72z" fill="#5f9a6a"/>`).join('')}${g(582,238,.62,vogel('#f7a08a'),'wippt')}<path d="M482 236h196v14H482z" fill="#e9b777"/>
<path d="M0 418h800v82H0z" fill="#d9a878"/>${strich('M0 418h800','#b98046',6)}
<path d="M70 96h22v340H70zM398 96h22v340h-22z" fill="#a8703f"/>
<rect x="94" y="122" width="302" height="272" fill="#fff6e4"/>${strich(viele(25,i=>`M${100+i*12} 124V260`),'#dcc79c',2)}
<path d="M94 246h302v148H94z" fill="#c94a44"/><path d="M116 268h258v126H116z" fill="#2f5f8a"/><path d="M132 284h226v110H132z" fill="#d9604f"/><path d="M245 266 350 338q-40 40-105 56-65-16-105-56z" fill="#ffe2a0"/><path d="M132 284h42l-42 34zM358 284h-42l42 34z" fill="#7fb2c9"/>${viele(13,i=>`<circle cx="${107+i*23}" cy="257" r="5" fill="#ffd98a"/>`)}${viele(5,i=>`<circle cx="105" cy="${284+i*24}" r="5" fill="#ffd98a"/><circle cx="385" cy="${284+i*24}" r="5" fill="#ffd98a"/>`)}
${ges(286,322,1.5)}<path d="M94 238h302v10H94z" fill="#f0788a"/>
<path d="M54 88h382v24H54zM54 394h382v24H54z" fill="#b98046"/>${[[120,'#c94a44'],[160,'#2f5f8a'],[200,'#f2b84b'],[330,'#7fb95f'],[370,'#f0788a']].map(([x,f])=>`<circle cx="${x}" cy="106" r="13" fill="${f}"/>${strich(`M${x} 119Q${x+10} 170 ${x-4} 240`,f,3)}`).join('')}
${g(156,452,2.05,knuepferin)}${dick('M200 358Q226 316 236 262','#3f8f8a',19)}<circle cx="237" cy="256" r="12" fill="#f3cda8"/>
${strich('M462 268h320','#a8703f',7)}${[[486,'#d9443f'],[530,'#f2b84b'],[574,'#3f6fb0'],[618,'#e87f5a'],[662,'#7fb95f'],[706,'#5f8fd6'],[750,'#f0c75c']].map(([x,f])=>strang(x,268,f)).join('')}
${g(506,440,1.02,kessel('#d9443f'))}${g(614,440,1.02,kessel('#3f6fb0'))}${g(722,440,1.02,kessel('#f2b84b','zu'))}
${g(560,482,.62,granatapfel)}${g(668,484,.62,granatapfel)}${g(360,486,1.05,katze())}`,

faultier:()=>`<rect width="800" height="500" fill="#d3f0d8"/>${sonne(436,42,26)}<g fill="#a9dbb0"><circle cx="60" cy="150" r="120"/><circle cx="240" cy="60" r="110"/><circle cx="760" cy="240" r="110"/><circle cx="560" cy="200" r="80"/></g>
<path d="M0 300Q200 262 420 300T800 280v120H0z" fill="#8fcd8a"/>
<path d="M40 0h64q-14 200 22 420H6Q50 200 40 0z" fill="#a8784f"/>${strich('M66 60q-4 90 4 180M88 150q0 80 10 160','#8a5f45',5)}
${dick('M84 112Q300 78 520 96T800 60','#9a6a46',22)}${dick('M610 82Q640 40 690 24','#9a6a46',12)}
${blatt(180,92,-20,1.1)}${blatt(214,88,24,1,'#86c46f')}${blatt(560,82,-24,1)}${blatt(600,82,16,1.1,'#86c46f')}${blatt(740,60,160,1.2)}${blatt(700,72,200,1,'#86c46f')}${blatt(150,118,170,1)}${blatt(556,108,186,.95,'#86c46f')}${blatt(520,104,150,.9)}${blatt(690,26,40,.9)}
${g(380,94,1.95,faultier(28),'wiegt')}
<path d="M0 392q50-12 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0v108H0z" fill="#7fcbe0"/>${strich('M60 424h50M250 446h60M430 470h50M730 416h40M380 412h40','#fff',5)}
<g class="wippt">${dick('M560 424Q520 400 500 416','#c6a87d',20)}${dick('M664 424Q716 396 736 418','#c6a87d',20)}${strich('M496 420l-12 2M498 428l-10 8M740 422l12 2M738 430l10 8','#5b3a2e',5)}<ellipse cx="612" cy="430" rx="62" ry="26" fill="#b99a70"/><circle cx="612" cy="382" r="48" fill="#b99a70"/><ellipse cx="612" cy="388" rx="38" ry="33" fill="#f3e0bd"/><path d="M574 384q10-15 28-7 0 15-23 18zM650 384q-10-15-28-7 0 15 23 18z" fill="#8a6a48" stroke="none"/>${ges(612,383,1.4,'auf','#2c1f1b')}<ellipse cx="612" cy="387" rx="8" ry="5.5" fill="#4a342b"/>${strich('M588 344l4 9M608 338l3 10M630 342l-2 9','#8fae62',5)}</g>
<path d="M470 436q25-14 50 0t50 0 50 0 50 0 50 0 50 0v64H470z" fill="#7fcbe0" stroke="none"/>${strich("M520 436q25-14 50 0t50 0 50 0 40-2","#fff",5)}${strich('M546 464h50M650 478h60','#fff',5)}
<ellipse cx="276" cy="470" rx="74" ry="17" fill="#6fb560"/>${g(276,468,1.05,frosch)}${g(150,474,.8,otter())}${g(690,250,.7,kolibri(),'wippt')}
${blatt(20,500,-16,1.6)}${blatt(56,504,14,1.4,'#86c46f')}${blatt(780,500,14,1.8)}${blatt(748,506,-14,1.4,'#86c46f')}${blume(['tulpe','#f0788a'],30,392,40,1)}`,

spitze:()=>`<rect width="800" height="500" fill="#f7d9c4"/><path stroke="none" fill="#f3cdb4" d="${viele(10,i=>`M${i*84} 0h30v400h-30z`)}"/>
<path d="M426 26h360v250H426z" fill="#c98a5b"/><path d="M446 46h320v210H446z" fill="#5f8fc9"/><circle cx="724" cy="146" r="20" fill="#fff3b8"/><path d="M446 226q80-40 160-14t160-10v54H446z" fill="#eaf4fb"/>${tanne(490,238,.6,'#4f8f9a')}${tanne(730,230,.7,'#4f8f9a')}
<path d="M446 46h320v62${viele(8,()=>'q-20 26-40 0')}z" fill="#fffdf8"/>${wellenband(456,82,8,37.5,34,'#8fb9de',6)}${viele(8,i=>`<circle cx="${475+i*37.5}" cy="${i%2?74:90}" r="4" fill="#8fb9de" stroke="none"/>`)}
${g(606,212,.82,stern6)}${[[506,150],[690,180],[536,196]].map(([x,y])=>`<path d="M${x} ${y-13}v26M${x-11} ${y-6}l22 12M${x-11} ${y+6}l22-12" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`).join('')}${strich(viele(12,i=>`M${462+(i*67)%290} ${130+(i*41)%110}h.1`),'#fff',6)}
<path d="M414 256h384v22H414z" fill="#e9b777"/>
<g transform="translate(120 190)"><rect x="-84" y="-134" width="168" height="196" rx="8" fill="#a8703f"/><rect x="-70" y="-120" width="140" height="168" fill="#7a4a5c"/>${g(0,18,1.18,stern6)}</g>
<path d="M0 396h800v104H0z" fill="#d9a878"/>${strich('M0 396h800','#b98046',6)}<ellipse cx="400" cy="462" rx="320" ry="30" fill="#e88b7a"/><ellipse cx="400" cy="462" rx="286" ry="21" fill="#f7c0b0"/>
${dick('M272 318 336 462M508 318 444 462M336 318 272 462M444 318 508 462','#c98a5b',12)}
<rect x="236" y="244" width="308" height="104" rx="50" fill="#6fa8c4"/><ellipse cx="256" cy="296" rx="21" ry="49" fill="#8fc3da"/><ellipse cx="524" cy="296" rx="21" ry="49" fill="#8fc3da"/>
<path d="M292 242h196v82q-98 24-196 0z" fill="#fff3dc"/>${wellenband(302,280,5,35.5,34,'#fff',12)}${wellenband(302,280,5,35.5,34,'#d99aa8',3)}
${[[300,250],[336,262],[372,252],[408,262],[444,252],[480,262]].map(([x,y])=>`${strich(`M${x} ${y}v14`,'#8f9bb0',3)}<circle cx="${x}" cy="${y}" r="5" fill="#e2503f"/>`).join('')}
${strich(viele(7,i=>`M${316+i*25} 306L${300+i*30} ${372+i%2*14}`),'#fff',2.5)}${viele(7,i=>g(300+i*30,430+i%2*14,1.12,kloeppel(),i%2?'wippt':'wiegt'))}
${g(650,484,1.45,katze())}<circle cx="560" cy="466" r="21" fill="#fff"/>${strich('M544 456q18 4 32 18M546 474q14-18 26-20M580 474q24 14 44 4','#d5dfe8',3)}
${g(110,484,1.35,samowar)}`,

osterinsel:()=>`<rect width="800" height="500" fill="#d3effa"/>${sonne(410,76,36)}${wolke(150,70,.9)}${wolke(640,60,.9)}
<path d="M0 176h800v120H0z" fill="#6fc0dc"/>${strich('M40 210h60M210 196h50M470 214h50M330 236h40','#fff',5)}
<path d="M540 250Q640 110 700 128T800 176v120H540z" fill="#9cc47e"/><path d="M664 136q30 16 62-2-26-14-62 2z" fill="#7f9f62"/>
<path d="M0 262Q200 236 420 262T800 246v254H0z" fill="#a9d484"/><path d="M0 420Q240 388 480 420T800 404v96H0z" fill="#8fc26c"/>
${[[126,1.4,1],[222,1.58,0],[326,1.7,1],[420,1.3,0]].map(([x,s,h],i)=>g(x,392,s,moai(h,['#b3b0a6','#a7a49b','#b8b2a4','#a7a49b'][i],i===1?'zu':'auf'))).join('')}
<path d="M60 388h410v34H60z" fill="#8f8c84"/>${viele(9,i=>`<rect x="${64+i*45}" y="${392}" width="41" height="26" rx="8" fill="${i%2?'#a7a49b':'#bcb9b0'}"/>`)}
<g transform="translate(618 416) rotate(-9)">${g(0,0,1.62,moai(0,'#b8b2a4'))}${strich('M-55-146q55 16 110 0','#c98a4a',9)}</g>
${strich('M541 280Q516 330 508 404M650 263Q716 300 746 404','#c98a4a',7)}
${g(496,446,.95,hase)}${g(754,446,.95,katze('#f2a65a','#fff1dd','auf'))}
${strich('M560 440q14 8 28 0M652 436q14 8 28 0','#6fa050',5)}
${g(232,484,.9,schaf)}${g(112,480,.95,igel)}${blume(['tulpe','#ef6f7f'],40,488,44,.9)}${gras(300,488)}${gras(580,482)}${palme(36,404,1.25)}`
});
}
