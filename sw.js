/* Alles liegt nach dem ersten Besuch auf dem Gerät. Bei jeder Änderung VERSION erhöhen. */
const VERSION='omas-welt-14',BILDER='omas-bilder';
/* Briefe ab 35 liegen in Paketen: texte-a.js und bilder-a.js bis h */
const PAKETE=[...'abcdefgh'];
importScripts('briefe.js','mehr.js','medien.js','youtube.js',...PAKETE.map(p=>`texte-${p}.js`));
/* Ohne diese Dateien läuft die App nicht. Fotos kommen danach einzeln, damit ein Abbruch bei schlechtem Netz nichts kaputt macht. Videos laufen nur mit Internet. */
const DATEIEN=['./','index.html','stil.css','briefe.js','mehr.js','medien.js','youtube.js','bilder.js','bilder2.js','bilder3.js','welt.js','haus.js','app.js',...PAKETE.flatMap(p=>[`texte-${p}.js`,`bilder-${p}.js`]),'nachweise.html','manifest.webmanifest','icon-192.png','icon-512.png','schrift/nunito-cyrillic.woff2','schrift/nunito-latin.woff2'];
const FOTOS=BRIEFE.flatMap(b=>MEDIEN[b.id]?[...MEDIEN[b.id].fotos.map(f=>'medien/'+f.f),...(MEDIEN[b.id].video?['medien/'+b.id+'.jpg']:[])]:[]);
let laeuft=null;
const fotosHolen=()=>laeuft||=(async()=>{const c=await caches.open(BILDER);for(const f of FOTOS)try{if(!await c.match(f)){const r=await fetch(f);if(r.ok)await c.put(f,r)}}catch{break}})().finally(()=>{laeuft=null});
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(DATEIEN.map(d=>new Request(d,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('omas-welt-')&&x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* Die App meldet sich bei jedem Start, dann werden fehlende Fotos nachgeladen */
self.addEventListener('message',e=>{if(e.data==='fotos')e.waitUntil(fotosHolen())});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
