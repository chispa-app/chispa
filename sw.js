/* chispa · service worker: guarda la app y sus ilustraciones para que abra sin internet. No envía nada a ningún lado. */
'use strict';
const VERSION = 'chispa-v2.15.1';
const VOZ = 'chispa-voz-1';
importScripts('js/imagenes.js', 'js/audios.js');
const NUCLEO = ['./', './index.html', './manifest.webmanifest', './css/chispa.min.css',
  './fonts/bricolage.woff2', './fonts/lexend-400.woff2', './fonts/lexend-500.woff2', './fonts/lexend-600.woff2',
  './js/min/imagenes.js', './js/min/audios.js', './js/min/arte.js', './js/min/datos/base.js', './js/min/datos/rutas-1.js', './js/min/datos/rutas-2.js',
  './js/min/datos/rutas-3.js', './js/min/datos/rutas-4.js', './js/min/datos/extras.js', './js/min/nucleo.js', './js/min/actividades.js', './js/min/pantallas.js',
  './js/min/juegos/motor.js', './js/min/juegos/banda.js', './js/min/juegos/reciclador.js', './js/min/juegos/arroyo.js', './js/min/juegos/manglar.js',
  './js/min/juegos/red.js', './js/min/juegos/sombra.js', './js/min/juegos/detective.js',
  './icons/favicon.png', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];
const IMGS = (self.IMAGENES || []).map(u => './' + u);
// 2.11.0 (COD-01): el núcleo va en el caché de la versión; las ilustraciones van en un caché aparte que no se borra
// al publicar una versión nueva. Se guardan una por una, de a 6, y si alguna falla la instalación sigue: esa imagen
// se guarda la primera vez que se vea. Si se cambia el dibujo de una imagen sin cambiarle el nombre, subir IMG.
const IMG = 'chispa-img-1';
const guardarImagenes = () => caches.open(IMG).then(c => {
  const cola = IMGS.slice();
  const uno = () => { const u = cola.shift(); if (!u) return Promise.resolve();
    return c.match(u, { ignoreSearch: true }).then(g => g || c.add(new Request(u, { cache: 'reload' }))).catch(() => {}).then(uno); };
  return Promise.all(Array.from({ length: 6 }, uno));
});
// 2.13.0: los efectos y la bienvenida se guardan al instalar (pesan poco); las voces de las escenas, la primera vez que suenan.
const AUDIO_INICIAL = (self.AUDIOS || []).filter(a => /^efecto-|^bienvenida$|^eleccion$/.test(a)).map(a => './audio/' + a + '.mp3');
const guardarAudio = () => caches.open(VOZ).then(c => Promise.all(AUDIO_INICIAL.map(u => c.match(u).then(g => g || c.add(u)).catch(() => {}))));
self.addEventListener('install', ev => { ev.waitUntil(caches.open(VERSION).then(c => c.addAll(NUCLEO.map(u => new Request(u, { cache: 'reload' })))).then(guardarImagenes).then(guardarAudio).then(() => self.skipWaiting())); });
self.addEventListener('activate', ev => { ev.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== VOZ && k !== IMG).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', ev => {
  const req = ev.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (new URL(req.url).pathname.includes('/audio/')) {
    ev.respondWith(caches.open(VOZ).then(c => c.match(req, { ignoreSearch: true }).then(g => g || fetch(req).then(r => { if (r && r.ok) c.put(req, r.clone()); return r; }))));
    return;
  }
  if (new URL(req.url).pathname.includes('/img/')) {
    ev.respondWith(caches.open(IMG).then(c => c.match(req, { ignoreSearch: true }).then(g => g || fetch(req).then(r => { if (r && r.ok) c.put(req, r.clone()); return r; }))));
    return;
  }
  ev.respondWith(caches.match(req, { ignoreSearch: true }).then(g => {
    const red = fetch(req).then(r => { if (r && r.ok) caches.open(VERSION).then(c => c.put(req, r.clone())); return r; }).catch(() => g);
    return g || red;
  }));
});
