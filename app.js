(function () {
  'use strict';

  var STORAGE = {
    notif: 'jurisprudence.notification',
    heure: 'jurisprudence.heure',
    last: 'jurisprudence.derniereNotification',
    prog: 'jurisprudence.progression.v2'
  };
  var LEGACY_PROGRESS_KEY = 'jurisprudence.progression';

  var JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

  var ARRETS = (window.ARRETS || []).slice().sort(function (a, b) {
    var ja = a.dateISO.slice(5);
    var jb = b.dateISO.slice(5);
    if (ja !== jb) return ja < jb ? -1 : 1;
    return a.dateISO < b.dateISO ? -1 : a.dateISO > b.dateISO ? 1 : 0;
  });
  var ID_REMAPS = window.ARRET_ID_REMAPS || Object.create(null);

  var POINTS_ARRET = 10;
  var POINTS_QUIZ = 20;
  var POINTS_QUIZ_REPRISE = 10;

  var RANGS = [
    { min: 0, nom: 'Apprenti' },
    { min: 100, nom: 'Initié' },
    { min: 250, nom: 'Éclairé' },
    { min: 500, nom: 'Érudit' },
    { min: 1000, nom: 'Maître' }
  ];

  var BADGES = [
    { id: 'premiere', nom: 'Premier coup de marteau', condition: 'Découvrir l’arrêt du jour', test: function (p) { return p.vus.length >= 1; } },
    { id: 'cinq', nom: 'Récidiviste de la lecture', condition: 'Découvrir 5 arrêts', test: function (p) { return p.vus.length >= 5; } },
    { id: 'dix', nom: 'Collectionneur d’arrêts', condition: 'Découvrir 10 arrêts', test: function (p) { return p.vus.length >= 10; } },
    { id: 'tous', nom: 'Greffier de l’année', condition: 'Découvrir tous les arrêts', test: function (p) { return p.vus.length >= ARRETS.length; } },
    { id: 'serie3', nom: 'Assiduité sans appel', condition: 'Revenir 3 jours de suite', test: function (p) { return p.meilleureSerie >= 3; } },
    { id: 'serie7', nom: 'La série fait jurisprudence', condition: 'Revenir 7 jours de suite', test: function (p) { return p.meilleureSerie >= 7; } },
    { id: 'matieres', nom: 'Tour des tribunaux', condition: 'Un arrêt de droit administratif, de droit civil, de droit constitutionnel et de droit de l’Union européenne', test: function (p) {
      var vues = {};
      p.vus.forEach(function (id) {
        var a = trouverArret(id);
        if (a) vues[a.matiereKey] = true;
      });
      return !!(vues.administratif && vues.civil && vues.constitutionnel && vues.europeen);
    } },
    { id: 'quiz5', nom: 'Réponse en délibéré', condition: 'Réussir 5 quiz', test: function (p) { return Object.keys(p.quiz).length >= 5; } },
    { id: 'quiz15', nom: 'Sphinx du prétoire', condition: 'Réussir 15 quiz', test: function (p) { return Object.keys(p.quiz).length >= 15; } }
  ];

  var todayIndex = 0;
  var currentIndex = 0;
  var quizEssais = 0;
  var modeRevisionQuiz = false;
  var progression = null;
  var progressionStorageSnapshot = null;
  var progressionStorageAvailable = true;
  var progressionAlerte = '';
  var remappagesValides = Object.keys(ID_REMAPS).every(function (id) {
    return typeof ID_REMAPS[id] === 'string' && !!trouverArret(ID_REMAPS[id]);
  });

  function $(id) {
    return document.getElementById(id);
  }

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function dateKey(d) {
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function dateLong(d) {
    return JOURS[d.getDay()] + ' ' + d.getDate() + ' ' + MOIS[d.getMonth()] + ' ' + d.getFullYear();
  }

  function dateCourte(iso) {
    try {
      var d = new Date(iso + 'T00:00:00');
      var s = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }).format(d);
      return s.replace('.', '');
    } catch (e) {
      return iso;
    }
  }

  function trouverArret(id) {
    for (var i = 0; i < ARRETS.length; i++) {
      if (ARRETS[i].id === id) return ARRETS[i];
    }
    return null;
  }

  function indexDuJour() {
    var now = new Date();
    var cle = pad(now.getMonth() + 1) + '-' + pad(now.getDate());
    var candidats = [];
    for (var i = 0; i < ARRETS.length; i++) {
      if (ARRETS[i].dateISO.slice(5) === cle) candidats.push(i);
    }
    if (candidats.length) return candidats[now.getFullYear() % candidats.length];
    var jour = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    return ((jour % ARRETS.length) + ARRETS.length) % ARRETS.length;
  }

  /* ---------- Progression et gamification ---------- */

  function progressionParDefaut() {
    return { points: 0, serie: 0, meilleureSerie: 0, dernierJour: '', vus: [], quiz: {}, revisions: {}, badges: [] };
  }

  function possedeRemappage(id) {
    return Object.prototype.hasOwnProperty.call(ID_REMAPS, id);
  }

  function migrerId(id) {
    return remappagesValides && possedeRemappage(id) ? ID_REMAPS[id] : id;
  }

  function remapperClesProgression(valeurs) {
    var resultat = Object.create(null);
    Object.keys(valeurs).forEach(function (id) {
      var nouvelId = migrerId(id);
      if (nouvelId === id || !Object.prototype.hasOwnProperty.call(resultat, nouvelId)) {
        resultat[nouvelId] = valeurs[id];
      }
    });
    return resultat;
  }

  function signalerProblemeProgression(message) {
    progressionAlerte = message;
    var status = $('prog-status');
    if (status) {
      status.textContent = message;
      status.setAttribute('data-state', 'warn');
    }
  }

  function chargerProgression() {
    var contenu;
    var cleSource = STORAGE.prog;
    try {
      contenu = localStorage.getItem(STORAGE.prog);
      if (contenu === null) {
        cleSource = LEGACY_PROGRESS_KEY;
        contenu = localStorage.getItem(LEGACY_PROGRESS_KEY);
      }
    } catch (e) {
      progressionStorageAvailable = false;
      signalerProblemeProgression('Impossible de lire la progression enregistrée. Elle n’a pas été modifiée; rechargez la page ou restaurez une sauvegarde.');
      return progressionParDefaut();
    }

    if (contenu === null) {
      progressionStorageSnapshot = null;
      if (!remappagesValides) {
        progressionStorageAvailable = false;
        signalerProblemeProgression('La migration des identifiants de fiches est invalide. Les données enregistrées sont conservées sans modification.');
      }
      return progressionParDefaut();
    }

    var p;
    try {
      p = JSON.parse(contenu);
      if (!p || typeof p !== 'object' || Array.isArray(p)) throw new Error('Format de progression invalide.');
    } catch (e) {
      progressionStorageAvailable = false;
      signalerProblemeProgression('La progression enregistrée est illisible. Elle n’a pas été modifiée; restaurez une sauvegarde valide.');
      return progressionParDefaut();
    }

    progressionStorageSnapshot = cleSource === STORAGE.prog ? contenu : null;
    if (!remappagesValides) {
      progressionStorageAvailable = false;
      signalerProblemeProgression('La migration des identifiants de fiches est invalide. Les données enregistrées sont conservées sans modification.');
    }

    try {
      var d = progressionParDefaut();
      for (var k in d) {
        if (!(k in p)) p[k] = d[k];
      }
      if (!Array.isArray(p.vus)) p.vus = [];
      if (!Array.isArray(p.badges)) p.badges = [];
      if (!p.quiz || typeof p.quiz !== 'object') p.quiz = {};
      if (!p.revisions || typeof p.revisions !== 'object' || Array.isArray(p.revisions)) p.revisions = {};
      if (remappagesValides && Object.keys(ID_REMAPS).length) {
        p.vus = p.vus.map(function (id) {
          return migrerId(id);
        }).filter(function (id, index, vus) {
          return vus.indexOf(id) === index;
        });
        p.quiz = remapperClesProgression(p.quiz);
        p.revisions = remapperClesProgression(p.revisions);
      }
      if (typeof p.points !== 'number' || p.points < 0) p.points = 0;
      return p;
    } catch (e) {
      progressionStorageAvailable = false;
      signalerProblemeProgression('La progression enregistrée ne peut pas être migrée. Elle n’a pas été modifiée; restaurez une sauvegarde valide.');
      return progressionParDefaut();
    }
  }

  function sauverProgression() {
    if (!progressionStorageAvailable) return false;
    var contenu;
    try {
      contenu = JSON.stringify(progression);
      if (localStorage.getItem(STORAGE.prog) !== progressionStorageSnapshot) {
        progressionStorageAvailable = false;
        signalerProblemeProgression('La progression a été modifiée dans une autre version ou un autre onglet. Rechargez la page avant de continuer pour éviter d’écraser ces données.');
        return false;
      }
    } catch (e) {
      progressionStorageAvailable = false;
      signalerProblemeProgression('Impossible de vérifier la progression enregistrée. Aucune donnée n’a été écrasée.');
      return false;
    }
    try {
      localStorage.setItem(STORAGE.prog, contenu);
      progressionStorageSnapshot = contenu;
      return true;
    } catch (e) {
      signalerProblemeProgression('Impossible d’enregistrer la progression. Vérifiez l’espace de stockage disponible.');
      return false;
    }
  }

  function majSerie() {
    var maintenant = new Date();
    var aujourdHui = dateKey(maintenant);
    if (progression.dernierJour === aujourdHui) return;
    var hier = new Date(maintenant.getFullYear(), maintenant.getMonth(), maintenant.getDate() - 1);
    if (progression.dernierJour === dateKey(hier)) progression.serie += 1;
    else progression.serie = 1;
    progression.dernierJour = aujourdHui;
    if (progression.serie > progression.meilleureSerie) progression.meilleureSerie = progression.serie;
  }

  function rangActuel() {
    var rang = RANGS[0];
    var suivant = null;
    for (var i = 0; i < RANGS.length; i++) {
      if (progression.points >= RANGS[i].min) rang = RANGS[i];
      else if (!suivant) suivant = RANGS[i];
    }
    return { rang: rang, suivant: suivant };
  }

  function verifierBadges() {
    var nouveaux = [];
    BADGES.forEach(function (b) {
      if (progression.badges.indexOf(b.id) === -1 && b.test(progression)) {
        progression.badges.push(b.id);
        nouveaux.push(b.nom);
      }
    });
    return nouveaux;
  }

  function marquerVu(a) {
    if (progression.vus.indexOf(a.id) !== -1) return false;
    progression.vus.push(a.id);
    progression.points += POINTS_ARRET;
    return true;
  }

  function majProgression(nouveauxBadges) {
    if (!progression) return;
    var n = progression.vus.length;
    var total = ARRETS.length;
    var pourcent = total ? Math.round((n / total) * 100) : 0;
    var etat = rangActuel();

    $('stat-points').textContent = String(progression.points);
    $('stat-rang').textContent = etat.rang.nom;
    $('stat-serie').textContent = String(progression.serie);
    $('stat-vus').textContent = n + ' / ' + total;

    $('prog-fill').style.width = pourcent + '%';
    var bar = $('prog-bar');
    bar.setAttribute('aria-valuenow', String(n));
    bar.setAttribute('aria-valuemax', String(total));

    if (etat.suivant) {
      $('prog-next').textContent = 'Encore ' + (etat.suivant.min - progression.points) + ' points avant le rang « ' + etat.suivant.nom + ' ».';
    } else {
      $('prog-next').textContent = 'Rang le plus élevé atteint.';
    }

    var status = $('prog-status');
    if (progressionAlerte) {
      status.textContent = progressionAlerte;
      status.setAttribute('data-state', 'warn');
    } else if (nouveauxBadges && nouveauxBadges.length) {
      status.textContent = 'Sceau obtenu : ' + nouveauxBadges.join(', ') + '.';
    } else if (nouveauxBadges) {
      status.textContent = '';
      status.removeAttribute('data-state');
    }

    $('header-score').textContent = progression.points + (progression.points > 1 ? ' points' : ' point');
    $('header-streak').textContent =
      'Série ' + progression.serie + (progression.serie > 1 ? ' jours' : ' jour');

    var sceauAffiche = 'En quête';
    for (var badgeIndex = progression.badges.length - 1; badgeIndex >= 0; badgeIndex--) {
      var badge = BADGES.find(function (item) { return item.id === progression.badges[badgeIndex]; });
      if (badge) {
        sceauAffiche = badge.nom;
        break;
      }
    }
    $('header-seal').textContent = sceauAffiche;

    construireSceaux();
    construireRevisions();

    var items = document.querySelectorAll('.lib-item');
    for (var i = 0; i < items.length; i++) {
      var idx = Number(items[i].getAttribute('data-index'));
      var lu = items[i].querySelector('.lib-lu');
      if (lu) lu.hidden = progression.vus.indexOf(ARRETS[idx].id) === -1;
    }
  }

  function construireSceaux() {
    var list = $('badges-list');
    list.textContent = '';
    BADGES.forEach(function (b) {
      var obtenu = progression.badges.indexOf(b.id) !== -1;
      var li = document.createElement('li');
      li.className = 'sceau' + (obtenu ? ' is-obtenu' : '');

      var mark = document.createElement('span');
      mark.className = 'sceau-mark';
      mark.setAttribute('aria-hidden', 'true');

      var nom = document.createElement('span');
      nom.className = 'sceau-nom';
      nom.textContent = b.nom;

      var cond = document.createElement('span');
      cond.className = 'sceau-cond';
      cond.textContent = obtenu ? 'Sceau obtenu' : b.condition;

      li.appendChild(mark);
      li.appendChild(nom);
      li.appendChild(cond);
      list.appendChild(li);
    });
  }

  var animationCouvertureEnAttente = false;

  function animerCouvertureMobile() {
    if (animationCouvertureEnAttente) return;
    animationCouvertureEnAttente = true;
    window.requestAnimationFrame(function () {
      var section = $('today');
      if (section && window.matchMedia('(max-width: 760px)').matches &&
          !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        var avancement = Math.max(0, Math.min(1, -section.getBoundingClientRect().top / window.innerHeight));
        section.style.setProperty('--hero-y', String(-window.innerHeight * avancement * 0.42) + 'px');
        section.style.setProperty('--hero-scale', String(1 - avancement * 0.08));
        section.style.setProperty('--hero-opacity', String(1 - avancement));
      } else if (section) {
        section.style.removeProperty('--hero-y');
        section.style.removeProperty('--hero-scale');
        section.style.removeProperty('--hero-opacity');
      }
      animationCouvertureEnAttente = false;
    });
  }

  function activerRevelationLecture() {
    if (!('IntersectionObserver' in window) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var blocs = document.querySelectorAll('.today-body > .block');
    document.documentElement.classList.add('scroll-reveal-ready');
    var observer = new IntersectionObserver(function (entries, instance) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          instance.unobserve(entry.target);
        }
      });
      if (!document.querySelector('.scroll-reveal-ready .block:not(.is-visible)')) {
        instance.disconnect();
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });

    blocs.forEach(function (bloc) {
      observer.observe(bloc);
    });
  }

  /* ---------- Affichage de l'arrêt ---------- */

  function afficher(index, enRevision) {
    if (!ARRETS.length) return;
    currentIndex = Math.max(0, Math.min(todayIndex, index));
    modeRevisionQuiz = enRevision === true;
    var a = ARRETS[currentIndex];

    $('today').setAttribute('data-matiere', a.matiereKey);
    $('today-matiere').textContent = a.matiere;
    $('today-eyebrow').textContent = a.court;
    $('today-matiere-mobile').textContent = a.matiere;
    $('today-eyebrow-mobile').textContent = a.court + ' · ' + a.date;
    $('today-date').textContent = a.date;
    $('today-date').dateTime = a.dateISO;
    $('today-title').textContent = a.kind + ' ' + a.nom + (a.numero ? ' · ' + a.numero : '');
    $('today-ref').textContent = a.titre;
    $('today-ref-mobile').textContent = a.titre;
    $('today-faits').textContent = a.faits;
    $('today-probleme').textContent = a.probleme;
    $('today-solution').textContent = a.solution;
    $('today-portee').textContent = a.portee;

    var notions = $('today-notions');
    notions.textContent = '';
    (a.notions || []).forEach(function (n) {
      var dt = document.createElement('dt');
      dt.textContent = n.terme;
      var dd = document.createElement('dd');
      dd.textContent = n.definition;
      notions.appendChild(dt);
      notions.appendChild(dd);
    });

    var src = $('today-source');
    src.href = a.source.url;
    src.textContent = a.source.label;

    $('today-btn').hidden = currentIndex === todayIndex;
    $('prev-btn').disabled = currentIndex === 0;

    var items = document.querySelectorAll('.lib-item');
    for (var i = 0; i < items.length; i++) {
      var actif = Number(items[i].getAttribute('data-index')) === currentIndex;
      items[i].classList.toggle('is-current', actif);
      items[i].setAttribute('aria-current', actif ? 'true' : 'false');
    }

    var nouveaux = [];
    if (progression && marquerVu(a)) {
      nouveaux = verifierBadges();
      sauverProgression();
    }

    rendreQuiz(a);
    majProgression(nouveaux);
    animerCouvertureMobile();
  }

  /* ---------- Quiz ---------- */

  function rendreQuiz(a, message) {
    quizEssais = 0;
    if (!a.quiz) {
      $('quiz-assessment').hidden = true;
      return;
    }
    var q = a.quiz;
    var reussi = !!(progression && progression.quiz[a.id]);

    $('quiz-question').textContent = q.question;
    var box = $('quiz-options');
    box.textContent = '';

    q.options.forEach(function (texte, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'quiz-option';
      b.textContent = texte;
      if (reussi && !modeRevisionQuiz) {
        b.disabled = true;
        if (i === q.bonne) b.classList.add('is-correct');
      } else {
        b.addEventListener('click', function () {
          repondreQuiz(a, i, b);
        });
      }
      box.appendChild(b);
    });

    var feedback = $('quiz-feedback');
    if (reussi) {
      feedback.textContent = (message ? message + ' ' : 'Bonne réponse. ') + q.explication;
      feedback.setAttribute('data-state', 'ok');
    } else {
      feedback.textContent = '';
      feedback.removeAttribute('data-state');
    }

    $('quiz-assessment').hidden = !reussi;
    $('assessment-status').textContent = '';
    var choix = progression && progression.revisions[a.id];
    var boutonsChoix = document.querySelectorAll('[data-revision-choice]');
    for (var j = 0; j < boutonsChoix.length; j++) {
      boutonsChoix[j].setAttribute('aria-pressed', boutonsChoix[j].getAttribute('data-revision-choice') === choix ? 'true' : 'false');
    }
  }

  function repondreQuiz(a, choix, bouton) {
    if (!progression || (progression.quiz[a.id] && !modeRevisionQuiz)) return;
    var feedback = $('quiz-feedback');

    if (choix === a.quiz.bonne) {
      if (progression.quiz[a.id] && modeRevisionQuiz) {
        modeRevisionQuiz = false;
        sauverProgression();
        rendreQuiz(a, 'Bonne réponse. Cette révision ne rapporte pas de points supplémentaires.');
        majProgression();
      } else {
        var pts = quizEssais === 0 ? POINTS_QUIZ : POINTS_QUIZ_REPRISE;
        progression.quiz[a.id] = true;
        progression.points += pts;
        var nouveaux = verifierBadges();
        sauverProgression();
        rendreQuiz(a, 'Bonne réponse. +' + pts + ' points.');
        majProgression(nouveaux);
      }
    } else {
      quizEssais += 1;
      bouton.classList.add('is-wrong');
      bouton.disabled = true;
      progression.revisions[a.id] = 'renforcer';
      sauverProgression();
      majProgression();
      feedback.textContent = 'Ce n’est pas la bonne réponse. Réessayez : cet arrêt a été ajouté à vos révisions.';
      feedback.setAttribute('data-state', 'warn');
    }
  }

  function choisirRevision(a, choix) {
    if (!progression || !a) return;
    progression.revisions[a.id] = choix;
    sauverProgression();
    construireRevisions();

    var boutons = document.querySelectorAll('[data-revision-choice]');
    for (var i = 0; i < boutons.length; i++) {
      boutons[i].setAttribute('aria-pressed', boutons[i].getAttribute('data-revision-choice') === choix ? 'true' : 'false');
    }

    var messages = {
      maitrise: 'Bien noté : cet arrêt est retiré de votre liste de révisions.',
      revoir: 'Bien noté : cet arrêt restera dans votre liste pour une prochaine relecture.',
      renforcer: 'Bien noté : cet arrêt restera dans votre liste d’entraînement.'
    };
    $('assessment-status').textContent = messages[choix];
  }

  function construireRevisions() {
    var list = $('revision-list');
    var empty = $('revision-empty');
    if (!list || !empty) return;
    list.textContent = '';

    var revisions = [];
    ARRETS.forEach(function (a, i) {
      var etat = progression.revisions[a.id];
      if (i <= todayIndex && (etat === 'revoir' || etat === 'renforcer')) {
        revisions.push({ arret: a, index: i, etat: etat });
      }
    });

    $('revision-count').textContent = revisions.length + (revisions.length === 1 ? ' arrêt' : ' arrêts');
    empty.hidden = revisions.length > 0;

    revisions.forEach(function (revision) {
      var li = document.createElement('li');
      li.className = 'revision-item';

      var infos = document.createElement('div');
      infos.className = 'revision-info';

      var titre = document.createElement('span');
      titre.className = 'revision-case-title';
      titre.textContent = revision.arret.titre;

      var meta = document.createElement('span');
      meta.className = 'revision-case-meta';
      meta.textContent = dateCourte(revision.arret.dateISO) + ' · ' + revision.arret.courtShort;

      var statut = document.createElement('span');
      statut.className = 'revision-tag' + (revision.etat === 'renforcer' ? ' is-learning' : '');
      statut.textContent = revision.etat === 'renforcer' ? 'À retravailler' : 'À revoir';

      var bouton = document.createElement('button');
      bouton.type = 'button';
      bouton.className = 'btn btn-ghost revision-open';
      bouton.textContent = 'Revoir l’arrêt';
      bouton.addEventListener('click', function () {
        afficher(revision.index, true);
        $('today').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });

      infos.appendChild(titre);
      infos.appendChild(meta);
      li.appendChild(infos);
      li.appendChild(statut);
      li.appendChild(bouton);
      list.appendChild(li);
    });
  }

  /* ---------- Bibliothèque ---------- */

  function construireBibliotheque() {
    var list = $('library-list');
    list.textContent = '';
    $('library-count').textContent = (todayIndex + 1) + ' arrêts';

    var mois = [];
    var groupes = {};
    ARRETS.forEach(function (a, i) {
      if (i > todayIndex) return;
      var numeroMois = Number(a.dateISO.slice(5, 7)) - 1;
      if (!groupes[numeroMois]) {
        var dateMois = new Date(2000, numeroMois, 1);
        var details = document.createElement('details');
        details.className = 'library-month';

        var summary = document.createElement('summary');
        summary.className = 'month-trigger';
        summary.textContent = new Intl.DateTimeFormat('fr-FR', { month: 'long' }).format(dateMois);

        var count = document.createElement('span');
        count.className = 'month-count';
        summary.appendChild(count);

        var entries = document.createElement('div');
        entries.className = 'month-entries';

        details.appendChild(summary);
        details.appendChild(entries);
        groupes[numeroMois] = { details: details, entries: entries, count: count, total: 0 };
        mois.push(numeroMois);
      }

      var groupe = groupes[numeroMois];
      groupe.total += 1;
      var li = document.createElement('div');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lib-item';
      btn.setAttribute('data-index', String(i));
      btn.setAttribute('aria-label', 'Lire : ' + a.titre + ' (' + a.court + ', ' + a.date + ')');

      var date = document.createElement('span');
      date.className = 'lib-date';
      date.textContent = dateCourte(a.dateISO);

      var titre = document.createElement('span');
      titre.className = 'lib-title';
      titre.textContent = a.titre;

      if (i === todayIndex) {
        var tag = document.createElement('span');
        tag.className = 'lib-today';
        tag.textContent = 'Aujourd’hui';
        titre.appendChild(tag);
      }

      var lu = document.createElement('span');
      lu.className = 'lib-lu';
      lu.textContent = 'Lu';
      lu.hidden = !progression || progression.vus.indexOf(a.id) === -1;
      titre.appendChild(lu);

      var sub = document.createElement('span');
      sub.className = 'lib-sub';
      sub.textContent = a.nom + ' · ' + a.courtShort;
      titre.appendChild(sub);

      var mat = document.createElement('span');
      mat.className = 'lib-matiere';
      mat.textContent = a.matiere;

      btn.appendChild(date);
      btn.appendChild(titre);
      btn.appendChild(mat);

      btn.addEventListener('click', function () {
        afficher(i);
        $('today').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });

      li.appendChild(btn);
      groupe.entries.appendChild(li);
    });

    mois.forEach(function (numeroMois) {
      var groupe = groupes[numeroMois];
      groupe.count.textContent = groupe.total + (groupe.total === 1 ? ' arrêt' : ' arrêts');
      list.appendChild(groupe.details);
    });
  }

  /* ---------- Notification quotidienne ---------- */

  function notifSupportee() {
    return !!(window.JurisprudenceNative && window.JurisprudenceNative.isNative) ||
      'Notification' in window;
  }

  function lireReglage() {
    try {
      return localStorage.getItem(STORAGE.notif) === '1';
    } catch (e) {
      return false;
    }
  }

  function lireHeure() {
    var v;
    try {
      v = localStorage.getItem(STORAGE.heure);
    } catch (e) {
      return '08:00';
    }
    return /^\d{2}:\d{2}$/.test(v || '') ? v : '08:00';
  }

  function statut(texte, etat) {
    var el = $('notif-status');
    el.textContent = texte;
    if (etat) el.setAttribute('data-state', etat);
    else el.removeAttribute('data-state');
  }

  function majInterfaceNotification() {
    var btn = $('notif-toggle');
    var nativeApp = window.JurisprudenceNative && window.JurisprudenceNative.isNative;
    $('notif-time').value = lireHeure();

    if (nativeApp) {
      var activeNative = lireReglage();
      btn.textContent = activeNative ? 'Désactiver la notification' : 'Activer la notification';
      btn.setAttribute('aria-pressed', activeNative ? 'true' : 'false');
      btn.className = activeNative ? 'btn btn-outline' : 'btn btn-solid';
      window.JurisprudenceNative.checkNotificationPermission().then(function (permission) {
        if (permission === 'denied') {
          statut('Notifications bloquées pour cette application. Autorisez-les dans les réglages iOS.', 'warn');
        } else if (activeNative && permission === 'granted') {
          statut('Rappel quotidien activé à ' + lireHeure() + '.', 'ok');
        } else if (activeNative) {
          statut('Le rappel est activé dans l’application, mais la permission système doit être accordée.', 'warn');
        } else {
          statut('Non activée.', '');
        }
      }).catch(function (error) {
        console.error('Impossible de vérifier la permission des notifications locales.', error);
        statut('Impossible de vérifier la permission des notifications.', 'warn');
      });
      return;
    }

    var active = lireReglage() && notifSupportee() && Notification.permission === 'granted';
    btn.textContent = active ? 'Désactiver la notification' : 'Activer la notification';
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    btn.className = active ? 'btn btn-outline' : 'btn btn-solid';

    if (active) {
      statut('Rappel activé à ' + lireHeure() + ' lorsque la page est ouverte.', 'ok');
    } else if (notifSupportee() && Notification.permission === 'denied') {
      statut('Notifications bloquées pour ce site. Autorisez-les dans les réglages du navigateur, puis réessayez.', 'warn');
    } else {
      statut('Non activée.', '');
    }
  }

  function demanderPermission() {
    if (window.JurisprudenceNative && window.JurisprudenceNative.isNative) {
      return window.JurisprudenceNative.requestNotificationPermission();
    }
    if (!notifSupportee()) return Promise.resolve('unsupported');
    if (Notification.permission === 'granted') return Promise.resolve('granted');
    if (Notification.permission === 'denied') return Promise.resolve('denied');
    return Notification.requestPermission().catch(function () {
      return 'denied';
    });
  }

  function envoyerNotification(titre, corps) {
    var options = {
      body: corps,
      lang: 'fr',
      icon: 'icon.svg?v=12',
      badge: 'icon.svg?v=12',
      tag: 'jurisprudence-du-jour'
    };
    try {
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.getRegistration().then(function (reg) {
          if (reg && reg.showNotification) reg.showNotification(titre, options);
          else new Notification(titre, options);
        }).catch(function () {
          try {
            new Notification(titre, options);
          } catch (e) { /* ignoré */ }
        });
      } else {
        new Notification(titre, options);
      }
    } catch (e) { /* ignoré */ }
  }

  function corpsDuJour() {
    var a = ARRETS[todayIndex];
    return a.titre + ' — ' + a.courtShort + ', ' + a.date;
  }

  function verifierEnvoi() {
    if (window.JurisprudenceNative && window.JurisprudenceNative.isNative) return;
    if (!lireReglage() || !notifSupportee() || Notification.permission !== 'granted') return;
    var maintenant = new Date();
    var parties = lireHeure().split(':').map(Number);
    var heureEnvoi = new Date(
      maintenant.getFullYear(),
      maintenant.getMonth(),
      maintenant.getDate(),
      parties[0],
      parties[1],
      0,
      0
    );
    if (maintenant < heureEnvoi) return;
    if (localStorage.getItem(STORAGE.last) === dateKey(maintenant)) return;

    envoyerNotification('Jurisprudence du jour', corpsDuJour());
    localStorage.setItem(STORAGE.last, dateKey(maintenant));
  }

  function brancherNotifications() {
    var nativeApp = window.JurisprudenceNative && window.JurisprudenceNative.isNative;
    if (nativeApp) {
      $('notif-toggle').addEventListener('click', function () {
        var active = lireReglage();
        if (active) {
          window.JurisprudenceNative.cancelDailyReminder().then(function () {
            localStorage.setItem(STORAGE.notif, '0');
            majInterfaceNotification();
            statut('Rappel quotidien désactivé.', '');
          }).catch(function (error) {
            console.error('Impossible de désactiver le rappel quotidien.', error);
            statut('Impossible de désactiver le rappel quotidien.', 'warn');
          });
          return;
        }

        demanderPermission().then(function (permission) {
          if (permission === 'granted') {
            return window.JurisprudenceNative.scheduleDailyReminder(lireHeure()).then(function () {
              localStorage.setItem(STORAGE.notif, '1');
              majInterfaceNotification();
            });
          }
          localStorage.setItem(STORAGE.notif, '0');
          majInterfaceNotification();
          if (permission === 'denied') {
            statut('Autorisez les notifications dans les réglages iOS pour activer le rappel.', 'warn');
          }
        }).catch(function (error) {
          console.error('Impossible de planifier le rappel quotidien.', error);
          statut('Impossible de planifier le rappel quotidien.', 'warn');
        });
      });

      $('notif-test').addEventListener('click', function () {
        demanderPermission().then(function (permission) {
          if (permission !== 'granted') {
            majInterfaceNotification();
            if (permission === 'denied') {
              statut('Autorisez les notifications dans les réglages iOS pour essayer le rappel.', 'warn');
            }
            return;
          }
          return window.JurisprudenceNative.scheduleTestReminder().then(function () {
            statut('Rappel de test planifié dans quelques secondes.', 'ok');
          });
        }).catch(function (error) {
          console.error('Impossible de planifier le rappel de test.', error);
          statut('Impossible de planifier le rappel de test.', 'warn');
        });
      });

      $('notif-time').addEventListener('change', function (e) {
        var v = /^\d{2}:\d{2}$/.test(e.target.value) ? e.target.value : '08:00';
        localStorage.setItem(STORAGE.heure, v);
        if (!lireReglage()) {
          majInterfaceNotification();
          return;
        }
        window.JurisprudenceNative.scheduleDailyReminder(v).then(function () {
          majInterfaceNotification();
        }).catch(function (error) {
          console.error('Impossible de replanifier le rappel quotidien.', error);
          statut('L’heure a été enregistrée, mais le rappel n’a pas pu être replanifié.', 'warn');
        });
      });
      return;
    }

    $('notif-toggle').addEventListener('click', function () {
      var active = lireReglage() && notifSupportee() && Notification.permission === 'granted';

      if (active) {
        localStorage.setItem(STORAGE.notif, '0');
        majInterfaceNotification();
        statut('Notification désactivée.', '');
        return;
      }

      demanderPermission().then(function (perm) {
        if (perm === 'granted') {
          localStorage.setItem(STORAGE.notif, '1');
          majInterfaceNotification();
          verifierEnvoi();
        } else if (perm === 'unsupported') {
          statut('Ce navigateur ne prend pas en charge les notifications.', 'warn');
        } else {
          localStorage.setItem(STORAGE.notif, '0');
          majInterfaceNotification();
        }
      });
    });

    $('notif-test').addEventListener('click', function () {
      demanderPermission().then(function (perm) {
        if (perm === 'granted') {
          envoyerNotification('Jurisprudence du jour', corpsDuJour());
          statut('Notification de test envoyée.', 'ok');
        } else if (perm === 'unsupported') {
          statut('Ce navigateur ne prend pas en charge les notifications.', 'warn');
        } else {
          majInterfaceNotification();
        }
      });
    });

    $('notif-time').addEventListener('change', function (e) {
      var v = /^\d{2}:\d{2}$/.test(e.target.value) ? e.target.value : '08:00';
      localStorage.setItem(STORAGE.heure, v);
      majInterfaceNotification();
      verifierEnvoi();
    });
  }

  function progressionExportable() {
    return {
      format: 'jurisprudence-du-jour-progression',
      version: 1,
      exportedAt: new Date().toISOString(),
      progression: progression
    };
  }

  function transfertStatut(texte, etat) {
    var element = $('progress-transfer-status');
    element.textContent = texte;
    if (etat) element.setAttribute('data-state', etat);
    else element.removeAttribute('data-state');
  }

  function exporterProgression() {
    var contenu = JSON.stringify(progressionExportable(), null, 2);
    $('progress-import-text').value = contenu;
    var nativeApp = window.JurisprudenceNative && window.JurisprudenceNative.isNative;
    if (nativeApp) {
      window.JurisprudenceNative.shareProgress(contenu).then(function () {
        transfertStatut('Sauvegarde prête à être enregistrée ou envoyée avec la feuille de partage.', 'ok');
      }).catch(function (error) {
        console.error('Impossible de partager la sauvegarde de progression.', error);
        transfertStatut('Impossible de partager la sauvegarde.', 'warn');
      });
      return;
    }

    var blob = new Blob([contenu], { type: 'application/json' });
    var lien = document.createElement('a');
    var url = URL.createObjectURL(blob);
    lien.href = url;
    lien.download = 'jurisprudence-du-jour-progression.json';
    lien.click();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    transfertStatut('Sauvegarde téléchargée sur cet appareil.', 'ok');
  }

  function idConnu(id) {
    return !!trouverArret(id) || (remappagesValides && possedeRemappage(id));
  }

  function progressionImportable(valeur) {
    if (!valeur || valeur.format !== 'jurisprudence-du-jour-progression' ||
        valeur.version !== 1 || !valeur.progression || typeof valeur.progression !== 'object') {
      throw new Error('Le fichier n’est pas une sauvegarde de Jurisprudence du jour.');
    }

    var p = valeur.progression;
    var champsProgression = ['points', 'serie', 'meilleureSerie', 'dernierJour', 'vus', 'quiz', 'revisions', 'badges'];
    if (Object.keys(p).some(function (cle) { return champsProgression.indexOf(cle) === -1; })) {
      throw new Error('La sauvegarde contient des champs de progression inconnus.');
    }
    var integer = function (number) { return Number.isSafeInteger(number) && number >= 0; };
    var dateValide = function (date) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
      var parsed = new Date(date + 'T00:00:00Z');
      return !isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
    };
    if (!integer(p.points) ||
        !integer(p.serie) ||
        !integer(p.meilleureSerie) ||
        p.meilleureSerie < p.serie ||
        typeof p.dernierJour !== 'string' ||
        (p.dernierJour && !dateValide(p.dernierJour)) ||
        !Array.isArray(p.vus) ||
        p.vus.length > ARRETS.length ||
        !p.quiz || typeof p.quiz !== 'object' || Array.isArray(p.quiz) ||
        Object.keys(p.quiz).length > ARRETS.length ||
        !p.revisions || typeof p.revisions !== 'object' || Array.isArray(p.revisions) ||
        Object.keys(p.revisions).length > ARRETS.length ||
        !Array.isArray(p.badges) ||
        p.badges.length > BADGES.length) {
      throw new Error('La progression contenue dans le fichier est invalide.');
    }

    var vus = p.vus.map(function (id) {
      if (typeof id !== 'string' || !idConnu(id)) throw new Error('La sauvegarde contient un identifiant d’arrêt inconnu.');
      return migrerId(id);
    }).filter(function (id, index, ids) { return ids.indexOf(id) === index; });

    var quiz = Object.create(null);
    Object.keys(p.quiz).forEach(function (id) {
      if (!idConnu(id) || p.quiz[id] !== true) throw new Error('La sauvegarde contient une réponse de quiz invalide.');
      quiz[migrerId(id)] = true;
    });

    var revisions = Object.create(null);
    Object.keys(p.revisions).forEach(function (id) {
      if (!idConnu(id) ||
          ['maitrise', 'revoir', 'renforcer'].indexOf(p.revisions[id]) === -1) {
        throw new Error('La sauvegarde contient une révision invalide.');
      }
      revisions[migrerId(id)] = p.revisions[id];
    });

    var badgesConnus = BADGES.map(function (badge) { return badge.id; });
    var badges = p.badges.filter(function (id, index, liste) {
      if (typeof id !== 'string' || badgesConnus.indexOf(id) === -1) {
        throw new Error('La sauvegarde contient un sceau inconnu.');
      }
      return liste.indexOf(id) === index;
    });

    return {
      points: p.points,
      serie: p.serie,
      meilleureSerie: p.meilleureSerie,
      dernierJour: p.dernierJour,
      vus: vus,
      quiz: quiz,
      revisions: revisions,
      badges: badges
    };
  }

  function importerProgressionTexte(text) {
    try {
      var sauvegarde;
      try {
        sauvegarde = JSON.parse(text);
      } catch (error) {
        throw new Error('Le fichier JSON est invalide.');
      }
      var progressionRestauree = progressionImportable(sauvegarde);
      if (!window.confirm('Cette opération remplacera la progression de cet appareil. Continuer ?')) return;
      var contenu = JSON.stringify(progressionRestauree);
      localStorage.setItem(STORAGE.prog, contenu);
      progressionStorageSnapshot = contenu;
      progressionStorageAvailable = true;
      progressionAlerte = '';
      transfertStatut('Progression restaurée.', 'ok');
      window.location.reload();
    } catch (error) {
      console.error('Impossible d’importer la sauvegarde de progression.', error);
      transfertStatut(error.message || 'Impossible d’importer cette sauvegarde.', 'warn');
    }
  }

  function importerProgression(file) {
    if (!file) return;
    if (file.size > 100 * 1024) {
      transfertStatut('Le fichier dépasse la taille maximale de 100 Ko.', 'warn');
      return;
    }
    file.text().then(importerProgressionTexte).catch(function (error) {
      console.error('Impossible de lire le fichier de sauvegarde.', error);
      transfertStatut('Impossible de lire le fichier de sauvegarde.', 'warn');
    });
  }

  function brancherTransfertProgression() {
    $('progress-export').addEventListener('click', exporterProgression);
    $('progress-import-file-trigger').addEventListener('click', function () {
      $('progress-import-file').click();
    });
    $('progress-import-text-button').addEventListener('click', function () {
      var text = $('progress-import-text').value;
      if (text.length > 100 * 1024) {
        transfertStatut('Le contenu dépasse la taille maximale de 100 Ko.', 'warn');
        return;
      }
      importerProgressionTexte(text);
    });
    $('progress-import-file').addEventListener('change', function (event) {
      importerProgression(event.target.files[0]);
      event.target.value = '';
    });
  }

  function brancherLiensExternes() {
    if (!window.JurisprudenceNative || !window.JurisprudenceNative.isNative) return;
    document.addEventListener('click', function (event) {
      var lien = event.target.closest('a[target="_blank"]');
      if (!lien || !lien.href) return;
      event.preventDefault();
      window.JurisprudenceNative.openExternal(lien.href).catch(function (error) {
        console.error('Impossible d’ouvrir le lien externe.', error);
      });
    });
  }

  /* ---------- Démarrage ---------- */

  function init() {
    if (!ARRETS.length) return;

    todayIndex = indexDuJour();
    currentIndex = todayIndex;

    progression = chargerProgression();
    majSerie();
    var nouveaux = verifierBadges();
    sauverProgression();

    $('header-date').textContent = dateLong(new Date());

    activerRevelationLecture();
    construireBibliotheque();
    afficher(todayIndex);

    $('prev-btn').addEventListener('click', function () {
      afficher(currentIndex - 1);
    });
    $('today-btn').addEventListener('click', function () {
      afficher(todayIndex);
    });
    window.addEventListener('scroll', animerCouvertureMobile, { passive: true });
    window.addEventListener('resize', animerCouvertureMobile);
    var choixRevision = document.querySelectorAll('[data-revision-choice]');
    for (var i = 0; i < choixRevision.length; i++) {
      choixRevision[i].addEventListener('click', function () {
        choisirRevision(ARRETS[currentIndex], this.getAttribute('data-revision-choice'));
      });
    }

    majProgression(nouveaux);
    majInterfaceNotification();
    brancherNotifications();
    brancherTransfertProgression();
    brancherLiensExternes();

    if (!window.JurisprudenceNative || !window.JurisprudenceNative.isNative) {
      setInterval(verifierEnvoi, 30000);
    }
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) {
        verifierEnvoi();
        if (window.JurisprudenceNative && window.JurisprudenceNative.isNative) {
          majInterfaceNotification();
        }
      }
    });
    if (!window.JurisprudenceNative || !window.JurisprudenceNative.isNative) {
      setTimeout(verifierEnvoi, 1500);
    }

    if ((!window.JurisprudenceNative || !window.JurisprudenceNative.isNative) &&
        'serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js').catch(function (error) {
        console.error('Impossible d’enregistrer le service worker.', error);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
