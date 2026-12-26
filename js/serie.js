/* serie.js — le déroulement commun aux jeux : une série courte, une situation
   à la fois, une vraie fin.

   Un jeu fournit à Serie.creer :
     tirer(derniers, premiere)   la liste de ce qu'on va jouer
     commencer(quoi)             pose la situation dans vues.jeu
     bandes()                    les petites BD de ce qui vient d'être joué
     touche(e)                   le clavier pendant le jeu
     motFin, finir(bandes)       facultatifs : l'annonce et la lecture de « Fini »
     autreChose()                ce qu'ouvre « Autre chose »
     mot                         facultatif : « Scène 1 sur 3 », ou un autre mot

   Rien n'avance seul, et rien de ce qui se passe ici n'est enregistré. */
(function (global) {
  'use strict';

  const TRACES = {
    /* Les trois jeux : une bulle, un livre, un œil. */
    scenes: 'M5 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M8 10h.01 M12 10h.01 M16 10h.01',
    histoires: 'M12 6.500C10 4.500 7 4 3 4v14c4 0 7 .5 9 2.500 2-2 5-2.500 9-2.500V4c-4 0-7 .5-9 2.500z M12 6.500v14',
    indices: 'M2 12c5-8.500 15-8.500 20 0-5 8.500-15 8.500-20 0z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
    themes: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
    niveau: 'M5 20v-5 M12 20V10 M19 20V4',
    personnages: 'M12 8a3.500 3.500 0 1 1-7 0 3.500 3.500 0 0 1 7 0 M2 20c0-8 13-8 13 0 M15 4.800a3.500 3.500 0 0 1 0 6.400 M17.500 14c3 .8 4.500 3 4.500 6',
    ecouter: 'M4 9.5h3.5L12 6v12l-4.5-3.5H4z M15.5 9.5a3.6 3.6 0 0 1 0 5 M18.3 6.8a7.4 7.4 0 0 1 0 10.4',
    indice: 'M9 18h6 M10 21h4 M8.500 15C3 11 5.500 3 12 3s9 8 3.500 12v0h-7z',
    suivant: 'M4 12h15 M13 6l6 6-6 6',
    retour: 'M20 12H5 M11 6l-6 6 6 6',
    coche: 'M5 12.500l4.500 4.500L19 7',
    /* Les mêmes que dans Read'On. */
    ajouter: 'M12 5v14M5 12h14',
    crayon: 'M4 20l1.2-4.8L16.3 4.1a2 2 0 0 1 2.8 0l.8.8a2 2 0 0 1 0 2.8L8.8 18.8z M13.8 6.6l3.6 3.6',
    conserver: 'M4 12l5 5L20 6',
    effacer: 'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
    chercher: 'M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0 M15.3 15.3 21 21',
    photo: 'M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
    fermer: 'M6 6l12 12M18 6 6 18',
    cadenas: 'M5 11h14v9.5H5z M8 11V7.8a4 4 0 0 1 8 0V11',
    main: 'M9 13V5a2 2 0 0 1 4 0v6l5 1.4a2.300 2.300 0 0 1 1.700 2.600l-.700 4.500a2 2 0 0 1-2 1.500h-4a4 4 0 0 1-3.200-1.600L5 15.500a1.800 1.800 0 0 1 2.700-2.300z',
    monter: 'M12 19V5 M6 11l6-6 6 6',
    descendre: 'M12 5v14 M6 13l6 6 6-6',
    copier: 'M8 8h12v12H8z M16 8V4H4v12h4',
    imprimer: 'M7 9V3h10v6 M7 17H4V9h16v8h-3 M7 14h10v7H7z'
  };

  function el(nom, classe, texte) {
    const e = document.createElement(nom);
    if (classe) e.className = classe;
    if (texte !== undefined) e.textContent = texte;
    return e;
  }

  function icone(nom) {
    return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="' + TRACES[nom] + '"/></svg>';
  }

  function bouton(texte, trace, action, classe) {
    const b = el('button', 'bt' + (classe ? ' ' + classe : ''));
    b.type = 'button';
    if (trace) b.innerHTML = icone(trace);
    b.append(el('span', '', texte));
    b.addEventListener('click', action);
    return b;
  }

  function melanger(liste) {
    const l = liste.slice();
    for (let i = l.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [l[i], l[j]] = [l[j], l[i]];
    }
    return l;
  }

  /* La réponse A n'est jamais à la même place plus de deux fois de suite,
     sinon on apprend la place. */
  const places = [];
  function tirerPlace(n) {
    const [a, b] = places.slice(-2);
    let libres = Array.from({ length: n }, (_, i) => i);
    if (n > 1 && a !== undefined && a === b) libres = libres.filter(i => i !== a);
    const place = libres[Math.floor(Math.random() * libres.length)];
    places.push(place);
    if (places.length > 2) places.shift();
    return place;
  }

  function annoncer(texte) {
    const zone = document.getElementById('annonce');
    zone.textContent = '';
    setTimeout(() => { zone.textContent = texte; }, 60);
  }

  /* ---- Lire plusieurs phrases à la suite, en entourant ce qu'on lit ----
     phrases : [[texte, élément], …] */
  const Lecture = {
    jeton: 0,
    arreter() {
      Lecture.jeton++;
      document.querySelectorAll('.lue').forEach(e => e.classList.remove('lue'));
      Voix.taire();
    },
    lire(phrases) {
      Lecture.arreter();
      if (!Voix.possible()) return;
      const j = Lecture.jeton;
      const suite = i => {
        if (j !== Lecture.jeton) return;
        if (i) { const avant = phrases[i - 1][1]; if (avant) avant.classList.remove('lue'); }
        if (i >= phrases.length) return;
        const [texte, element] = phrases[i];
        if (element) { element.classList.add('lue'); if (i) element.scrollIntoView({ block: 'nearest' }); }
        Voix.dire(texte.replace(/\u00a0/g, ' '), false, () => suite(i + 1));
      };
      suite(0);
    }
  };

  /* Ça va : les deux notes d'abord, puis la lecture, jamais l'une sur
     l'autre. Les mêmes notes que dans Read'On. */
  function sonner(lire) {
    Lecture.arreter();
    if (Reglages.valeurs.son !== 'oui' || Reglages.valeurs.tinte !== 'oui') { lire(); return; }
    Reperes.tinter();
    const j = Lecture.jeton;
    setTimeout(() => { if (j === Lecture.jeton) lire(); }, 480);
  }

  const parle = () => Reglages.valeurs.voix === 'auto' && Voix.possible();

  /* À l'ouverture, les navigateurs refusent de parler avant un geste. La phrase
     est donc dite au premier toucher, sauf s'il vise une commande. valable() :
     ce qu'on allait lire est toujours à l'écran. */
  function parler(phrases, valable) {
    if (global.navigator.userActivation?.hasBeenActive !== false) {
      /* Les voix de l'appareil arrivent parfois un peu après la page. */
      Voix.attente.then(() => { if (valable() && parle()) Lecture.lire(phrases); });
      return;
    }
    document.addEventListener('click', e => {
      if (valable() && parle() && !e.target.closest('button, a, dialog')) Lecture.lire(phrases);
    }, { once: true });
  }

  /* ---- Une petite BD : des cases avec leur phrase, à relire et à écouter ----
     b : { titre, cases: [{ image, texte, voix }], fin } */
  function bande(b) {
    const boite = el('section', 'bande'), tete = el('div', 'bande-tete'), cases = el('div', 'bande-cases');
    tete.append(el('h3', '', b.titre));
    const figures = b.cases.map(c => {
      const f = el('figure', 'petite-case' + (c.image ? '' : ' sans-image'));
      f.append(...[c.image].filter(Boolean), el('figcaption', '', c.texte));
      cases.append(f);
      return f;
    });
    cases.dataset.n = b.cases.length;
    const fin = b.fin && el('p', 'bande-fin');
    if (fin) { fin.innerHTML = icone('coche'); fin.append(el('span', '', b.fin)); }
    const phrases = () => b.cases.map((c, i) => [c.voix || c.texte, figures[i]]).concat(fin ? [[b.fin, fin]] : []);
    const ecoute = bouton('Écouter', 'ecouter', () => Lecture.lire(phrases()));
    ecoute.classList.add('voix-seule');
    ecoute.setAttribute('aria-label', 'Écouter : ' + b.titre);
    tete.append(ecoute);
    boite.append(tete, cases, ...(fin ? [fin] : []));
    boite.phrases = phrases;
    return boite;
  }

  function creer(hote, jeu) {
    let plan = [], rang = 0, vue = '', bandes = [], derniers = [];

    hote.textContent = '';
    const vues = {};
    for (const nom of ['modele', 'jeu', 'fini']) {
      vues[nom] = el('section', 'vue vue-' + nom);
      vues[nom].hidden = true;
      vues[nom].tabIndex = -1;
      hote.append(vues[nom]);
    }
    const ronds = el('div', 'ronds');
    ronds.setAttribute('role', 'img');

    function montrer(nom) {
      vue = nom;
      for (const v in vues) vues[v].hidden = v !== nom;
      vues[nom].scrollTop = 0;
      const sur = document.activeElement;
      if (sur === document.body || hote.contains(sur)) vues[nom].focus({ preventScroll: true });
    }

    function majRonds(finie) {
      ronds.textContent = '';
      plan.forEach((p, i) => ronds.append(el('i', i < rang || (i === rang && finie) ? 'fait' : i === rang ? 'ici' : '')));
      ronds.setAttribute('aria-label', (jeu.mot || 'Scène') + ' ' + (rang + 1) + ' sur ' + plan.length);
    }

    function nouvelle(options = {}) {
      Lecture.arreter();
      plan = jeu.tirer(derniers, options);
      derniers = derniers.concat(plan).slice(-3);
      rang = 0; bandes = [];
      aller();
    }

    function aller() { majRonds(false); jeu.commencer(plan[rang]); }

    function avancer() {
      Lecture.arreter();
      bandes.push(...jeu.bandes());
      if (rang + 1 < plan.length) { rang++; aller(); } else fini();
    }

    /* ---- « Fini » : les mêmes mots et les mêmes dessins que dans Read'On ---- */
    function fini(muet) {
      const v = vues.fini, titre = el('h2', 'titre-fini'), actions = el('div', 'actions');
      Images.poser(5358, titre);
      titre.append(el('span', '', 'Fini'));
      [['Encore', 37163, () => nouvelle()], ['Autre chose', 17054, () => jeu.autreChose()]].forEach(([nom, p, f]) => {
        const b = bouton(nom, '', f, 'grand');
        b.prepend(Images.poser(p, b));
        actions.append(b);
      });
      v.textContent = '';
      const petites = bandes.map(b => bande(b()));
      v.append(titre, ...petites, actions);
      montrer('fini');
      if (muet) return;
      annoncer(jeu.motFin || 'Fini.');
      if (jeu.finir) jeu.finir(petites);
    }

    return {
      vues, ronds, montrer, nouvelle, avancer, majRonds,
      enCours: () => vue,
      /* Une apparence ou un nom a changé : les BD se redessinent sur place. */
      redessiner() { if (vue === 'fini') { const y = vues.fini.scrollTop; fini(true); vues.fini.scrollTop = y; } }
    };
  }

  global.Serie = { creer, bande, el, icone, bouton, melanger, tirerPlace, annoncer, parle, parler, sonner, Lecture };
  global.Jeux = {};
})(window);
