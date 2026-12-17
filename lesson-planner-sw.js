// Lesson Planner offline copy (Lesson Planner by Joseph McLaren). Bump VERSION whenever a cached file changes.
// Only the page, its libraries and icons are cached. The private syllabus file is picked from the device
// and kept in IndexedDB; it is never fetched or cached here.
const VERSION = 'lp-1';
const FILES = ['lesson-plan-builder.html', 'lesson-planner.webmanifest', 'lesson-planner-180.png', 'lesson-planner-192.png', 'lesson-planner-512.png',
  'libs/jszip.min.js', 'libs/xlsx.full.min.js', 'libs/pdf.min.js', 'libs/pdf.worker.min.js', 'libs/jspdf.umd.min.js', 'libs/html2canvas.min.js', 'libs/pdf-lib.min.js'];
const CACHE = 'lesson-planner-' + VERSION;
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('lesson-planner-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.pathname.endsWith('.json')) return; // never touch JSON (syllabus files)
  if (r.mode === 'navigate') {
    // the page: newest from the network, saved copy when offline
    e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put('lesson-plan-builder.html', cp)); } return res; })
      .catch(() => caches.match('lesson-plan-builder.html')));
    return;
  }
  // libraries, icons, fonts: saved copy first
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok || res.type === 'opaque') { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; })));
});
