/* reglages.js — les réglages, et les derniers choix.

   Deux clés : « reglages », ce qu'on règle une fois, et « choix », le thème et
   les niveaux qu'on retrouve en revenant. Tout ce qui est relu passe par une
   liste de valeurs permises. */
(function (global) {
  'use strict';

  const $ = id => document.getElementById(id);

  /* La première valeur est celle par défaut. */
  const PERMIS = {
    son: ['oui', 'non'],        /* le haut-parleur de l'en-tête : il coupe tout */
    tinte: ['oui', 'non'],      /* les deux notes quand ça va */
    voix: ['auto', 'demande', 'coupee'],
    debit: ['normal', 'pose'],
    moi: Theatre.apparences.map(String),
    proche: Object.keys(Theatre.PROCHES),
    longueur: ['3', '1', '5'],
    geste: ['oui', 'non'],      /* la main, au début de « Histoires » */
    ouverture: ['menu', 'jeu'],
    confort: ['oui', 'non'],
    theme: ['appareil', 'clair', 'sombre']
  };
  const reglages = {}, choix = {};
  let changement = () => {}, haut = null, verrou = null;

  const parmi = (v, permis) => permis.includes(v) ? v : permis[0];

  /* Un prénom : du texte simple, sur une ligne, pas plus long qu'un prénom. */
  const propre = t => typeof t === 'string' ? t.replace(/\s+/g, ' ').trim().slice(0, 24) : '';

  function definirPrenom(qui, nom) {
    reglages.prenoms[qui] = propre(nom);
    Memoire.ecrire('reglages', reglages);
    appliquer();
  }

  function charger() {
    const r = Memoire.lire('reglages');
    for (const cle in PERMIS) reglages[cle] = parmi(r[cle], PERMIS[cle]);
    reglages.voixLocale = typeof r.voixLocale === 'string' ? r.voixLocale : '';
    const noms = r.prenoms && typeof r.prenoms === 'object' ? r.prenoms : {};
    reglages.prenoms = {};
    for (const qui in Scenes.PERSONNES) reglages.prenoms[qui] = propre(noms[qui]);

    relireChoix(Memoire.lire('choix'));
    appliquer();
  }

  /* Refait aussi quand « Mes scènes » apparaît ou disparaît des thèmes. */
  function relireChoix(c) {
    const niveaux = c.niveaux && typeof c.niveaux === 'object' ? c.niveaux : {};
    choix.jeu = parmi(c.jeu, ['scenes', 'histoires', 'indices']);
    /* Les thèmes masqués. Il en reste toujours au moins un d'affiché. */
    const ids = Scenes.THEMES.map(t => t.id);
    choix.masques = ids.filter(id => Array.isArray(c.masques) && c.masques.includes(id));
    if (choix.masques.length === ids.length) choix.masques = [];
    choix.theme = parmi(c.theme, themes().map(t => t.id));
    choix.niveaux = { scenes: parmi(niveaux.scenes, [1, 2, 3, 4]), histoires: parmi(niveaux.histoires, [1, 2, 3, 4]), indices: parmi(niveaux.indices, [1, 2, 3, 4]) };
  }

  function themes() { return Scenes.THEMES.filter(t => !choix.masques.includes(t.id)); }

  function garderChoix() { Memoire.ecrire('choix', choix); }

  function themeActuel() {
    if (reglages.theme !== 'appareil') return reglages.theme;
    return global.matchMedia('(prefers-color-scheme: light)').matches ? 'clair' : 'sombre';
  }

  function appliquer() {
    const page = document.documentElement;
    if (reglages.theme === 'appareil') delete page.dataset.theme;
    else page.dataset.theme = reglages.theme;
    page.dataset.confort = reglages.confort;
    Theatre.etat.moi = Number(reglages.moi);
    Theatre.etat.proche = reglages.proche;
    Theatre.etat.prenoms = reglages.prenoms;
    Voix.couper(reglages.son === 'non' || reglages.voix === 'coupee');
    if (haut) haut.maj();
    Voix.configurer(reglages.voixLocale, reglages.debit);
    majTheme();
    majVoix();
  }

  /* Sans voix, les boutons « Écouter » s'en vont : tout est écrit et dessiné. */
  function majVoix() { document.documentElement.dataset.voix = Voix.possible() ? 'oui' : 'non'; }

  function majTheme() {
    const clair = themeActuel() === 'clair';
    document.querySelector('meta[name="theme-color"]').content = clair ? '#FFFFFF' : '#2B3847';
    $('icone-soleil').toggleAttribute('hidden', clair);
    $('icone-lune').toggleAttribute('hidden', !clair);
    $('btn-theme').setAttribute('aria-label', clair ? 'Passer en thème sombre' : 'Passer en thème clair');
  }

  function definir(cle, valeur) {
    reglages[cle] = cle === 'voixLocale' ? valeur : parmi(valeur, PERMIS[cle]);
    Memoire.ecrire('reglages', reglages);
    appliquer();
    remplir();
    changement(cle);
  }

  function segment(nom, valeur, contenu, dire) {
    const l = document.createElement('label'), i = document.createElement('input'), s = document.createElement('span');
    i.type = 'radio'; i.name = nom; i.value = valeur;
    if (dire) i.setAttribute('aria-label', dire);
    s.append(...contenu);
    l.append(i, s);
    return l;
  }

  /* Les visages à choisir, ici et dans « Mes personnes ». */
  function visagesMoi(zone) {
    Theatre.apparences.forEach(i => {
      const garde = Theatre.etat.moi;
      Theatre.etat.moi = i;
      zone.append(segment('moi', String(i), [Theatre.buste('moi')], 'Apparence ' + (i + 1)));
      Theatre.etat.moi = garde;
    });
  }
  function visagesProche(zone) {
    for (const cle in Theatre.PROCHES) {
      const nom = Theatre.PROCHES[cle].nom;
      zone.append(segment('proche', cle, [Theatre.buste(cle), nom[0].toUpperCase() + nom.slice(1)]));
    }
  }

  function preparer() { visagesMoi($('choix-moi')); visagesProche($('choix-proche')); }

  function remplir() {
    document.querySelectorAll('#panneau-reglages input[type=radio]').forEach(i => {
      i.checked = reglages[i.name] === i.value;
    });
    const options = Voix.liste(), menu = $('voix-locale');
    menu.options.length = 0;
    if (options.length) {
      menu.add(new Option('Automatique · ' + options[0].nom, ''));
      options.forEach(v => menu.add(new Option(v.nom, v.id)));
      menu.value = reglages.voixLocale;
      if (menu.selectedIndex < 0) menu.selectedIndex = 0;
    }
    $('options-voix').hidden = !options.length;
    $('voix-absente').hidden = !!options.length;
    $('diagnostic-voix').textContent = Voix.diagnostic();
  }

  function confirmer(oui) {
    $('confirmation').hidden = !oui;
    $('btn-effacer').hidden = oui;
  }

  function ouvrir() {
    remplir();
    confirmer(false);
    $('efface').hidden = true;
    $('panneau-reglages').showModal();
  }

  function brancher(quand) {
    changement = quand;
    haut = Reperes.son({ coupe: () => reglages.son === 'non', changer: oui => definir('son', oui ? 'non' : 'oui') });
    verrou = Reperes.verrou({ bouton: $('btn-reglages'), cle: 'meeton.verrou' });
    preparer();
    const panneau = $('panneau-reglages');
    panneau.addEventListener('change', e => {
      if (e.target.name) definir(e.target.name, e.target.value);
    });
    $('btn-tester').addEventListener('click', () => {
      Voix.dire('Bonjour. Je lis les scènes avec cette voix.', true);
      setTimeout(() => { $('diagnostic-voix').textContent = Voix.diagnostic(); }, 1500);
    });
    panneau.addEventListener('close', () => Voix.taire());

    $('btn-effacer').addEventListener('click', () => { confirmer(true); $('btn-effacer-non').focus(); });
    $('btn-effacer-non').addEventListener('click', () => { confirmer(false); $('btn-effacer').focus(); });
    $('btn-effacer-oui').addEventListener('click', () => {
      Memoire.toutOublier();
      charger();
      remplir();
      confirmer(false);
      $('efface').hidden = false;
      $('btn-effacer').focus();
      changement('tout');
    });

    $('btn-theme').addEventListener('click', () => definir('theme', themeActuel() === 'clair' ? 'sombre' : 'clair'));
    global.matchMedia('(prefers-color-scheme: light)').addEventListener('change', majTheme);
    Voix.auChangement(() => { majVoix(); if (panneau.open) remplir(); });
  }

  /* Verrouillé, rien dans le jeu ne doit mener aux choix. */
  const verrouille = () => !!verrou && verrou.ferme();

  global.Reglages = { verrouille, charger, brancher, ouvrir, garderChoix, verifierChoix: () => { relireChoix({ ...choix }); garderChoix(); }, themes, definir, definirPrenom, visagesMoi, visagesProche, choix, valeurs: reglages };
})(window);
