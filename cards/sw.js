const C='ascend-v3',IMG='ascend-img-v2'; /* change IMG (ex. ascend-img-v3) si tu remplaces des images */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==IMG).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  /* images (cartes, badges, monnaies, prestige) : cache d'abord, téléchargées une seule fois */
  if(/\/(cards|bd|cur|prestige)\/[^/]+\.(jpg|jpeg|png|webp)$/i.test(u.pathname)){
    e.respondWith(caches.open(IMG).then(c=>c.match(r.url).then(m=>m||fetch(r).then(res=>{if(res.ok)c.put(r.url,res.clone());return res}))));
    return
  }
  /* code de l'appli : réseau d'abord pour avoir les mises à jour, cache en secours hors-ligne */
  e.respondWith(
    fetch(r.url,{cache:'no-cache'}).then(res=>{
      if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r.url,cp))}
      return res
    }).catch(()=>caches.match(r.url,{ignoreSearch:true}).then(m=>m||caches.match('index.html')))
  )
});
