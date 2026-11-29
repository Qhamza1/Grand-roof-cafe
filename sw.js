const VERSION = 'grand-roof-v6';
const SHELL = [
  './',
  'index.html',
  'data.js',
  'manifest.webmanifest',
  'logo.jpg',
  'bg-pattern.svg',
  'bg-branch-l.svg',
  'bg-branch-r.svg',
  'panorama-naskh.otf',
  'favicon.png',
  'apple-touch-icon.png',
  'icon-192.png',
  'icon-512.png',
  'og-image.jpg'
];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function precache(urls) {
  const cache = await caches.open(VERSION);
  const queue = urls.slice();
  const worker = async () => {
    while (queue.length) {
      const url = queue.shift();
      try {
        if (!(await cache.match(url))) await cache.add(url);
      } catch (err) {
        continue;
      }
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
}

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'precache' && Array.isArray(event.data.urls)) {
    event.waitUntil(precache(event.data.urls));
  }
});

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) {
    const cache = await caches.open(VERSION);
    cache.put(request, response.clone());
  }
  return response;
}

async function staleWhileRevalidate(event) {
  const request = event.request;
  const cached = await caches.match(request, { ignoreSearch: request.mode === 'navigate' });
  const refresh = fetch(request)
    .then(async (response) => {
      if (response.ok || response.type === 'opaque') {
        const cache = await caches.open(VERSION);
        await cache.put(request, response.clone());
      }
      return response;
    })
    .catch(() => null);
  event.waitUntil(refresh);
  if (cached) return cached;
  const response = await refresh;
  if (response) return response;
  if (request.mode === 'navigate') return caches.match('index.html');
  return Response.error();
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin === self.location.origin) {
    if (/\.(jpe?g|png|webp)$/i.test(url.pathname)) {
      event.respondWith(cacheFirst(request).catch(() => Response.error()));
    } else {
      event.respondWith(staleWhileRevalidate(event));
    }
  } else if (FONT_HOSTS.includes(url.hostname)) {
    event.respondWith(staleWhileRevalidate(event));
  }
});
