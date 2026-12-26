/* Opens at once, even offline. A new version loads by itself on the next visit. */
const V='hill-familylink1',F=["./", "app.js", "office.js", "money.css", "mark.png", "favicon.png", "icon-180.png", "icon-192.png", "icon-512.png", "manifest.webmanifest"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('hill-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/office/'))return;e.respondWith(e.request.mode==='navigate'?fetch(e.request).catch(()=>caches.match('./',{ignoreSearch:true})):caches.open(V).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))});
