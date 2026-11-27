const CACHE_NAME = 'navidad-amigas-v1';

const FILES_TO_CACHE = [
    './',
    './index.html',
    './style.css',
    './script.js',
    './manifest.json'
];

// Instalación del Service Worker

self.addEventListener('install', event => {

    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(FILES_TO_CACHE))
            .then(() => self.skipWaiting())
    );

});

// Eliminar versiones antiguas de la caché

self.addEventListener('activate', event => {

    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(
                keys
                    .filter(key =>
                        key.startsWith('navidad-amigas-') &&
                        key !== CACHE_NAME
                    )
                    .map(key => caches.delete(key))
            ))
            .then(() => self.clients.claim())
    );

});

// Cargar recursos y almacenarlos en caché

self.addEventListener('fetch', event => {

    const request = event.request;

    if (
        request.method !== 'GET' ||
        new URL(request.url).origin !== self.location.origin
    ) {
        return;
    }

    event.respondWith(

        fetch(request)
            .then(async response => {

                if (response.ok) {

                    const cache = await caches.open(CACHE_NAME);

                    await cache.put(request, response.clone());

                }

                return response;

            })
            .catch(async () => {

                const cached = await caches.match(request);

                if (cached) return cached;

                if (request.mode === 'navigate') {
                    const page = await caches.match('./index.html');
                    if (page) return page;
                }

                return Response.error();

            })

    );

});