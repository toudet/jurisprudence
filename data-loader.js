(function () {
  'use strict';

  var fallback = window.ARRETS;
  var url = new URL(window.ARRETS_URL || 'arrets.json', document.baseURI);

  function donneesValides(arrets) {
    return Array.isArray(arrets) && arrets.length > 0 && arrets.every(function (arret) {
      var ficheValide = arret &&
        typeof arret.id === 'string' &&
        typeof arret.dateISO === 'string' &&
        typeof arret.titre === 'string';
      if (!ficheValide) return false;
      if (arret.specialites === undefined) return true;
      return Array.isArray(arret.specialites) && arret.specialites.every(function (id) {
        return typeof id === 'string' && id.length > 0;
      });
    });
  }

  function chargerScript(src) {
    return new Promise(function (resolve, reject) {
      var script = document.createElement('script');
      script.src = src;
      script.onload = resolve;
      script.onerror = function () {
        reject(new Error('Impossible de charger ' + src));
      };
      document.body.appendChild(script);
    });
  }

  fetch(url.href, { cache: 'no-cache' })
    .then(function (response) {
      if (!response.ok) throw new Error('Réponse HTTP ' + response.status);
      return response.json();
    })
    .then(function (arrets) {
      if (!donneesValides(arrets)) throw new Error('Le fichier arrets.json est invalide');
      window.ARRETS = arrets;
    })
    .catch(function (error) {
      if (!donneesValides(fallback)) throw error;
      window.ARRETS = fallback;
      console.warn('Utilisation des arrêts intégrés à l’application.', error);
    })
    .then(function () {
      return chargerScript('curriculum.js?v=22');
    })
    .then(function () {
      return chargerScript('app.js?v=22');
    });
})();
