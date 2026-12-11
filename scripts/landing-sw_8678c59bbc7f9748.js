// Minimal landing service worker.
// It claims the page, clears any leftover caches from previous same-origin apps,
// and avoids adding its own fetch or precache behavior.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((names) => Promise.all(names.map((name) => caches.delete(name))))
      .then(() => self.clients.claim())
  )
})
