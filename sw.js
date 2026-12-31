const CACHE="tfb-v3";
const PRECACHE=["./","./index.html","./manifest.json","./favicon.ico","./icons/icon.svg","./icons/icon-192.png","./icons/icon-512.png","./icons/apple-touch-icon.png",
 "./1.png","./2.png","./3.png","./4.png","./5.png","./6.png","./7.png","./8.png","./9.png","./10.png",
 "./gun.glb","./shoutgun.glb","./rpg.glb","./st.mp3","./go.mp3","./d.mp3","./gl1.mp3","./gl2.mp3",
 /* أصوات اللعيبة: 1 لـ 22 (الاستلام) و t1 لـ t22 (قطع الكورة) */
 ...Array.from({length:22},(_,i)=>`./${i+1}.mp3`),
 ...Array.from({length:22},(_,i)=>`./t${i+1}.mp3`),
 /* الموديلات */
 "./b.glb","./tm1.glb","./tm3.glb","./gl1.glb","./gl2.glb","./ref.glb"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(PRECACHE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("tfb-")&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 e.respondWith(caches.open(CACHE).then(async c=>{
  const hit=await c.match(e.request);
  const net=fetch(e.request).then(r=>{if(r.status===200||r.type==="opaque")c.put(e.request,r.clone());return r}).catch(()=>hit);
  return hit||net;
 }));
});
