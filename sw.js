const CACHE='steelblood-202612052330';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','biblioteca/biblioteca.json','biblioteca/mapas.json'];
const FB='https://www.gstatic.com/firebasejs/10.12.2/';
const FBX=['firebase-app.js','firebase-auth.js','firebase-firestore.js'].map(x=>FB+x);
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES).then(()=>Promise.all(FBX.map(u=>c.add(u).catch(()=>{}))))).catch(()=>{})); self.skipWaiting(); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch',e=>{ if(e.request.method!=='GET') return; const u=new URL(e.request.url);
  if(u.origin!==self.location.origin && u.host!=='www.gstatic.com') return;
  e.respondWith(fetch(e.request).then(r=>{ const cp=r.clone(); caches.open(CACHE).then(c=>c.put(e.request,cp)); return r; }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html')))); });