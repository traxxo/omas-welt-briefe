/* Der Ort, an dem die App spielt: die Stube. Wichtiges liegt zwischen x=170 und x=630. */
const himmel=h=>h<6||h>=21?['#2c3a70','#53679f','nacht']:h<10?['#ffd9c2','#cfeaf2','frueh']:h<18?['#a9ddee','#def3f5','tag']:['#f7b79b','#ffe1b0','abend'];
const funkeln=(x,y)=>`<g class="funkelt" fill="#fff3a8" stroke="#f3b13d" stroke-width="1.5">${[[-40,-60,1],[42,-52,.8],[-46,-14,.7],[46,-8,1],[0,-88,.9]].map(([a,b,s])=>`<path transform="translate(${x+a} ${y+b}) scale(${s})" d="M0-11 3-3 11 0 3 3 0 11-3 3-11 0-3-3Z"/>`).join('')}</g>`;
function stube(gelesen,{brief,neu,stunde=12}={}){
 const [o,u,z]=himmel(stunde);
 /* bis 14 Geschenke zwei Regale mit großen Figuren, danach drei Regale für 30 */
 const viel=gelesen>14,anzahl=viel?Math.max(30,BRIEFE.length):14,reihe=viel?Math.ceil(anzahl/3):7,bretter=viel?[424,508,592]:[476,572];
 const platz=i=>[viel?196+(i%reihe)*408/(reihe-1):212+(i%7)*62.5,bretter[Math.floor(i/reihe)]];
 return `<defs><linearGradient id="hi" x2="0" y2="1"><stop stop-color="${o}"/><stop offset="1" stop-color="${u}"/></linearGradient><clipPath id="fe"><rect x="250" y="76" width="300" height="232" rx="14"/></clipPath></defs>
<rect width="800" height="640" fill="#fbe3c4"/>${viele(14,i=>viele(9,j=>bluete(20+i*62+(j%2)*31,24+j*76,.8,'#f9d0b0')))}
<path d="M160 2Q280 36 400 16T640 2" stroke="#c98a5b" stroke-width="4" fill="none"/>${[['#f0788a',200,16],['#f7c948',262,25],['#7cc4d4',324,26],['#a9cf88',476,16],['#f79db1',538,12],['#a98be0',600,11]].map(([f,x,y])=>`<path d="M${x-15} ${y-6}h30L${x} ${y+22}z" fill="${f}"/>`).join('')}
<rect x="232" y="62" width="336" height="262" rx="24" fill="#fffaf0"/><g clip-path="url(#fe)"><rect x="250" y="76" width="300" height="232" fill="url(#hi)"/>${z=='nacht'?viele(14,i=>`<circle cx="${262+(i*83)%280}" cy="${90+(i*47)%110}" r="2.4" fill="#fff3c4"/>`)+g(490,162,.8,mond('zu')):sonne(490,z=='tag'?120:160,24)}<g class="zieht">${wolke(330,128,.6)+ges(328,122,.62,z=='nacht'?'zu':'auf')}</g>${g(-20,-62,1,huegel(330,z=='nacht'?'#5f8d79':'#a9d48c',26))}<g transform="translate(330 248)"><rect x="-20" y="-28" width="40" height="28" fill="#fff6e4"/><path d="M-27-27 0-50 27-27z" fill="#d8754f"/><rect x="-6" y="-16" width="12" height="16" rx="5" fill="#8a5f45"/></g>${g(-20,-22,1,huegel(330,z=='nacht'?'#4a7a66':'#8cc574',14))}</g>
<path d="M400 76V308M250 176H550" stroke="#fffaf0" stroke-width="10"/>
<path d="M228 58q48 70 0 190-10 6-26 4 14-110-6-194zM572 58q-48 70 0 190 10 6 26 4-14-110 6-194z" fill="#f28b8b"/><path d="M194 58h412v18q-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-17 18-34 0-2 2-4 0z" fill="#f28b8b"/><rect x="180" y="48" width="440" height="14" rx="7" fill="#c98a5b"/>
<rect x="206" y="318" width="388" height="22" rx="9" fill="#c98a5b"/>
${g(272,322,.95,katze())}<g transform="translate(352 320)"><path d="M-19-28h38l-5 28h-28z" fill="#e88b7a"/>${ges(0,-13,.55)}</g>${blume(['margerite','#fff'],352,296,30,.8,'wiegt')}
${brief?`<g class="einflug">${g(500,316,1.12,schwalbe(1),'wippt')}</g>`:g(486,316,.95,schwalbe(0))}
${bretter.map(y=>`<rect x="172" y="${y}" width="456" height="15" rx="7" fill="#c98a5b"/><path d="M206 ${y+15}q0 14 14 14M594 ${y+15}q0 14-14 14" stroke="#a8703f" stroke-width="6" fill="none"/>`).join('')}
${BRIEFE.slice(0,anzahl).map((b,i)=>{const[x,y]=platz(i);return i<gelesen?(neu===i?funkeln(x,y):'')+g(x,y,viel?.56:.78,ANDENKEN[b.id],neu===i?'plopp':''):`<ellipse cx="${x}" cy="${y-1}" rx="15" ry="3" fill="#a8703f" opacity=".35"/>`}).join('')}`}
