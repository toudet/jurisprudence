var CACHE_PREFIX = 'jurisprudence-du-jour-';
var CACHE = 'jurisprudence-du-jour-v27';
var ASSETS = [
  './',
  './index.html',
  './styles.css?v=25',
  './data.js',
  './data-loader.js?v=3',
  './curriculum.js?v=23',
  './app.js?v=25',
  './icon.svg?v=12',
  './app.json?v=12'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(ASSETS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (key) {
        return key.indexOf(CACHE_PREFIX) === 0 && key !== CACHE;
      }).map(function (key) {
        return caches.delete(key);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;

  if (event.request.url === new URL('./arrets.json', self.location.href).href) {
    event.respondWith(
      fetch(event.request).then(function (response) {
        if (!response || !response.ok) {
          return caches.match(event.request).then(function (cached) {
            return cached || response;
          });
        }
        var copie = response.clone();
        return caches.open(CACHE).then(function (cache) {
          return cache.put(event.request, copie).then(function () {
            return response;
          });
        });
      }).catch(function () {
        return caches.match(event.request).then(function (cached) {
          if (cached) return cached;
          throw new Error('Aucune copie en cache de arrets.json.');
        });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(function (cached) {
      if (cached) return cached;
      return fetch(event.request).then(function (response) {
        if (response && response.status === 200) {
          var copie = response.clone();
          caches.open(CACHE).then(function (cache) {
            cache.put(event.request, copie);
          });
        }
        return response;
      }).catch(function () {
        return caches.match('./index.html');
      });
    })
  );
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (liste) {
      for (var i = 0; i < liste.length; i++) {
        if ('focus' in liste[i]) return liste[i].focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow('./');
    })
  );
});
