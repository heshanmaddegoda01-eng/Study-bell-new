const CACHE='studybell-v7-screenoff';
const FILES=['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(x=>x||fetch(e.request).then(r=>{if(r.ok){let c=r.clone();caches.open(CACHE).then(k=>k.put(e.request,c));}return r}).catch(()=>caches.match('./index.html'))))});
// This handler displays notifications delivered by a configured Web Push service.
// A Cloudflare Worker + VAPID keys + push subscription are still required for remote scheduled pushes.
self.addEventListener('push',e=>{
 let data={title:'Study Bell 🔔',body:'ඔයාගේ timetable එකේ වැඩක් තියෙනවා.',url:'./index.html'};
 try{if(e.data){const v=e.data.json();data={...data,...v};}}catch(_){if(e.data)data.body=e.data.text();}
 e.waitUntil(self.registration.showNotification(data.title,{body:data.body,icon:'icon-192.png',badge:'icon-192.png',tag:data.tag||'studybell-push',data:{url:data.url||'./index.html'},renotify:true}));
});
self.addEventListener('notificationclick',e=>{e.notification.close();const target=e.notification.data&&e.notification.data.url||'./index.html';e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{for(const c of list){if('focus'in c)return c.focus();}if(clients.openWindow)return clients.openWindow(target);}));});
