const C = 'math9-1531884953', F = ['./', 'style.css', 'content.js', 'labs.js', 'draw.js', 'more.js', 'app.js', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
addEventListener('install', e => { skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F))); });
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('math9-') && n !== C).map(n => caches.delete(n)))).then(() => clients.claim())));
addEventListener('fetch', e => { if (e.request.method === 'GET') e.respondWith(caches.match(e.request).then(h => h || fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; }))); });
