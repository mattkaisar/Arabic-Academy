/* Cache one coherent release; never intercept database requests or clear learning data. */
const VERSION='1.3.0-eg.rc.1';
const CACHE='arabic-academy-core-'+VERSION;
const DIR='./release-'+VERSION+'/';
const CORE=['./index.html','./manifest.webmanifest','./assets/icon-192.png','./assets/icon-512.png',...['style.css','design.css','content.js','model.js','alphabet.js','sync.js','release.js','pronunciation-expanded.js','egyptian-dictionary.js','pronunciation.js','reading-studio.js','app.js'].map(f=>DIR+f)];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE.map(url=>new Request(url,{cache:'reload'}))))));
// An update remains waiting while existing windows are open. Activate explicitly from Settings,
// or naturally once all old windows close. Do not automatically reload an active lesson.
self.addEventListener('message',event=>{if(event.data?.type==='ACADEMY_ACTIVATE')event.waitUntil(self.skipWaiting());});
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('arabic-academy-core-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 const scope=new URL(self.registration.scope);const u=new URL(req.url);if(!u.pathname.startsWith(scope.pathname))return;
 const shell=req.mode==='navigate'&&(u.pathname===scope.pathname||u.pathname===scope.pathname+'index.html');
 const core=CORE.some(p=>new URL(p,scope).pathname===u.pathname);if(!shell&&!core)return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);const cached=await cache.match(shell?'./index.html':req,{ignoreSearch:true});if(cached)return cached;try{return await fetch(req);}catch{return Response.error();}})());
});
