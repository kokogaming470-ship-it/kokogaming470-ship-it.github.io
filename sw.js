const V = 'shilla-v10';
const CORE = ['./', 'index.html', 'app.js', 'config.js', 'ice-config.js', 'audio/ring.mp3', 'audio/ringback.mp3', 'audio/msg.mp3', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(async c => { await Promise.all(CORE.map(u => c.add(u).catch(() => {}))); }).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // never touch Supabase traffic
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); } return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});

// ---------- Web Push ----------
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { try { d = { title: e.data.text() }; } catch (__) { d = {}; } }
  const title = d.title || 'الشلة الفرفوشة';
  const body = d.body || '';
  const kind = d.kind || 'msg';
  e.waitUntil((async () => {
    const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const visible = cs.some(c => c.visibilityState === 'visible');
    if (visible && kind !== 'call') return;   // الشات مفتوح قدامه: مفيش إشعار زيادة
    await self.registration.showNotification(title, {
      body: body,
      tag: d.tag || 'shilla',
      renotify: true,
      dir: 'rtl',
      lang: 'ar',
      icon: 'icon-192.png',
      badge: 'icon-192.png',
      requireInteraction: kind === 'call',
      vibrate: kind === 'call' ? [400, 200, 400, 200, 400] : [120],
      data: { url: d.url || './' }
    });
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil((async () => {
    const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of cs) { if ('focus' in c) { try { await c.focus(); return; } catch (_) {} } }
    if (self.clients.openWindow) await self.clients.openWindow(url);
  })());
});
