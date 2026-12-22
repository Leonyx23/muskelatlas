/* Offline-Speicher für die Web-App */
const CACHE='muskelatlas-v11';
const CORE=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','fonts/newsreader-latin.woff2','fonts/figtree-latin.woff2'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('muskelatlas-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET'||new URL(req.url).origin!==location.origin) return;
  const put=r=>{ if(r&&r.ok){ const copy=r.clone(); caches.open(CACHE).then(c=>c.put(req,copy)); } return r; };
  const saved=()=>caches.match(req).then(r=>r||caches.match('index.html'));
  /* App-Dateien: zuerst aus dem Netz, damit Updates ankommen. Antwortet es nicht binnen 3 s, kommt der gespeicherte Stand;
     das Update wird trotzdem im Hintergrund gespeichert und ist beim nächsten Start da. */
  const net=fetch(req).then(put);
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(new Promise((ok,no)=>{
    const t=setTimeout(()=>saved().then(r=>{ if(r) ok(r); }),3000);
    net.then(r=>{ clearTimeout(t); ok(r); },()=>{ clearTimeout(t); saved().then(r=>r?ok(r):no(new Error('offline'))); });
  }));
});
