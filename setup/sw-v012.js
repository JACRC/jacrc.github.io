/* Only the V0.12 entry point, network first. No caching or changes to local user data. */
self.addEventListener('install', event => { event.waitUntil(self.skipWaiting()); });
self.addEventListener('activate', event => { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || event.request.mode !== 'navigate' ||
      url.origin !== self.location.origin || url.pathname !== '/setup/pruebas-v012.html') return;
  event.respondWith((async () => {
    try { return await fetch(event.request, {cache:'no-cache'}); }
    catch (_) {
      return new Response(`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>JACRC Setup V0.12 · Sin conexión</title><body style="background:#07121c;color:white;font:16px system-ui;padding:24px"><h1>JACRC Setup V0.12</h1><p>No se ha podido abrir la aplicación. Comprueba tu conexión a Internet.</p><p>Tus reglajes guardados no se han borrado.</p><a style="color:#00cce5" href="/setup/pruebas-v012.html?v=0.12&amp;instalar=1">Volver a intentar</a></body></html>`, {status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});
    }
  })());
});
