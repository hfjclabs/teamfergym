/*═══════════════════════════════════════════════════════════════════════════
  GymOS · App móvil — Service worker

  Hace tres cosas:
   1. Vuelve la app instalable en Android.
   2. Guarda la carcasa (icono, pantalla de carga, config) para que abra
      al instante, incluso con mala señal.
   3. Muestra los avisos del cronómetro en la barra de notificaciones.

  Lo del gimnasio (Google Apps Script) NUNCA se guarda: siempre va a la red,
  para que los datos estén frescos.
  ══════════════════════════════════════════════════════════════════════════*/

const CACHE = 'gymos-carcasa-v5';

const ARCHIVOS = [
  './',
  './index.html',
  './config.js',
  './manifest.json',
  './icons/icono-192.png',
  './icons/icono-512.png',
  './icons/apple-touch-icon.png',
  './icons/badge-96.png',
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(ARCHIVOS.map(a => c.add(a).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ll => Promise.all(ll.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Red primero, caché de respaldo. Solo para archivos nuestros. */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;

  let url;
  try { url = new URL(e.request.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;

  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copia = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copia)).catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches.match(e.request).then(r =>
          r || (e.request.mode === 'navigate' ? caches.match('./index.html') : undefined)
        )
      )
  );
});

/* Al tocar el aviso se vuelve a la app en vez de abrir otra ventana. */
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(lista => {
      for (const c of lista) if ('focus' in c) return c.focus();
      if (self.clients.openWindow) return self.clients.openWindow('./');
    })
  );
});
