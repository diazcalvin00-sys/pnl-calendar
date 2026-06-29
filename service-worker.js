// service worker minimal, syarat biar Chrome anggap app ini installable (PWA).
// belum implementasi offline caching beneran, cukup buat lolos kriteria install.

const CACHE_NAME = 'pnl-calendar-v1';

self.addEventListener('install', function(event) {
  self.skipWaiting();
});

self.addEventListener('activate', function(event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function(event) {
  // passthrough biasa, gak ngubah apa-apa, cuma buat penuhi syarat installability
  event.respondWith(fetch(event.request).catch(function() {
    return new Response('Sedang offline. Buka lagi saat ada koneksi.', {
      status: 503,
      headers: { 'Content-Type': 'text/plain' }
    });
  }));
});
