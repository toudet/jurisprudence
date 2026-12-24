(function () {
  'use strict';

  var CACHE_DB = 'jurisprudence-du-jour';
  var CACHE_STORE = 'contenus';
  var CACHE_KEY = 'arrets';
  var REMOTE_DATA_URL = 'https://toudet.github.io/jurisprudence/arrets.json';
  var MAX_DATA_SIZE = 8 * 1024 * 1024;
  var SOURCES_AUTORISEES = [
    'https://conseil-etat.fr',
    'https://www.conseil-etat.fr',
    'https://www.conseil-constitutionnel.fr',
    'https://eur-lex.europa.eu',
    'https://legifrance.gouv.fr',
    'https://www.legifrance.gouv.fr',
    'https://www.courdecassation.fr'
  ];
  var fallback = window.ARRETS;
  var nativeApp = !!(window.JurisprudenceNative && window.JurisprudenceNative.isNative);

  window.JurisprudenceDataValidation = Object.freeze({ isValid: donneesValides });

  function dateValide(date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
    var valeur = new Date(date + 'T00:00:00Z');
    return !isNaN(valeur.getTime()) && valeur.toISOString().slice(0, 10) === date;
  }

  function sourceValide(source) {
    if (!source || typeof source.url !== 'string' || typeof source.label !== 'string') return false;
    try {
      var url = new URL(source.url);
      return !url.username &&
        !url.password &&
        SOURCES_AUTORISEES.indexOf(url.origin) !== -1;
    } catch (e) {
      return false;
    }
  }

  function donneesValides(arrets) {
    if (!Array.isArray(arrets) || arrets.length !== 366) return false;

    var ids = Object.create(null);
    var dates = Object.create(null);
    for (var i = 0; i < arrets.length; i++) {
      var arret = arrets[i];
      if (!arret ||
          typeof arret.id !== 'string' || !arret.id ||
          typeof arret.dateISO !== 'string' || !dateValide(arret.dateISO) ||
          typeof arret.titre !== 'string' || !arret.titre ||
          typeof arret.nom !== 'string' ||
          typeof arret.kind !== 'string' ||
          typeof arret.court !== 'string' ||
          typeof arret.courtShort !== 'string' ||
          typeof arret.date !== 'string' ||
          typeof arret.numero !== 'string' ||
          typeof arret.matiere !== 'string' ||
          typeof arret.matiereKey !== 'string' ||
          typeof arret.faits !== 'string' ||
          typeof arret.probleme !== 'string' ||
          typeof arret.solution !== 'string' ||
          typeof arret.portee !== 'string' ||
          !Array.isArray(arret.notions) ||
          !arret.notions.every(function (notion) {
            return notion &&
              typeof notion.terme === 'string' &&
              typeof notion.definition === 'string';
          }) ||
          !sourceValide(arret.source) ||
          ids[arret.id]) return false;

      if (arret.specialites !== undefined &&
          (!Array.isArray(arret.specialites) ||
           !arret.specialites.every(function (id) {
             return typeof id === 'string' && id.length > 0;
           }))) return false;

      var quiz = arret.quiz;
      if (!quiz ||
          typeof quiz.question !== 'string' ||
          !Array.isArray(quiz.options) ||
          quiz.options.length < 2 ||
          !quiz.options.every(function (option) { return typeof option === 'string'; }) ||
          !Number.isInteger(quiz.bonne) ||
          quiz.bonne < 0 ||
          quiz.bonne >= quiz.options.length ||
          typeof quiz.explication !== 'string') return false;

      ids[arret.id] = true;
      dates[arret.dateISO.slice(5)] = true;
    }

    return Object.keys(dates).length === 366;
  }

  function identifiantsCompatibles(arrets) {
    if (!donneesValides(arrets) || !donneesValides(fallback)) return false;
    var arretsParJour = Object.create(null);
    fallback.forEach(function (arret) {
      arretsParJour[arret.dateISO.slice(5)] = arret;
    });
    return arrets.every(function (arret) {
      var attendu = arretsParJour[arret.dateISO.slice(5)];
      return attendu &&
        attendu.id === arret.id &&
        attendu.dateISO === arret.dateISO;
    });
  }

  function ouvrirCache() {
    return new Promise(function (resolve, reject) {
      if (!window.indexedDB) {
        reject(new Error('IndexedDB est indisponible.'));
        return;
      }
      var request = indexedDB.open(CACHE_DB, 1);
      request.onupgradeneeded = function () {
        request.result.createObjectStore(CACHE_STORE);
      };
      request.onsuccess = function () { resolve(request.result); };
      request.onerror = function () { reject(request.error || new Error('Impossible d’ouvrir le cache IndexedDB.')); };
    });
  }

  function lireCache() {
    return ouvrirCache().then(function (db) {
      return new Promise(function (resolve, reject) {
        var transaction = db.transaction(CACHE_STORE, 'readonly');
        var request = transaction.objectStore(CACHE_STORE).get(CACHE_KEY);
        request.onsuccess = function () { resolve(request.result); };
        request.onerror = function () { reject(request.error || new Error('Impossible de lire le cache du contenu.')); };
        transaction.oncomplete = function () { db.close(); };
        transaction.onerror = function () { db.close(); };
      });
    });
  }

  function ecrireCache(arrets) {
    return ouvrirCache().then(function (db) {
      return new Promise(function (resolve, reject) {
        var transaction = db.transaction(CACHE_STORE, 'readwrite');
        transaction.objectStore(CACHE_STORE).put(arrets, CACHE_KEY);
        transaction.oncomplete = function () {
          db.close();
          resolve();
        };
        transaction.onerror = function () {
          db.close();
          reject(transaction.error || new Error('Impossible d’enregistrer le contenu hors ligne.'));
        };
        transaction.onabort = function () {
          db.close();
          reject(transaction.error || new Error('Enregistrement du contenu hors ligne annulé.'));
        };
      });
    });
  }

  function lireTexteLimite(response) {
    var reader = response.body && response.body.getReader ? response.body.getReader() : null;
    if (!reader) {
      return response.text().then(function (text) {
        if (text.length > MAX_DATA_SIZE) {
          throw new Error('Le corpus distant dépasse la taille maximale autorisée.');
        }
        return text;
      });
    }

    var decoder = new TextDecoder();
    var taille = 0;
    var texte = '';
    function lireBloc() {
      return reader.read().then(function (resultat) {
        if (resultat.done) return texte + decoder.decode();
        taille += resultat.value.byteLength;
        if (taille > MAX_DATA_SIZE) {
          var erreurTaille = new Error('Le corpus distant dépasse la taille maximale autorisée.');
          return reader.cancel().then(
            function () { throw erreurTaille; },
            function () { throw erreurTaille; }
          );
        }
        texte += decoder.decode(resultat.value, { stream: true });
        return lireBloc();
      });
    }
    return lireBloc();
  }

  function chargerEnLigne() {
    var url = nativeApp
      ? REMOTE_DATA_URL + '?v=' + Date.now()
      : new URL(window.ARRETS_URL || 'arrets.json', document.baseURI).href;
    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var timeout = controller ? setTimeout(function () { controller.abort(); }, 8000) : null;

    return fetch(url, {
      cache: 'no-store',
      signal: controller ? controller.signal : undefined
    }).then(function (response) {
      if (!response.ok) throw new Error('Réponse HTTP ' + response.status + ' pour le corpus.');
      var contentLength = Number(response.headers.get('content-length') || 0);
      if (contentLength > MAX_DATA_SIZE) throw new Error('Le corpus distant dépasse la taille maximale autorisée.');
      return lireTexteLimite(response);
    }).then(function (text) {
      var arrets;
      try {
        arrets = JSON.parse(text);
      } catch (error) {
        throw new Error('Le corpus distant contient un JSON invalide: ' + error.message);
      }
      if (!identifiantsCompatibles(arrets)) {
        throw new Error('Le schéma, le contenu ou les identifiants du corpus distant sont incompatibles.');
      }
      return arrets;
    }).finally(function () {
      if (timeout !== null) clearTimeout(timeout);
    });
  }

  function chargerDonnees() {
    if (!donneesValides(fallback)) {
      return Promise.reject(new Error('Le corpus embarqué est invalide; démarrage impossible.'));
    }

    return chargerEnLigne().then(function (arrets) {
      window.ARRETS = arrets;
      return ecrireCache(arrets).catch(function (error) {
        console.warn('Le corpus est chargé, mais sa copie hors ligne n’a pas pu être enregistrée.', error);
      });
    }).catch(function (erreurEnLigne) {
      return lireCache().then(function (cache) {
        if (identifiantsCompatibles(cache)) {
          window.ARRETS = cache;
          console.warn('Le réseau est indisponible ou le corpus distant invalide; utilisation du dernier corpus valide.', erreurEnLigne);
          return;
        }
        window.ARRETS = fallback;
        console.warn('Le corpus distant et le cache sont indisponibles; utilisation du corpus embarqué.', erreurEnLigne);
      }).catch(function (erreurCache) {
        window.ARRETS = fallback;
        console.warn('Le réseau et le cache IndexedDB sont indisponibles; utilisation du corpus embarqué.', erreurEnLigne, erreurCache);
      });
    });
  }

  function chargerScript(src) {
    return new Promise(function (resolve, reject) {
      var script = document.createElement('script');
      script.src = src;
      script.onload = resolve;
      script.onerror = function () {
        reject(new Error('Impossible de charger la ressource locale ' + src));
      };
      document.body.appendChild(script);
    });
  }

  chargerDonnees()
    .then(function () { return chargerScript('curriculum.js?v=23'); })
    .then(function () { return chargerScript('app.js?v=25'); })
    .catch(function (error) {
      console.error('Impossible de démarrer Jurisprudence du jour.', error);
      throw error;
    });
})();
