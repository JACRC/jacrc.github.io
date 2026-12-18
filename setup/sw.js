/* JACRC Setup: network-first app navigation with an offline explanation.
   Does not cache or modify setup records, templates, or PDF.js. */
self.addEventListener('install', event => { event.waitUntil(self.skipWaiting()); });
self.addEventListener('activate', event => { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || event.request.mode !== 'navigate' ||
      url.origin !== self.location.origin || url.pathname !== '/setup/pruebas.html') return;
  event.respondWith((async () => {
    try {
      return await fetch(event.request, {cache:'no-cache'});
    } catch (_) {
      return new Response(`<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>JACRC Setup · Sin conexión</title></head><body style="background:#07121c;color:white;font:16px system-ui;padding:24px"><h1>JACRC Setup</h1><p>No se ha podido abrir la aplicación. Comprueba tu conexión a Internet.</p><p>Tus reglajes guardados no se han borrado.</p><a style="color:#00cce5" href="/setup/pruebas.html?v=0.11&amp;instalar=2">Volver a intentar</a></body></html>`, {status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});
    }
  })());
});
