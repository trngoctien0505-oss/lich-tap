// Giữ sẵn trang để mở được khi mất mạng; có mạng thì lấy bản mới.
const C='lich-tap-a46fbba2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','app.bin','icon.png','manifest.json'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('lich-tap-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET'||/\/v\d+\.bin$/.test(u.pathname))return;
 const own=u.origin===location.origin,font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!own&&!font)return;
 const key=r.mode==='navigate'?'./':r;
 const net=()=>fetch(r).then(a=>{if(a.ok||a.type==='opaque'){const b=a.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,b)))}return a});
 e.respondWith(font?caches.match(key).then(a=>a||net()):net().catch(()=>caches.match(key).then(a=>a||Response.error())));
});
