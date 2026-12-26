/* app.js — l'en-tête, les commandes communes et le choix du jeu.

   Un nouveau jeu se déclare dans Jeux.<clé> et s'ajoute à index.html : le
   sélecteur apparaît de lui-même dès qu'il y en a deux. */
(function (global) {
  'use strict';

  const $ = id => document.getElementById(id);
  const { el, icone } = Serie;
  const ORDRE = ['scenes', 'histoires', 'indices'].filter(c => Jeux[c]);
  const NIVEAUX = ['Avec modèle', 'Avec aide', 'Sans aide', 'Difficile'];
  /* attend : le niveau a changé dans « Choisir », à appliquer en fermant. */
  let cle = '', instance = null, premiere = false, attend = false;

  function choisirJeu(nouveau, options) {
    if (instance) instance.arreter();
    cle = nouveau;
    Reglages.choix.jeu = cle;
    $('scene').dataset.jeu = cle;
    instance = Jeux[cle].creer($('scene'), { autreChose: () => (Reglages.verrouille() ? Menu.montrer : ouvrirChoix)() });
    document.querySelectorAll('.jeu').forEach(b => b.setAttribute('aria-pressed', b.dataset.cle === cle));
    majCommandes();
    instance.nouvelle(options);
  }

  /* Une carte du menu. Le même jeu reprend là où on l'a laissé : toucher le
     logo par erreur ne fait rien perdre. Une série finie recommence. */
  function entrer(c) {
    Menu.fermer();
    const vue = $('scene').querySelector('.vue:not([hidden])');
    if (c === cle && vue && !vue.matches('.vue-fini')) { vue.focus({ preventScroll: true }); return; }
    if (document.activeElement) document.activeElement.blur();
    choisirJeu(c, { premiere });
    premiere = false;
    Reglages.garderChoix();
  }

  function selecteur() {
    $('jeux').hidden = ORDRE.length < 2;
    ORDRE.forEach(c => {
      const b = Serie.bouton(Jeux[c].nom, c, () => { if (c !== cle) { choisirJeu(c); Reglages.garderChoix(); } });
      b.className = 'jeu';
      b.dataset.cle = c;
      b.title = Jeux[c].description;
      $('jeux').append(b);
    });
  }

  const histoires = () => cle === 'histoires', scenes = () => cle === 'scenes';
  const TITRES = { scenes: 'Thèmes', histoires: 'Choisir une histoire', indices: 'Choisir un signe' };

  function majCommandes() {
    const n = Reglages.choix.niveaux[cle], theme = scenes() ? (Reglages.themes().find(t => t.id === Reglages.choix.theme) || {}).nom || '' : '';
    $('texte-themes').textContent = TITRES[cle];
    $('texte-theme').textContent = theme;
    $('texte-choix').textContent = 'Niveau ' + n + (theme ? ' · ' + theme : '');
    $('btn-choisir').setAttribute('aria-label', 'Choisir. Niveau ' + n + ', ' + NIVEAUX[n - 1] + (theme ? '. Thème : ' + theme : ''));
    $('aide-geste').hidden = !histoires();
    document.querySelectorAll('#choix-niveaux .ligne-niveau').forEach((b, i) => b.setAttribute('aria-pressed', i + 1 === n));
  }

  /* Commencer ce qu'on vient de choisir. */
  function lancer(options) {
    attend = false;
    $('panneau-choisir').close();
    instance.nouvelle(options);
  }

  /* Changer de thème ou de niveau commence une nouvelle série. Le niveau
     attend « Jouer » : on peut encore choisir une scène ou une histoire. */
  function changer(faire, options) {
    faire(Reglages.choix);
    Reglages.garderChoix();
    majCommandes();
    lancer(options);
  }

  /* Un thème entier, ou une scène précise pour commencer : on peut préparer
     un rendez-vous chez le docteur sans attendre qu'elle sorte. */
  function ouvrirChoix() {
    const zone = $('choix-themes');
    zone.textContent = '';
    $('titre-themes').textContent = TITRES[cle];
    ({ scenes: listerThemes, histoires: listerHistoires, indices: listerSignes })[cle](zone);
    ouvrir('panneau-themes');
    zone.querySelector('button').focus();
  }

  function listerSignes(zone) {
    const grille = el('div', 'grille-scenes');
    Indices.duNiveau(Reglages.choix.niveaux.indices).forEach(id => {
      const s = Indices.signe(id), carte = el('button', 'carte-scene');
      carte.type = 'button';
      carte.append(Dessins.signe(s), el('span', '', s.titre));
      carte.firstChild.setAttribute('aria-hidden', 'true');
      carte.addEventListener('click', () => { $('panneau-themes').close(); lancer({ depuis: id }); });
      grille.append(carte);
    });
    zone.append(el('p', 'aide', 'Les signes du niveau ' + Reglages.choix.niveaux.indices + ' :'), grille);
  }

  function listerHistoires(zone) {
    const n = Reglages.choix.niveaux.histoires, grille = el('div', 'grille-scenes');
    const miennes = Histoires.persos(), mienne = el('div', 'grille-scenes');
    miennes.concat(Histoires.NIVEAUX[n]).forEach(id => {
      const h = Histoires.histoire(id), carte = el('button', 'carte-scene'), nom = el('span', '', h.titre);
      carte.type = 'button';
      nom.append(el('small', '', h.cartes.length + ' cartes'));
      /* La deuxième carte : la première dirait par où commencer. */
      carte.append(Dessins.carte(h, 1), nom);
      carte.firstChild.setAttribute('aria-hidden', 'true');
      carte.addEventListener('click', () => { $('panneau-themes').close(); lancer({ depuis: id }); });
      (h.perso ? mienne : grille).append(carte);
    });
    if (miennes.length) zone.append(el('p', 'aide', 'Mes histoires :'), mienne);
    zone.append(el('p', 'aide', 'Les histoires du niveau ' + n + ' :'), grille, outils([
      [miennes.length ? 'Créer ou modifier mes histoires' : 'Créer mes histoires', 'crayon', MesHistoires.ouvrir],
      ['Imprimer une histoire', 'imprimer', () => Imprimer.ouvrir(instance.encours())]]));
  }

  /* Des boutons qui quittent un panneau pour la fenêtre « Personnaliser ». */
  function outils(liste) {
    const d = el('div', 'rangee outils');
    liste.forEach(([nom, trace, faire]) => d.append(Serie.bouton(nom, trace, e => { e.target.closest('dialog').close(); faire(); })));
    return d;
  }

  /* Une histoire personnelle, dès qu'elle est enregistrée ou choisie. */
  function jouerHistoire(id) {
    if (Menu.ouvert()) Menu.fermer();
    if (histoires()) { lancer({ depuis: id }); return; }
    choisirJeu('histoires', { depuis: id });
    Reglages.garderChoix();
  }

  function jouerScene(id) {
    const c = Reglages.choix;
    c.masques = c.masques.filter(x => x !== 'mes');
    c.theme = 'mes';
    if (Menu.ouvert()) Menu.fermer();
    if (scenes()) lancer({ depuis: id }); else choisirJeu('scenes', { depuis: id });
    Reglages.garderChoix();
  }

  /* Une scène supprimée ne doit pas rester dans la série en cours. */
  function sceneRetiree() {
    const mienne = scenes() && Reglages.choix.theme === 'mes';
    Reglages.verifierChoix();
    if (mienne) recommencer();
  }

  function listerThemes(zone) {
    const themes = Reglages.themes(), n = Reglages.choix.niveaux.scenes;
    zone.append(el('p', 'aide', 'Les scènes du niveau ' + n + '. Il y en a d’autres aux autres niveaux.'));
    /* « Mes scènes » d'abord, comme « Mes histoires ». */
    themes.filter(t => t.id === 'mes').concat(themes.filter(t => t.id !== 'mes')).forEach(t => {
      const b = el('button', 'ligne-niveau'), textes = el('span', 'textes'), grille = el('div', 'grille-scenes');
      const liste = Scenes.duNiveau(t, n);
      b.type = 'button';
      b.setAttribute('aria-pressed', t.id === Reglages.choix.theme);
      textes.append(el('strong', '', t.nom), el('small', '', liste.length + (liste.length > 1 ? ' scènes' : ' scène')));
      b.append(textes);
      b.addEventListener('click', () => { $('panneau-themes').close(); changer(c => { c.theme = t.id; }); });
      /* Les images ne sont dessinées que si on ouvre la liste. */
      const scenes = el('details', 'scenes');
      scenes.open = t.id === Reglages.choix.theme;
      const remplir = () => { if (scenes.open && !grille.firstChild) liste.forEach(id => {
        const s = Scenes.situation(id, false), carte = el('button', 'carte-scene');
        carte.type = 'button';
        carte.append(Dessins.situation(s), el('span', '', s.titre));
        carte.firstChild.setAttribute('aria-hidden', 'true');
        carte.addEventListener('click', () => { $('panneau-themes').close(); changer(c => { c.theme = t.id; }, { depuis: id }); });
        grille.append(carte);
      }); };
      remplir();
      scenes.addEventListener('toggle', remplir);
      scenes.append(el('summary', '', 'Commencer par une scène'), grille);
      zone.append(b, scenes);
    });
    zone.append(outils([[Scenes.persos().length ? 'Créer ou modifier mes scènes' : 'Créer mes scènes', 'crayon', MesScenes.ouvrir]]));
    const b = el('button', 'bt large', 'Choisir les thèmes affichés');
    b.type = 'button';
    b.addEventListener('click', () => { zone.textContent = ''; afficherOuNon(zone); });
    zone.append(b);
  }

  /* Pour qui n'est pas concerné par un thème : on le masque, rien n'est effacé. */
  function afficherOuNon(zone) {
    const note = el('p', 'aide', 'Garde au moins un thème.'), fini = el('button', 'bt large', 'C’est fait');
    $('titre-themes').textContent = 'Thèmes affichés';
    zone.append(el('p', 'aide', 'Décoche un thème pour le masquer. Tu peux le remettre quand tu veux.'));
    const cases = Scenes.THEMES.map(t => {
      const l = el('label', 'ligne-case'), i = el('input');
      i.type = 'checkbox';
      i.checked = !Reglages.choix.masques.includes(t.id);
      i.addEventListener('change', () => {
        Reglages.choix.masques = Scenes.THEMES.filter((x, k) => !cases[k].checked).map(x => x.id);
        Reglages.garderChoix();
        bloquer();
      });
      l.append(i, el('span', '', t.nom));
      zone.append(l);
      return i;
    });
    function bloquer() {
      const reste = cases.filter(i => i.checked);
      cases.forEach(i => { i.disabled = reste.length === 1 && i.checked; });
      note.hidden = reste.length > 1;
    }
    note.setAttribute('role', 'status');
    fini.type = 'button';
    fini.addEventListener('click', ouvrirThemes);
    zone.append(note, fini);
    bloquer();
    cases.find(i => !i.disabled).focus();
  }

  function ouvrirThemes() {
    const zone = $('choix-themes');
    zone.textContent = '';
    $('titre-themes').textContent = 'Thèmes';
    listerThemes(zone);
    zone.parentNode.scrollTop = zone.scrollTop = 0;
    zone.querySelector('button').focus();
  }

  function ouvrirChoisir() {
    attend = false;
    const zone = $('choix-niveaux');
    zone.textContent = '';
    NIVEAUX.forEach((nom, i) => {
      const b = el('button', 'ligne-niveau'), textes = el('span', 'textes');
      b.type = 'button';
      b.setAttribute('aria-pressed', Reglages.choix.niveaux[cle] === i + 1);
      textes.append(el('strong', '', nom), el('small', '', Jeux[cle].niveaux[i]));
      b.append(el('span', 'chiffre', String(i + 1)), textes);
      b.addEventListener('click', () => {
        if (Reglages.choix.niveaux[cle] === i + 1) return;
        Reglages.choix.niveaux[cle] = i + 1;
        Reglages.garderChoix();
        majCommandes();
        attend = true;
      });
      zone.append(b);
    });
    ouvrir('panneau-choisir');
  }

  function ouvrirPersonnages() {
    const zone = $('troupe');
    zone.textContent = '';
    Scenes.TROUPE.forEach(p => {
      const f = el('figure', 'personne'), t = el('figcaption');
      t.append(el('strong', '', Scenes.dire(p.nom)), el('span', '', p.lien));
      if (p.distance) t.append(el('span', 'distance', p.distance));
      f.append(Theatre.buste(p.qui), t);
      zone.append(f);
    });
    $('bulle-parole').replaceChildren(Theatre.bulleSeule('Bonjour !', false));
    $('bulle-pensee').replaceChildren(Theatre.bulleSeule('Qui est-ce ?', true));
    ouvrir('panneau-personnages');
  }

  /* Au menu, le jeu en pause ne doit pas parler : il recommencera quand on y
     reviendra. */
  function recommencer(options) {
    if (!instance) return;
    if (Menu.ouvert()) { instance.arreter(); cle = ''; }
    else { majCommandes(); instance.nouvelle(options); }
  }

  /* Une apparence ou un prénom a changé. */
  function redessiner() {
    if (Menu.ouvert()) Menu.montrer();
    if (instance) instance.redessiner();
  }

  function ouvrir(id) { Serie.Lecture.arreter(); $(id).showModal(); $(id).querySelector('.panneau-corps').scrollTop = 0; }

  function demarrer() {
    Memoire.surEtat(ok => { $('bandeau-memoire').hidden = ok; });
    $('btn-reessayer').addEventListener('click', () => Memoire.reessayer());
    premiere = Memoire.brut('choix') === null;
    MesScenes.charger();   /* avant les réglages : « Mes scènes » est un thème */
    Reglages.charger();
    MesHistoires.charger();
    Fenetre.brancher();
    const api = { jouer: jouerHistoire, redessiner };
    MesPersonnes.brancher(api);
    MesHistoires.brancher(api);
    MesScenes.brancher({ jouer: jouerScene, retiree: sceneRetiree });
    $('outils-personnages').append(outils([['Changer les prénoms', 'crayon', MesPersonnes.ouvrir]]));
    $('outils-reglages').append(outils([['Mes personnes', 'personnages', MesPersonnes.ouvrir], ['Mes scènes', 'crayon', MesScenes.ouvrir], ['Mes histoires', 'crayon', MesHistoires.ouvrir], ['Imprimer', 'imprimer', () => Imprimer.ouvrir(histoires() ? instance.encours() : '')]]));

    document.querySelectorAll('[data-icone]').forEach(b => b.insertAdjacentHTML('afterbegin', icone(b.dataset.icone)));
    $('btn-themes').addEventListener('click', ouvrirChoix);
    /* Le thème en cours vient d'être masqué : on passe au premier affiché. */
    $('panneau-themes').addEventListener('close', () => {
      if (Reglages.choix.masques.includes(Reglages.choix.theme)) {
        const suivant = Reglages.themes()[0].id;
        if (scenes()) changer(c => { c.theme = suivant; }); else { Reglages.choix.theme = suivant; Reglages.garderChoix(); }
      }
    });
    $('btn-choisir').addEventListener('click', ouvrirChoisir);
    $('panneau-choisir').addEventListener('close', () => { if (attend) lancer(); });
    /* Une fois la série finie, « Jouer » en commence une autre. */
    $('panneau-choisir').querySelector('.panneau-pied .plein').addEventListener('click', () => {
      if ($('scene').querySelector('.vue-fini:not([hidden])')) attend = true;
    });
    $('btn-geste').addEventListener('click', () => {
      if (attend) instance.oublierGeste();
      const maintenant = !attend;
      $('panneau-choisir').close();
      if (maintenant) instance.revoirGeste();
    });
    $('btn-personnages').addEventListener('click', ouvrirPersonnages);
    $('btn-reglages').addEventListener('click', () => { Serie.Lecture.arreter(); Reglages.ouvrir(); });
    $('suite-info').addEventListener('click', () => $('suite-about').showModal());
    document.querySelectorAll('dialog').forEach(d => {
      d.addEventListener('click', e => { if (e.target === d && d.id === 'panneau-perso') Fenetre.partir(); else if ((e.target === d && d.matches('.panneau')) || e.target.closest('[data-fermer]')) d.close(); });
    });

    Reglages.brancher(quoi => {
      if (quoi === 'tout') { Images.photos.vider(); MesScenes.charger(); Reglages.charger(); MesHistoires.charger(); recommencer({ premiere: true }); }
      else if (quoi === 'longueur') recommencer();
      else if (quoi === 'moi' || quoi === 'proche') redessiner();
      else if (quoi === 'son' || quoi === 'voix') Serie.Lecture.arreter();
    });

    /* La parole automatique doit avoir été amorcée par un vrai geste. */
    ['click', 'keydown'].forEach(t => document.addEventListener(t, () => {
      Voix.amorcer();
      if (Reglages.valeurs.son === 'oui') Reperes.amorcer();
    }, { capture: true }));
    document.addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || document.querySelector('dialog[open]')) return;
      if (!Menu.ouvert()) instance.touche(e);
    });

    selecteur();
    const demande = new URLSearchParams(global.location.search).get('jeu');
    /* Un lien direct ouvre son jeu. Sinon c'est le menu, sauf réglage contraire. */
    Menu.brancher(ORDRE, entrer);
    if (ORDRE.includes(demande)) entrer(demande);
    else if (Reglages.valeurs.ouverture === 'jeu') entrer(Reglages.choix.jeu);
    else Menu.montrer();
  }

  demarrer();
})(window);
