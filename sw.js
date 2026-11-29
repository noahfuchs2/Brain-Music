/* Brain Music — Focus Studio
   Service Worker: App-Shell & Cover cachen, Audio nie cachen. */

const VERSION = 'brain-music-v4';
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
    './assets/icons/apple-touch-icon.png',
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

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(VERSION)
            .then((cache) => cache.addAll(SHELL))
            .then(() => self.skipWaiting())
            .catch(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys.filter((key) => key !== VERSION).map((key) => caches.delete(key))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const request = event.request;
    if (request.method !== 'GET') return;

    const url = new URL(request.url);

    /* Audio-Streams niemals abfangen (Range-Requests/Seeking). */
    if (/\.(mp3|m4a|ogg|wav)$/i.test(url.pathname) || url.hostname.endsWith('dropbox.com')) {
        return;
    }

    /* Navigation: Netzwerk zuerst, dann gecachte Shell. */
    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    const copy = response.clone();
                    caches.open(VERSION).then((cache) => cache.put('./index.html', copy));
                    return response;
                })
                .catch(() => caches.match('./index.html'))
        );
        return;
    }

    /* Statische Dateien: Cache zuerst, im Hintergrund aktualisieren. */
    if (url.origin === location.origin) {
        event.respondWith(
            caches.match(request).then((cached) => {
                const network = fetch(request)
                    .then((response) => {
                        if (response && response.ok) {
                            const copy = response.clone();
                            caches.open(VERSION).then((cache) => cache.put(request, copy));
                        }
                        return response;
                    })
                    .catch(() => cached);
                return cached || network;
            })
        );
    }
});
