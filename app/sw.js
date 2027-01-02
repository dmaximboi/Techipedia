const CACHE='techipedia-v14';
const FILES=['./','./web/index.html','./web/styles.css','./web/app.js','./web/manifest.json','./web/assets/techipedia-logo.svg','./web/assets/techipedia-mark.svg','./web/assets/techipedia-technology.svg','./web/data/words.json','./web/data/words-extra.json','./web/data/acronym-overrides.json','./web/support-config.js'];
self.addEventListener('install',event=>event.waitUntil(
  caches.open(CACHE)
    .then(cache=>cache.addAll(FILES.map(path=>new Request(path,{cache:'reload'}))))
    .then(()=>self.skipWaiting())
));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const previous=(await caches.keys()).filter(name=>name.startsWith('techipedia-')&&name!==CACHE);
  await Promise.all(previous.map(name=>caches.delete(name)));
  await self.clients.claim();
  for(const client of await self.clients.matchAll({type:'window'})){
    client.navigate(client.url).catch(()=>{});
  }
})()));
// Always prefer the deployed release. Cached files are only an offline fallback.
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
  event.respondWith(fetch(request,{cache:'no-store'}).then(response=>{
    if(response.ok){
      const copy=response.clone();
      event.waitUntil(caches.open(CACHE).then(cache=>cache.put(request,copy)));
    }
    return response;
  }).catch(async()=>{
    return (await caches.match(request)) ||
      (request.mode==='navigate' ? await caches.match('./') : null) ||
      Response.error();
  }));
});
