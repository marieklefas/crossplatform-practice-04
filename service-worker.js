
const CACHE_NAME = 'pwa-note-v3';

const ASSETS = [
    './',
    './index.html',
    './manifest.json',
    './icon-192.png',
    './icon-512.png',
    './function.wasm'
];

// Установка Service Worker
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) =>
            cache.addAll(ASSETS)
        )
    );
});

// Удаление старых кэшей
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys
                    .filter((key) =>
                        key.startsWith('pwa-note-') &&
                        key !== CACHE_NAME
                    )
                    .map((key) => caches.delete(key))
            )
        )
    );
});

// Стратегия cache-first
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((cached) =>
            cached || fetch(event.request)
        )
    );
});
