// keeps the tour on the phone, so the next visit opens at once
const V='1d3457ee',N='house-tour-';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(N)&&n!==N+V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.searchParams.get('v')!==V)return;
 e.respondWith(caches.open(N+V).then(async c=>{const h=await c.match(e.request);if(h)return h;const r=await fetch(e.request);if(r.status===200)c.put(e.request,r.clone()).catch(()=>{});return r}))});
