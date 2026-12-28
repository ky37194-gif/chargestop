self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.t || 'ChargeStop', { body: d.b || 'Check your headset.', icon: 'icon.png', badge: 'badge.png', tag: 'charge', renotify: true, requireInteraction: true, vibrate: [400, 200, 400, 200, 800] }));
});
self.addEventListener('notificationclick', e => e.notification.close());
