const C='aozora-v11';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('aozora-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// 保存済みをすぐ返し、裏で更新する（不安定な回線でも起動できる）。本文と作品一覧はIndexedDBに保存
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.searchParams.has('check')||!(u.origin===location.origin||u.host.startsWith('fonts.')))return;
  const net=fetch(e.request).then(async r=>{if(r.ok){const x=r.clone();await(await caches.open(C)).put(e.request,x)}return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.match(e.request).then(hit=>hit||net))});
