/* Brain Music — Focus Studio
   Service Worker v26:
   - App-Shell in < 1 ms aus memoiertem Cache liefern (0 weißer Lade-Flash)
   - Navigation Preload aktiv für Kaltstarts ohne Cache
   - Verzögerte, atomare Hintergrund-Revalidierung ohne Start-I/O-Konkurrenz
   - Audio-Streams niemals abfangen (Range-Requests/Seeking)
*/

const VERSION = 'brain-music-v26';
let cacheRef = null;
const getCache = () => cacheRef || (cacheRef = caches.open(VERSION));

const SHELL = [
    './',
    './index.html',
    './styles.css?v=26',
    './script.js?v=26',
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
    './assets/covers/thumbs/coding-focus-200@2x.jpg',
    './assets/covers/deep-work.jpg',
    './assets/covers/lofi-sessions.jpg',
    './assets/covers/ambient-space.jpg',
    './assets/covers/night-drive.jpg',
    './assets/covers/creative-flow.jpg',
    './assets/covers/coding-focus.jpg'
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
        if (self.registration && self.registration.navigationPreload) {
            await self.registration.navigationPreload.enable().catch(() => {});
        }
        const keys = await caches.keys();
        const oldKeys = keys.filter((key) => key !== VERSION);
        await Promise.all(oldKeys.map((key) => caches.delete(key)));
        cacheRef = await caches.open(VERSION);
        await self.clients.claim();
        if (oldKeys.length) await notifyClients();
    })());
});

const isShell = (url) => /\.(?:html|css|js|json)$/i.test(url.pathname) || url.pathname.endsWith('/');

async function ensureLinkedAssetsCached(htmlText, cache) {
    const matches = htmlText.matchAll(/(?:href|src)=["']([^"']+\.(?:js|css)(?:\?[^"']*)?)["']/gi);
    const urls = [];
    for (const m of matches) {
        if (m[1] && !/^https?:/i.test(m[1])) urls.push(m[1]);
    }
    await Promise.all(urls.map(async (rel) => {
        const reqUrl = rel.startsWith('./') || rel.startsWith('/') ? rel : `./${rel}`;
        const existing = await cache.match(reqUrl, { ignoreVary: true });
        if (existing) return;
        const res = await fetch(reqUrl, { cache: 'no-cache' }).catch(() => null);
        if (res && res.ok) await cache.put(reqUrl, res);
    }));
}

async function revalidateShell(requestUrl, isNavigate, cacheKey, prevResponse) {
    try {
        const fresh = await fetch(requestUrl, { cache: 'no-cache' });
        if (!fresh || !fresh.ok) return fresh;
        const cache = await getCache();

        let changed = false;
        if (isNavigate) {
            const newText = await fresh.clone().text().catch(() => '');
            if (newText) {
                await ensureLinkedAssetsCached(newText, cache);
                if (prevResponse) {
                    const oldText = await prevResponse.text().catch(() => '');
                    changed = Boolean(oldText && oldText !== newText);
                }
            }
        }

        await cache.put(cacheKey, fresh.clone());
        if (isNavigate) {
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

let lastNavRevalidateAt = 0;

function deferredRevalidate(requestUrl, isNavigate, cacheKey, prevResponse) {
    const now = Date.now();
    if (isNavigate && now - lastNavRevalidateAt < 4000) return Promise.resolve();
    if (isNavigate) lastNavRevalidateAt = now;
    return new Promise((resolve) => {
        setTimeout(() => {
            revalidateShell(requestUrl, isNavigate, cacheKey, prevResponse).then(resolve, () => resolve());
        }, 500);
    });
}

/* Die Seite bittet um sofortige Revalidierung (z. B. beim Wechsel in den
   Hintergrund) — sonst bliebe der Shell-Cache auf einem kurzen App-Blick alt. */
self.addEventListener('message', (event) => {
    if (!event.data || event.data.type !== 'bm:revalidate') return;
    event.waitUntil((async () => {
        const cache = await getCache();
        const cached = await cache.match('./index.html', { ignoreVary: true });
        const fresh = await revalidateShell('./index.html', true, './index.html', cached);
        if (fresh && cached) {
            const [a, b] = await Promise.all([cached.text().catch(() => ''), fresh.clone().text().catch(() => '')]);
            if (a && b && a !== b) await notifyClients();
        }
    })().catch(() => {}));
});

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

    const isNav = request.mode === 'navigate';
    if (isNav || isShell(url)) {
        const cacheKey = isNav ? './index.html' : request;
        event.respondWith((async () => {
            const cache = await getCache();
            const cached = (await cache.match(cacheKey, { ignoreVary: true })) ||
                (isNav ? await cache.match('./', { ignoreVary: true, ignoreSearch: true }) : null);

            if (cached) {
                if (isNav) {
                    const cachedCopy = cached.clone();
                    event.waitUntil(deferredRevalidate(request.url, true, cacheKey, cachedCopy));
                }
                return cached;
            }

            if (isNav && event.preloadResponse) {
                try {
                    const preloaded = await event.preloadResponse;
                    if (preloaded && preloaded.ok) {
                        event.waitUntil((async () => {
                            const c = await getCache();
                            await c.put('./index.html', preloaded.clone()).catch(() => {});
                            await c.put('./', preloaded.clone()).catch(() => {});
                        })());
                        return preloaded;
                    }
                } catch (err) { /* Fallback unten */ }
            }

            const fresh = await revalidateShell(request.url, isNav, cacheKey, null);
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
