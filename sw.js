const V = 'isw-2', D = ['./', 'index.html', 'stil.css', 'figuren.js', 'spiel.js', 'live.js', 'los.js', 'lib/mqtt.min.js', 'lib/qrcode.js', 'schrift/latin.woff2', 'schrift/latin-ext.woff2', 'manifest.webmanifest', 'bild/icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(D)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
/* Zuerst das Netz, damit alle dieselbe Version haben; ohne Netz aus dem Speicher */
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(V).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./')))); });
