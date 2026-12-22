/* Independent from JACRC Setup. Cache only the Height test and public catalog. */
const CACHE='jacrc-height-v2-app-014';
const FILES=['./','./index.html','./install.html','./install.js?v=5','./height-jacrc-preview.png','./styles.css?v=3','./app.js?v=5','./core.js?v=2','./ride-fields.json?v=1','./buggy.png','./height-jacrc-192.png','./height-jacrc-512.png','./height-jacrc-maskable-512.png','./manifest.webmanifest?v=5','/setup/biblioteca/catalogo.json'];
const paths=new Set(FILES.map(f=>new URL(f,self.location.href).pathname));
self.addEventListener('install',e=>e.waitUntil((async()=>{const cache=await caches.open(CACHE);await Promise.allSettled(FILES.map(url=>cache.add(new Request(new URL(url,self.location.href),{cache:'reload'}))));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('jacrc-height-v2-app-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!paths.has(u.pathname))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok)await c.put(e.request,r.clone());return r}catch(err){const r=await c.match(e.request,{ignoreSearch:true});if(r)return r;throw err}})());
});
