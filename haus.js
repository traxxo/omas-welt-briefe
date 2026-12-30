/* Omas Haus: öffnet sich, wenn der Schrank voll ist. Je Zimmer zehn Geschenke, alle zehn Tage wächst ein Zimmer dazu. */
const HAUS_AB=30,JE_ZIMMER=10;
const moebelfuss=(x,y,b,h,f)=>`<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="10" fill="${f}"/>`;
const buecher=(x,y,n)=>viele(n,i=>`<rect x="${x+i*13}" y="${y-34-(i*7)%13}" width="12" height="${34+(i*7)%13}" rx="2" fill="${BUNT[(i*5+n)%6]}"/>`);
const bilderrahmen=(x,y,inner)=>`<g transform="translate(${x} ${y})"><rect x="-30" y="-26" width="60" height="52" rx="6" fill="#fffaf0"/>${inner}</g>`;
/* [Name, Wand, Muster, Boden, Einrichtung]. Einrichtung steht unten auf y=286, Breite 400 */
const ZIMMER=[
{ru:'Кухня',de:'Küche',wand:'#fff0c9',punkt:'#ffdf94',boden:'#d99a66',deko:()=>`${moebelfuss(16,226,150,60,'#8fc3d6')}<path d="M91 232v48" stroke="#5b3a2e" stroke-width="3"/><rect x="8" y="216" width="166" height="14" rx="6" fill="#fffaf0"/>${g(60,216,.62,kanne())}${g(126,216,.62,kuchen)}${g(226,286,.85,katze())}${moebelfuss(290,210,92,76,'#fffaf0')}<rect x="304" y="236" width="64" height="38" rx="6" fill="#ffb45e"/>${ges(336,254,.6)}${g(336,210,.6,tasse())}`},
{ru:'Гостиная',de:'Wohnzimmer',wand:'#ffdcd6',punkt:'#ffc4bd',boden:'#c98a5b',deko:()=>`${moebelfuss(70,206,220,60,'#e88b7a')}${moebelfuss(54,226,40,54,'#d97465')}${moebelfuss(266,226,40,54,'#d97465')}${moebelfuss(84,240,192,30,'#f2a090')}${g(140,250,.72,katze())}${g(218,250,.72,hase)}<path d="M350 286V196" stroke="#8a5f45" stroke-width="6"/><path d="M326 200l10-36h28l10 36z" fill="#ffd257"/>`},
{ru:'Спальня',de:'Schlafzimmer',wand:'#cfd6f5',punkt:'#fff3c4',boden:'#b98d74',deko:()=>`${moebelfuss(40,190,22,96,'#a8703f')}${moebelfuss(318,220,20,66,'#a8703f')}${moebelfuss(52,240,276,34,'#fffaf0')}${g(112,250,.72,hase)}<path d="M130 244q90-24 196 0v30H130z" fill="#a98be0"/>${herz(200,264,.9,'#fff')}${herz(262,264,.9,'#fff')}${g(366,240,.6,mond('zu'),'wippt')}`},
{ru:'Библиотека',de:'Bibliothek',wand:'#d3e8c8',punkt:'#b9d9a9',boden:'#a8703f',deko:()=>`${moebelfuss(16,176,152,110,'#c98a5b')}<path d="M24 230H160M24 280H160" stroke="#8a5f45" stroke-width="5"/>${buecher(26,228,10)}${buecher(26,278,10)}${g(246,286,.9,igel)}${g(340,286,.95,`<path d="M-34 0q-4-30 34-24 38-6 34 24-22-6-34 4-12-10-34-4z" fill="#fffaf0"/><path d="M0-24V4" stroke="#5b3a2e" stroke-width="3"/>`)}`},
{ru:'Веранда',de:'Veranda',wand:'#cdeef3',punkt:'#ffffff',boden:'#e5c08c',deko:()=>`${[[50,'tulpe','#f0788a'],[112,'margerite','#fff'],[300,'tulpe','#ffd257'],[356,'margerite','#ffd9e4']].map(([x,a,f],i)=>`<path d="M${x-22} 252h44l-6 34h-32z" fill="${['#e88b7a','#6db3bf'][i%2]}"/>${blume([a,f],x,254,42,.85,'wiegt')}`).join('')}${g(206,286,.8,hase)}`},
{ru:'Чайная',de:'Teezimmer',wand:'#f9d9c0',punkt:'#f2c19c',boden:'#b97a48',deko:()=>`<ellipse cx="200" cy="232" rx="120" ry="16" fill="#fffaf0"/><path d="M200 246v36M168 286h64" stroke="#8a5f45" stroke-width="10" stroke-linecap="round"/>${g(200,230,.72,samowar)}${g(128,230,.55,tasse())}${g(272,230,.55,tasse('#6db3bf'))}${g(44,286,.75,igel)}${g(354,286,.72,katze('#b9a08c'))}`},
{ru:'Музыкальная',de:'Musikzimmer',wand:'#e4d6f7',punkt:'#cdb8ee',boden:'#9c6b4a',deko:()=>`${moebelfuss(40,186,170,100,'#7a4630')}<rect x="32" y="232" width="186" height="20" rx="4" fill="#fffaf0"/>${viele(10,i=>`<rect x="${46+i*17}" y="232" width="8" height="12" fill="#43302a"/>`)}${ges(125,210,.9)}${g(84,186,.7,vogel(),'wippt')}${g(292,286,.85,katze())}<g class="wippt"><path d="M250 176v-28l26-6v28" stroke="#5b3a2e" stroke-width="5" fill="none"/><circle cx="244" cy="177" r="8" fill="#5b3a2e"/><circle cx="270" cy="171" r="8" fill="#5b3a2e"/></g>`},
{ru:'Рукодельная',de:'Nähzimmer',wand:'#ffd9e6',punkt:'#ffbfd4',boden:'#d3a679',deko:()=>`${[[60,'#f0788a'],[122,'#6fc7d6'],[92,'#ffd257']].map(([x,f],i)=>`<g transform="translate(${x} ${i===2?222:262})"><circle r="26" fill="${f}"/><path d="M-20-12Q4-4 18-18M-25 4Q2 12 25-4M-16 18Q6 20 22 10" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>${ges(0,0,.6)}</g>`).join('')}${g(222,286,.9,schaf)}${g(330,286,.95,sack('#fff0d8',herz(0,-6,.6)))}`},
{ru:'У камина',de:'Kaminzimmer',wand:'#e9c7ae',punkt:'#deb394',boden:'#8a5f45',deko:()=>`<rect x="110" y="170" width="180" height="116" fill="#c4604c"/><rect x="98" y="158" width="204" height="18" rx="6" fill="#fff1dd"/><path d="M146 286v-54q54-46 108 0v54z" fill="#43302a"/><g class="wippt"><path d="M200 282q-38-4-28-36 8 8 14 6-2-26 16-34 0 20 14 26 6-4 6-12 22 44-22 50z" fill="#ff9a3c"/><path d="M200 282q-18-4-12-20 12-4 12-14 22 26 0 34z" fill="#ffd257"/></g>${g(52,286,.75,katze())}${g(348,286,.8,igel)}`},
{ru:'Морская',de:'Meereszimmer',wand:'#b9e2ea',punkt:'#e9fbff',boden:'#e8d3a4',deko:()=>`${moebelfuss(30,180,190,106,'#7cc4d4')}<path d="M36 268h178v12H36z" fill="#f0dab2"/>${[[86,222,'#ff9a5c'],[156,244,'#ffd257']].map(([x,y,f])=>`<g transform="translate(${x} ${y})" ><g class="wippt"><path d="M16 0 36-13V13z" fill="${f}"/><ellipse rx="24" ry="16" fill="${f}"/>${ges(-6,-2,.55)}</g></g>`).join('')}${g(300,286,.85,robbe())}${g(372,286,.6,muschel)}`},
{ru:'Детская',de:'Kinderzimmer',wand:'#fff3b8',punkt:'#ffb3a8',boden:'#d9a878',deko:()=>`${[[40,'#f0788a'],[84,'#6fc7d6'],[62,'#9ed07a']].map(([x,f],i)=>`<rect x="${x-20}" y="${i===2?206:246}" width="40" height="40" rx="6" fill="${f}"/>`).join('')}${ges(62,226,.6)}${g(150,286,.9,matrjoschka())}${g(216,286,.7,matrjoschka('#5fa8c4','#f7c948'))}${g(322,286,.82,elefant())}`},
{ru:'Под звёздами',de:'Sternenzimmer',wand:'#46558f',punkt:'#fff3a8',boden:'#6b4a5e',deko:()=>`${g(66,250,.95,mond('auf'),'wippt')}<path d="M196 286 214 226 232 286M214 226V286" stroke="#c98a5b" stroke-width="7" stroke-linecap="round"/><path d="M172 236l78-50 14 22-78 50z" fill="#ffd257"/>${g(292,286,.85,katze())}${g(362,286,.75,hase)}`}];
const zimmerVon=i=>Math.floor(i/JE_ZIMMER),zimmerName=(i,l)=>ZIMMER[i%ZIMMER.length][l];
/* Ein Zimmer von innen: oben zwei Borde mit den Geschenken, unten die Einrichtung */
const zimmerbild=(z,anzahl,neu=-1)=>{const r=ZIMMER[z%ZIMMER.length],da=BRIEFE.slice(z*JE_ZIMMER,Math.min((z+1)*JE_ZIMMER,anzahl));
 return`<rect width="400" height="310" fill="${r.wand}"/>${viele(35,i=>`<circle cx="${30+i%7*56+(Math.floor(i/7)%2)*28}" cy="${22+Math.floor(i/7)*52}" r="3.4" fill="${r.punkt}" stroke="none"/>`)}<rect y="262" width="400" height="48" fill="${r.boden}"/>
${[72,146].map(y=>`<rect x="14" y="${y}" width="372" height="9" rx="4" fill="#c98a5b"/>`).join('')}${r.deko()}
${da.map((b,i)=>g(52+i%5*74,i<5?72:146,.62,ANDENKEN[b.id],z*JE_ZIMMER+i===neu?'plopp':'atmet')).join('')}`};
/* Baustelle: das nächste Zimmer entsteht */
const baustelle=()=>`<rect width="400" height="310" fill="#dff1f6"/>${wolke(90,70,.8)}${wolke(320,110,.6)}<path d="M40 310V60M360 310V60M200 310V60M24 120H376M24 210H376" stroke="#c98a5b" stroke-width="11" stroke-linecap="round"/><path d="M44 206 196 124M356 206 204 124" stroke="#d9a878" stroke-width="7"/>${g(120,204,.8,igel)}<path transform="translate(98 164) scale(.6)" d="M-26 0q0-26 26-26T26 0h8v6h-68V0z" fill="#ffd257"/>${g(290,204,.8,katze())}<path transform="translate(290 130) scale(.95)" d="M-26 0q0-26 26-26T26 0h8v6h-68V0z" fill="#ffd257"/>${viele(6,i=>`<rect x="${120+i%3*56+(i>2?26:0)}" y="${i>2?250:280}" width="54" height="28" rx="4" fill="#e2765f"/>`)}`;
const hausdach=()=>`<svg class="hausdach" viewBox="0 0 400 170" aria-hidden="true">${kontur(`<rect x="292" y="30" width="40" height="80" fill="#c4604c"/><rect x="286" y="22" width="52" height="14" rx="4" fill="#fff1dd"/><g class="raucht" fill="#fff"><circle cx="314" cy="4" r="12"/><circle cx="328" cy="-14" r="15"/></g><path d="M200 14 396 160q4 8-6 8H10q-10 0-6-8z" fill="#e2765f"/>${viele(3,r=>viele(4+r*3,i=>{const n=4+r*3;return`<path d="M${200+(i-(n-1)/2)*34-13} ${92+r*28}q13 16 26 0" stroke="#b9503f" stroke-width="4" fill="none" stroke-linecap="round"/>`}))}<circle cx="200" cy="76" r="25" fill="#fff6dc"/>${herz(200,82,1.1)}${tipp(g(96,92,.62,schwalbe(0),'wippt'))}`)}</svg>`;
/* Wie viele Zimmer schon stehen: das nächste ist immer offen und wartet auf Geschenke */
const zimmerzahl=n=>Math.min(zimmerVon(n)+1,Math.ceil(BRIEFE.length/JE_ZIMMER));
/* Das ganze Haus von außen, für die Schlüsselübergabe */
const hausaussen=()=>`<defs><linearGradient id="hh" x2="0" y2="1"><stop stop-color="#a9ddee"/><stop offset="1" stop-color="#fff0d6"/></linearGradient></defs><rect width="800" height="640" fill="url(#hh)"/>${tipp(sonne(660,110,42),'stern')}<g class="zieht">${wolke(180,110)}${wolke(470,70,.7)}</g>${huegel(470,'#b9dc98',24)}${huegel(530,'#9ccb7c',12)}
<g class="hausauf"><rect x="500" y="150" width="44" height="100" fill="#c4604c"/><rect x="250" y="270" width="300" height="270" fill="#fff0c9"/><path d="M400 130 584 286H216z" fill="#e2765f"/><circle cx="400" cy="226" r="27" fill="#fff6dc"/>${herz(400,232,1.2)}
${[[284,304],[446,304]].map(([x,y])=>`<rect x="${x}" y="${y}" width="70" height="66" rx="8" fill="#ffe07a"/><path d="M${x+35} ${y}v66M${x} ${y+33}h70" stroke="#fffaf0" stroke-width="6"/><path d="M${x-6} ${y+68}h82v12h-82z" fill="#c98a5b"/>`).join('')}
<path d="M356 540V446q0-40 44-40t44 40v94z" fill="#b83a3f"/>${ges(400,464,1.3)}<circle cx="430" cy="500" r="6" fill="#ffd257"/><path d="M340 540h120v14H340z" fill="#d9a878"/></g>
${viele(5,i=>blume([i%2?'tulpe':'margerite',['#fff','#f0788a','#ffe9a8','#ffd257','#fff'][i]],[226,196,560,590,622][i],562+i%2*10,44,.95,'wiegt'))}${tipp(g(272,596,1.25,katze()))}${tipp(g(520,600,1.15,hase))}
<g class="schluessel"><g transform="translate(400 590) scale(1.25)"><path d="M18-8H92v12H80V18H68V4H56V14H44V4H18z" fill="#ffd257"/><circle r="30" fill="#ffd257"/>${ges(0,-3,.9)}</g></g><g class="funken">${funkeln(430,612,2)}</g>`;

/* Der Gruß des Tages */
const GRUSS=[
['Как хорошо, что ты у нас есть!','Wie schön, dass es dich gibt!'],
['Пусть этот день будет к тебе добрым.','Möge dieser Tag gut zu dir sein.'],
['Твоя улыбка теплее солнышка.','Dein Lächeln ist wärmer als die Sonne.'],
['Кто-то сейчас думает о тебе с любовью.','Jemand denkt gerade voller Liebe an dich.'],
['Обнимаю тебя крепко-крепко!','Ich umarme dich ganz, ganz fest!'],
['С тобой в мире уютнее.','Mit dir ist die Welt gemütlicher.'],
['Сегодня Ласточка летела к тебе быстрее ветра.','Heute flog die Schwalbe schneller als der Wind zu dir.'],
['Твои руки умеют делать мир лучше.','Deine Hände machen die Welt schöner.'],
['Налей себе чаю, а мы посидим рядом.','Gieß dir einen Tee ein, wir setzen uns zu dir.'],
['Ты самое большое сокровище нашей семьи.','Du bist der größte Schatz unserer Familie.'],
['Спасибо тебе за всё-всё.','Danke dir für alles, wirklich alles.'],
['Котик уже ждал тебя у окошка.','Die Katze hat am Fenster schon auf dich gewartet.'],
['Для тебя сегодня припасено немного радости.','Für dich liegt heute ein bisschen Freude bereit.'],
['У тебя золотое сердце.','Du hast ein Herz aus Gold.'],
['Без тебя и пироги не такие вкусные!','Ohne dich schmeckt kein Kuchen so gut!'],
['Береги себя, ты нам очень нужна.','Pass auf dich auf, wir brauchen dich sehr.'],
['Ты красивая сегодня. И вчера была. И завтра будешь!','Du bist schön heute. Gestern auch. Und morgen wieder!'],
['Все цветы сегодня кивают тебе.','Alle Blumen nicken dir heute zu.'],
['От твоего голоса сразу становится спокойно.','Deine Stimme macht sofort ruhig und froh.'],
['Посылаю тебе тысячу поцелуев!','Ich schicke dir tausend Küsse!'],
['Мы тобой очень гордимся.','Wir sind sehr stolz auf dich.'],
['Там, где ты, всегда дом.','Wo du bist, ist immer Zuhause.'],
['Сегодня можно никуда не спешить.','Heute darfst du dir alle Zeit der Welt lassen.'],
['Солнышко встало специально для тебя.','Die Sonne ist extra für dich aufgegangen.'],
['Пусть сегодня тебя что-нибудь рассмешит!','Möge dich heute etwas zum Lachen bringen!'],
['Твоя доброта возвращается к тебе.','Deine Güte kommt zu dir zurück.'],
['Ёжик передаёт тебе привет.','Der Igel lässt dich grüßen.'],
['Мы любим тебя до луны и обратно.','Wir lieben dich bis zum Mond und zurück.'],
['Хорошо, когда утро начинается с тебя.','Schön, wenn der Tag mit dir beginnt.'],
['Ты наша самая яркая звёздочка.','Du bist unser hellster Stern.'],
['Сегодня весь мир машет тебе рукой!','Heute winkt dir die ganze Welt zu!']];
const grussbild=h=>{const[o,u,z]=himmel(h),nacht=z==='nacht';return`<defs><linearGradient id="gh" x2="0" y2="1"><stop stop-color="${o}"/><stop offset="1" stop-color="${u}"/></linearGradient></defs><rect width="800" height="640" fill="url(#gh)"/>
<g transform="translate(400 330)"><g class="strahlen">${viele(12,i=>`<path d="M0 0-60-620H60Z" fill="#fff" opacity=".16" stroke="none" transform="rotate(${i*30})"/>`)}</g></g>
<g class="zieht">${wolke(150,120,1.1)}${wolke(660,170,.9)}</g>${nacht?tipp(g(640,130,1.1,mond('zu')),'stern'):tipp(sonne(640,96,40),'stern')}
${huegel(520,nacht?'#5f8d79':'#b9dc98',26)}${huegel(575,nacht?'#4c7a68':'#9ccb7c',12)}
<g class="grossherz"><g transform="translate(400 330) scale(9.5)">${herz(0,8,1,'#f0788a')}</g>${ges(400,318,3.3)}</g>
${tipp(g(236,600,1.7,katze()))}${tipp(g(566,600,1.5,hase))}${tipp(g(400,612,1.2,igel))}${tipp(g(400,180,1.25,schwalbe(0),'wippt'))}
${viele(5,i=>blume([i%2?'tulpe':'margerite',['#fff','#f0788a','#ffe9a8','#ffd257','#fff'][i]],[60,120,670,722,768][i],606+i%2*10,56,1,'wiegt'))}
${viele(12,i=>`<g class="schwebt" style="animation-delay:${-i*.8}s">${herz(50+(i*137)%700,640,.9+i%3*.35,['#fff','#ff9db0','#ffd257'][i%3])}</g>`)}`};
