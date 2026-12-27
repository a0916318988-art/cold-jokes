const prefix='cold-jokes-'+self.registration.scope,version=prefix+'-5.0'
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon192.png','./icon512.png'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith((async()=>{let c=await caches.open(version),key=e.request.mode==='navigate'?'./index.html':e.request
 try{let r=await fetch(e.request);if(r.ok){await c.put(key,r.clone());return r}return await c.match(key)||r}catch{return await c.match(key)||Response.error()}})())
})