/* eslint-disable */
// Boleto+ custom service worker — extends Workbox-generated SW with Web Push handler.
// Imported by vite-plugin-pwa with strategies: 'injectManifest' — currently using
// workbox mode and registering push via window-level handler instead. This file
// is served as a fallback / for users who want a fully custom SW.

self.addEventListener('push', (event) => {
  if (!event.data) return;
  let payload;
  try {
    payload = event.data.json();
  } catch {
    payload = { title: 'Boleto+', body: event.data.text() };
  }
  const title = payload.title ?? 'Boleto+';
  const options = {
    body: payload.body ?? '',
    icon: payload.icon ?? '/icons/icon-192.png',
    badge: payload.badge ?? '/icons/icon-192.png',
    tag: payload.tag ?? 'boletoplus-push',
    data: payload.data ?? payload.url ?? '/',
    requireInteraction: false,
    vibrate: [200, 100, 200],
    actions: payload.url
      ? [{ action: 'open', title: 'Abrir' }]
      : [],
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && typeof event.notification.data === 'object')
    ? event.notification.data.url ?? '/me/tickets'
    : (typeof event.notification.data === 'string' ? event.notification.data : '/me/tickets');
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          if (client.url.endsWith(targetUrl)) return client.focus();
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
      return null;
    }),
  );
});