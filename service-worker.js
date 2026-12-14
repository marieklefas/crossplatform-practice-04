
const CACHE_NAME = 'pwa-note-v2';

const ASSETS = [
    './',
    './index.html',
    './manifest.json',
    './icon-192.png',
    './icon-512.png'
];

// Установка Service Worker: кэширование файлов
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) =>
            cache.addAll(ASSETS)
        )
    );
});

// Активация: удаление старых версий кэша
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

// Перехват запросов: стратегия cache-first
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((cached) =>
            cached || fetch(event.request)
        )
    );
});
