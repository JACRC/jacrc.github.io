/* Compatibility only. The retired app pages now redirect to the official V0.12. No storage is changed. */
self.addEventListener('install', event => { event.waitUntil(self.skipWaiting()); });
self.addEventListener('activate', event => { event.waitUntil(self.clients.claim()); });
