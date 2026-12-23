// no longer used: removes the copy that an earlier version kept on the phone
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('house-tour-')).map(n=>caches.delete(n)))).then(()=>self.registration.unregister())));
