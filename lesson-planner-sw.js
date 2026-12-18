// Lesson Planner moved to https://disconnekted.github.io/lesson-planner/ (Joseph McLaren).
// This worker removes the old offline copy and unregisters itself.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('lesson-planner-')).map(k => caches.delete(k)))).then(() => self.registration.unregister()).then(() => self.clients.matchAll()).then(cs => cs.forEach(c => c.navigate(c.url)))); });
