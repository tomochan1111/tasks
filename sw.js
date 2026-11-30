/* 家族タスク 通知用サービスワーカー */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', e => {
  let p = {};
  try { p = e.data ? e.data.json() : {}; } catch (_) { p = { data: { body: e.data ? e.data.text() : '' } }; }
  const d = p.data || {};
  const n = p.notification || {};
  const title = d.title || n.title || '家族タスク';
  const body = d.body || n.body || '';
  e.waitUntil(self.registration.showNotification(title, {
    body: body,
    icon: 'icon.png',
    badge: 'icon.png',
    tag: d.tag || 'kazoku-task',
    renotify: true,
    data: { url: self.registration.scope },
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = self.registration.scope;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if (c.url.indexOf(url) === 0 && 'focus' in c) return c.focus();
    return self.clients.openWindow(url);
  }));
});
