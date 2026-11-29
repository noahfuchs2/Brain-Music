/* Brain Music — Focus Studio
   Service Worker: App-Shell & Cover cachen, Audio nie cachen.

   Update-Verhalten
   ----------------
   · Die App-Shell (HTML/CSS/JS) läuft „Netzwerk zuerst“: online ist der Stand
     immer frisch, offline greift der Cache.
   · Eine neue Version wird im Hintergrund installiert und übernimmt sofort
     (skipWaiting + clients.claim). Die Seite lädt sich danach einmal selbst neu.
   · Cover und Icons bleiben „Cache zuerst“, damit Listen sofort stehen.
   · Nutzerdaten (Playlists, Favoriten, Statistiken) liegen in localStorage und
     werden durch Updates nie angefasst.
*/

const VERSION = 'brain-music-v6';

const SHELL = [
    './',
    './index.html',
    './styles.css',
    './script.js',
    './manifest.json',
    './assets/icons/favicon.ico',
    './assets/icons/icon-512.png',
    './assets/icons/icon-512-maskable.png',
    './assets/icons/icon-192.png',
    './assets/icons/icon-384.png',
    './assets/icons/apple-touch-icon.png'
];

const MEDIA = [
    './assets/covers/deep-work.jpg',
    './assets/covers/lofi-sessions.jpg',
    './assets/covers/ambient-space.jpg',
    './assets/covers/night-drive.jpg',
    './assets/covers/creative-flow.jpg',
    './assets/covers/coding-focus.jpg',
    './assets/covers/thumbs/deep-work-96.jpg',
    './assets/covers/thumbs/deep-work-200@2x.jpg',
    './assets/covers/thumbs/lofi-sessions-96.jpg',
    './assets/covers/thumbs/lofi-sessions-200@2x.jpg',
    './assets/covers/thumbs/ambient-space-96.jpg',
    './assets/covers/thumbs/ambient-space-200@2x.jpg',
    './assets/covers/thumbs/night-drive-96.jpg',
    './assets/covers/thumbs/night-drive-200@2x.jpg',
    './assets/covers/thumbs/creative-flow-96.jpg',
    './assets/covers/thumbs/creative-flow-200@2x.jpg',
    './assets/covers/thumbs/coding-focus-96.jpg',
    './assets/covers/thumbs/coding-focus-200@2x.jpg'
];

/* Shell-Update sofort an offene Tabs melden. */
const notifyClients = async () => {
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((client) => client.postMessage({ type: 'bm:update', version: VERSION }));
};

self.addEventListener('install', (event) => {
    event.waitUntil((async () => {
        const cache = await caches.open(VERSION);
        /* Shell ist Pflicht, Medien sind Kür — ein fehlendes Cover darf das
           Update nicht blockieren. */
        await cache.addAll(SHELL).catch(() => {});
        await Promise.all(MEDIA.map((file) => cache.add(file).catch(() => {})));
        await self.skipWaiting();
    })());
});

self.addEventListener('activate', (event) => {
    event.waitUntil((async () => {
        const keys = await caches.keys();
        await Promise.all(keys.filter((key) => key !== VERSION).map((key) => caches.delete(key)));
        await self.clients.claim();
        await notifyClients();
    })());
});

/* Prüft, ob eine Anfrage zur App-Shell gehört (dann Netzwerk zuerst). */
const isShell = (url) => /\.(?:html|css|js|json)$/i.test(url.pathname) || url.pathname.endsWith('/');

self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.method !== 'GET') return;

    let url;
    try {
        url = new URL(request.url);
    } catch (err) {
        return;
    }

    /* Audio-Streams niemals abfangen (Range-Requests/Seeking). */
    if (/\.(mp3|m4a|ogg|wav)$/i.test(url.pathname) || url.hostname.endsWith('dropbox.com')) {
        return;
    }

    /* Nur eigene Dateien sind cachebar. */
    if (url.origin !== location.origin) return;

    /* Navigation: Netzwerk zuerst, offline die gecachte Shell. */
    if (request.mode === 'navigate') {
        event.respondWith((async () => {
            try {
                const response = await fetch(request);
                const cache = await caches.open(VERSION);
                cache.put('./index.html', response.clone());
                return response;
            } catch (err) {
                const cached = await caches.match('./index.html') || await caches.match('./');
                return cached || Response.error();
            }
        })());
        return;
    }

    /* Shell-Dateien: Netzwerk zuerst, Cache als Rückfallebene. So ist nach einem
       Deployment sofort der neue Code aktiv — ohne auf einen Reload zu warten. */
    if (isShell(url)) {
        event.respondWith((async () => {
            const cached = await caches.match(request);
            try {
                const response = await fetch(request);
                if (response && response.ok) {
                    const cache = await caches.open(VERSION);
                    cache.put(request, response.clone());
                }
                return response;
            } catch (err) {
                return cached || Response.error();
            }
        })());
        return;
    }

    /* Medien (Cover, Icons): Cache zuerst, damit Listen sofort stehen. */
    event.respondWith((async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        try {
            const response = await fetch(request);
            if (response && response.ok) {
                const cache = await caches.open(VERSION);
                cache.put(request, response.clone());
            }
            return response;
        } catch (err) {
            return Response.error();
        }
    })());
});
