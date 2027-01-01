const CACHE='techipedia-v21';
const FILES=['./','./index.html','./styles.css','./app.js','./manifest.json','./assets/techipedia-logo.svg','./assets/techipedia-mark.svg','./assets/techipedia-technology.svg','./data/words.json','./data/words-extra.json','./data/acronym-overrides.json','./support-config.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
// When replacing an older cache, reload open pages so they stop showing stale files.
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const old=(await caches.keys()).filter(k=>k!==CACHE);
  await Promise.all(old.map(k=>caches.delete(k)));
  await self.clients.claim();
  if(old.length)for(const client of await self.clients.matchAll({type:'window'}))client.navigate(client.url).catch(()=>{});
})()));
// Network first, so a new release is never hidden by cached files. The cache is the offline fallback.
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
  e.respondWith(fetch(req,{cache:'no-cache'}).then(res=>{
    if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(req,copy)))}
    return res;
  }).catch(async()=>(await caches.match(req))||(req.mode==='navigate'&&await caches.match('./index.html'))||Response.error()));
});
