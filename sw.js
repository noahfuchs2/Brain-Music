/* Brain Music — Focus Studio
   Service Worker: App-Shell & Cover cachen, Audio-Streams nie abfangen.
*/

const VERSION = 'brain-music-v9';
const NETWORK_TIMEOUT_MS = 2200;

const SHELL = [
    './',
    './index.html',
    './styles.css?v=9',
    './script.js?v=9',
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

const notifyClients = async () => {
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((client) => client.postMessage({ type: 'bm:update', version: VERSION }));
};

self.addEventListener('install', (event) => {
    event.waitUntil((async () => {
        const cache = await caches.open(VERSION);
        await Promise.all(
            SHELL.map((file) => fetch(file, { cache: 'no-cache' })
                .then((res) => (res && res.ok ? cache.put(file, res) : null))
                .catch(() => {}))
        );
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

const isShell = (url) => /\.(?:html|css|js|json)$/i.test(url.pathname) || url.pathname.endsWith('/');

function fetchAndCache(request, cacheKey, event, revalidate = false) {
    const fetchPromise = revalidate
        ? fetch(request.url, { cache: 'no-cache' })
        : fetch(request);
    const networkPromise = fetchPromise.then(async (response) => {
        if (response && response.ok) {
            const copy = response.clone();
            const writePromise = caches.open(VERSION).then((cache) => cache.put(cacheKey, copy)).catch(() => {});
            event.waitUntil(writePromise);
        }
        return response;
    });
    return networkPromise;
}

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
    if (
        /\.(mp3|m4a|ogg|wav)$/i.test(url.pathname) ||
        url.hostname.endsWith('dropbox.com') ||
        url.hostname.endsWith('dropboxusercontent.com')
    ) {
        return;
    }

    if (url.origin !== location.origin) return;

    if (request.mode === 'navigate' || isShell(url)) {
        const cacheKey = request.mode === 'navigate' ? './index.html' : request;
        event.respondWith((async () => {
            const cachedPromise = caches.match(cacheKey).then((res) => res || (request.mode === 'navigate' ? caches.match('./') : null));
            const networkPromise = fetchAndCache(request, cacheKey, event, true);

            const cached = await cachedPromise;
            if (!cached) {
                try {
                    return await networkPromise;
                } catch (err) {
                    return Response.error();
                }
            }

            /* Netzwerk bevorzugt, aber mit schnellem Timeout-Fallback bei träger Leitung */
            try {
                const winner = await Promise.race([
                    networkPromise,
                    new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), NETWORK_TIMEOUT_MS))
                ]);
                return winner || cached;
            } catch (err) {
                networkPromise.catch(() => {});
                return cached;
            }
        })());
        return;
    }

    /* Medien (Cover, Icons): Cache zuerst, damit Listen sofort stehen. */
    event.respondWith((async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        try {
            return await fetchAndCache(request, request, event);
        } catch (err) {
            return Response.error();
        }
    })());
});
