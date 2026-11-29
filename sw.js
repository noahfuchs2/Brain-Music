/* Brain Music — Focus Studio
   Service Worker: App-Shell in <1 ms aus memoiertem Cache liefern (0 weißer Lade-Flash auf iOS),
   im Hintergrund revalidieren und Audio-Streams nie abfangen.
*/

const VERSION = 'brain-music-v14';
let cacheRef = null;
const getCache = () => cacheRef || (cacheRef = caches.open(VERSION));

const SHELL = [
    './',
    './index.html',
    './styles.css?v=14',
    './script.js?v=14',
    './manifest.json',
    './assets/fonts/inter-latin-wght-normal.woff2',
    './assets/fonts/inter-latin-ext-wght-normal.woff2',
    './assets/fonts/instrument-serif-latin-400-normal.woff2',
    './assets/fonts/instrument-serif-latin-ext-400-normal.woff2',
    './assets/fonts/instrument-serif-latin-400-italic.woff2',
    './assets/fonts/instrument-serif-latin-ext-400-italic.woff2',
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
        const cache = await getCache();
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
        const oldKeys = keys.filter((key) => key !== VERSION);
        await Promise.all(oldKeys.map((key) => caches.delete(key)));
        cacheRef = await caches.open(VERSION);
        await self.clients.claim();
        if (oldKeys.length) await notifyClients();
    })());
});

const isShell = (url) => /\.(?:html|css|js|json)$/i.test(url.pathname) || url.pathname.endsWith('/');

async function revalidateShell(request, cacheKey, prevResponse) {
    try {
        const fresh = await fetch(request.url, { cache: 'no-cache' });
        if (!fresh || !fresh.ok) return fresh;
        const freshCloneForCompare = fresh.clone();
        const freshCloneForCache = fresh.clone();
        const cache = await getCache();

        let changed = false;
        if (prevResponse && request.mode === 'navigate') {
            try {
                const [oldText, newText] = await Promise.all([
                    prevResponse.text(),
                    freshCloneForCompare.text()
                ]);
                changed = oldText !== newText;
            } catch (err) {
                changed = false;
            }
        }

        await cache.put(cacheKey, freshCloneForCache);
        if (request.mode === 'navigate') {
            await cache.put('./', fresh.clone()).catch(() => {});
        }
        if (changed) {
            await notifyClients();
        }
        return fresh;
    } catch (err) {
        return null;
    }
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
            const cache = await getCache();
            const cached = (await cache.match(cacheKey, { ignoreVary: true })) ||
                (request.mode === 'navigate' ? await cache.match('./', { ignoreVary: true, ignoreSearch: true }) : null);

            if (cached) {
                const cachedCopy = request.mode === 'navigate' ? cached.clone() : null;
                event.waitUntil(revalidateShell(request, cacheKey, cachedCopy));
                return cached;
            }

            const fresh = await revalidateShell(request, cacheKey, null);
            return fresh || Response.error();
        })());
        return;
    }

    event.respondWith((async () => {
        const cache = await getCache();
        const cached = await cache.match(request, { ignoreVary: true });
        if (cached) return cached;
        try {
            const response = await fetch(request);
            if (response && response.ok) {
                const copy = response.clone();
                event.waitUntil(cache.put(request, copy).catch(() => {}));
            }
            return response;
        } catch (err) {
            return Response.error();
        }
    })());
});
