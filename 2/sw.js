/* حارة عم إيهاب II © 2026 ehab3d */
const C='hara2-1',S=self.registration.scope,CDN='https://cdn.jsdelivr.net/';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('hara2-')&&k!=C)await caches.delete(k);await self.clients.claim()})()));
/* كل ملف اسمه فيه بصمته، فاللي نزل مرة مابينزلش تاني غير لو اتغيّر */
const app=u=>/\/app-[0-9a-f]{10}\.js$/.test(u),keep=u=>u.startsWith(CDN)||u.startsWith(S)&&(app(u)||new URL(u).searchParams.has('h'))&&!u.includes('/art/l/');
const first=async r=>{const c=await caches.open(C),m=await c.match(r.url,{ignoreVary:true});if(m)return m;const q=await fetch(r);if(q.ok&&q.status==200&&q.type!='opaque')c.put(r.url,q.clone()).catch(()=>{});return q};
const page=async v=>{const c=await caches.open(C),old=await c.match(S),net=fetch(S,{cache:'no-cache'}).then(q=>{if(q.ok)c.put(S,q.clone()).catch(()=>{});return q});if(!old)return net;const q=await Promise.race([net.catch(()=>0),new Promise(r=>setTimeout(r,v?5000:700))]);return q&&q.ok?q:old};
self.addEventListener('fetch',e=>{const r=e.request,u=r.url;if(r.method!='GET')return;if(r.mode=='navigate'){const p=u.split(/[?#]/)[0];if(p==S||p==S+'index.html')e.respondWith(page(/[?&]v=/.test(u)));if(p==S||p==S+'index.html')return}if(keep(u)&&!r.headers.has('range'))e.respondWith(first(r).catch(()=>fetch(r)))});
self.addEventListener('message',e=>{const d=e.data;if(!d||d.t!='keep'||!Array.isArray(d.l)||typeof d.h!='object')return;e.waitUntil((async()=>{const c=await caches.open(C);
if(!d.w){const A=d.l.find(app);for(const k of await c.keys()){const u=new URL(k.url),h=u.searchParams.get('h');if(u.href.startsWith(S)&&(h&&d.h[u.pathname.slice(new URL(S).pathname.length)]!==h||app(u.href)&&A&&u.href!=A))await c.delete(k)}}
const L=d.l.filter(u=>typeof u=='string'&&keep(u)),one=async()=>{for(let u;u=L.shift();)if(!await c.match(u,{ignoreVary:true}))try{const q=await fetch(u,{mode:'cors',priority:'low'});if(q.ok)await c.put(u,q)}catch(x){}};await Promise.all([one(),one(),one(),one()]);
if(!await c.match(S))try{const q=await fetch(S);if(q.ok)await c.put(S,q)}catch(x){}
if(d.w)e.source?.postMessage({t:'warm',f:d.f})})())});
