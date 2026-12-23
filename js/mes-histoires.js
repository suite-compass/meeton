/* mes-histoires.js — les histoires personnelles, sur le modèle de « Mes mots »
   dans Read'On.

   Enregistré dans meeton.histoires : { version, histoires: [{ id, nom, fin, cartes }] }.
   Une carte est { t, p } avec un pictogramme, { t, f } avec une photo rangée
   dans IndexedDB, ou { t, h: [histoire, rang] } avec l'image d'une histoire
   livrée. Ces phrases n'entrent dans la page que par textContent. */
(function (global) {
  'use strict';

  const { el, icone, bouton } = Serie, F = Fenetre;
  const MAX = 12, MIN_CARTES = 3, MAX_CARTES = 6, MAX_PHRASE = 120, MAX_FIN = 160;

  let histoires = [], lu = null, api = null, brouillon = null;
  const { cleDe } = ChoixImage;
  const photosDe = cartes => cartes.filter(c => c.f).map(c => c.f);
  const uneLigne = t => t.replace(/\s+/g, ' ').trim();
  const livrees = () => Object.keys(Histoires.HISTOIRES);

  /* ---- Relire avec méfiance : ce qui est abîmé est ignoré, le reste gardé ---- */
  function carteValide(c) {
    if (!c || typeof c.t !== 'string' || !c.t.trim() || c.t.length > MAX_PHRASE) return null;
    const image = ChoixImage.valide(c);
    return image && { t: c.t, ...image };
  }

  function charger() {
    lu = Memoire.brut('histoires');
    const garde = Memoire.lire('histoires').histoires, ids = new Set();
    histoires = (Array.isArray(garde) ? garde : [])
      .filter(h => h && typeof h.id === 'string' && /^m[a-z0-9]+$/.test(h.id) && typeof h.nom === 'string' && Array.isArray(h.cartes) && !ids.has(h.id) && ids.add(h.id))
      .slice(0, MAX)
      .map(h => ({ id: h.id, nom: h.nom.slice(0, 40), fin: typeof h.fin === 'string' ? h.fin.slice(0, MAX_FIN) : '', cartes: h.cartes.map(carteValide).filter(Boolean).slice(0, MAX_CARTES) }));
    publier();
  }

  const jouable = h => h.cartes.length >= MIN_CARTES;
  function publier() { Histoires.definirPersos(histoires.filter(jouable)); }

  /* Renvoie une phrase si rien n'a été enregistré. */
  function ecrire(nouvelles) {
    if (Memoire.brut('histoires') !== lu) return 'Tes histoires ont changé dans une autre fenêtre. Recharge la page avant d’enregistrer.';
    if (!Memoire.ecrireOuDire('histoires', { version: 1, histoires: nouvelles })) return 'Pas enregistré.';
    lu = Memoire.brut('histoires');
    histoires = nouvelles;
    publier();
    return '';
  }

  /* Une photo retirée de toutes les histoires ne reste pas sur l'appareil. */
  function oublierPhotos(cles) {
    Images.photos.oublier(cles.filter(f => !histoires.some(h => h.cartes.some(c => c.f === f))));
  }

  const combien = n => n + (n > 1 ? ' cartes' : ' carte');

  /* ============ La liste ============ */
  function galerie() {
    F.ecran('Mes histoires', histoires.length ? 'Tes histoires sont enregistrées sur cet appareil.'
      : 'Raconte un moment de ta vie en 3 à 6 cartes : avec tes photos, des pictogrammes ou les images de Meet’On.');
    const zone = el('div', 'mes-listes');
    histoires.forEach(h => {
      const ligne = el('div', 'ma-liste'), b = el('button', 'carte-ligne'), textes = el('span', 'textes');
      b.type = 'button';
      if (h.cartes[0]) { const a = el('span', 'apercu'); a.append(Images.carte(h.cartes[0], { paresseux: true })); a.setAttribute('aria-hidden', 'true'); b.append(a); }
      textes.append(el('strong', '', h.nom), el('small', '', jouable(h) ? combien(h.cartes.length) : 'À compléter'));
      b.append(textes);
      b.addEventListener('click', () => { if (!jouable(h)) { editer(h); return; } F.fermer(); api.jouer(h.id); });
      const m = bouton('Modifier', 'crayon', () => editer(h));
      m.setAttribute('aria-label', 'Modifier « ' + h.nom + ' »');
      ligne.append(b, m);
      if (jouable(h)) {
        const i = bouton('Imprimer', 'imprimer', () => Imprimer.ouvrir(h.id, galerie));
        i.setAttribute('aria-label', 'Imprimer « ' + h.nom + ' »');
        ligne.append(i);
      }
      zone.append(ligne);
    });
    const plein = faire => () => {
      if (histoires.length >= MAX) F.dire('Les ' + MAX + ' places sont prises. Supprime une histoire pour en créer une autre.');
      else faire();
    };
    const actions = el('div', 'rangee');
    actions.append(bouton('Nouvelle histoire', 'ajouter', plein(() => editer())), bouton('Copier et modifier', 'copier', plein(choisirModele)));
    F.corps.append(zone, actions);
  }

  /* On copie une histoire livrée : l'originale ne bouge pas. */
  function choisirModele() {
    F.ecran('Copier et modifier', 'Choisis une histoire. Tu modifieras une copie : l’histoire de départ ne bouge pas.', galerie);
    const grille = el('div', 'grille-scenes');
    livrees().forEach(cle => {
      const h = Histoires.histoire(cle), b = el('button', 'carte-scene'), nom = el('span', '', h.titre);
      b.type = 'button';
      nom.append(el('small', '', combien(h.cartes.length)));
      b.append(Dessins.carte(h, 1), nom);
      b.firstChild.setAttribute('aria-hidden', 'true');
      b.addEventListener('click', () => {
        const net = t => t.replace(/\u00a0/g, ' ');
        editer(null, { nom: net(h.titre).slice(0, 30) + ' (à moi)', fin: net(h.fin).slice(0, MAX_FIN), modele: cle,
          cartes: h.cartes.map((c, i) => ({ t: net(c.texte).slice(0, MAX_PHRASE), h: [cle, i] })) });
      });
      grille.append(b);
    });
    F.corps.append(grille);
  }

  function supprimer(h) {
    F.question('Supprimer « ' + h.nom + ' » ?', 'Cette histoire et ses photos seront retirées de cet appareil. On ne peut pas revenir en arrière.', afficherEditeur, [
      ['Garder', 'conserver', afficherEditeur],
      ['Supprimer', 'effacer', () => {
        const erreur = ecrire(histoires.filter(x => x.id !== h.id));
        if (erreur) { F.dire(erreur); return; }
        oublierPhotos(photosDe(h.cartes).concat(photosDe(brouillon.cartes)));
        brouillon = null;
        api.redessiner();
        galerie();
      }]
    ]);
  }

  /* ============ Créer ou modifier ============ */
  const etat = () => JSON.stringify([brouillon.nom, brouillon.fin, brouillon.cartes]);
  const change = () => !!brouillon && etat() !== brouillon.depart;

  function editer(h, copie) {
    const d = h || copie || { nom: '', fin: '', cartes: [] };
    brouillon = { id: h ? h.id : '', nom: d.nom, fin: d.fin, cartes: d.cartes.map(c => ({ ...c })), onglet: h || copie ? 'photos' : 'cartes', source: d.modele || livrees()[0], cible: -1 };
    /* Une copie n'est pas encore enregistrée : la fermer doit prévenir. */
    brouillon.depart = copie ? '' : etat();
    afficherEditeur();
  }

  function nomLibre() {
    let n = 1;
    while (histoires.some(h => h.nom === 'Histoire ' + n)) n++;
    return 'Histoire ' + n;
  }

  function abandonner() {
    const b = brouillon, ancienne = histoires.find(h => h.id === b.id);
    oublierPhotos(photosDe(b.cartes).filter(f => !ancienne || !photosDe(ancienne.cartes).includes(f)));
    brouillon = null;
    galerie();
  }

  function afficherEditeur() {
    const b = brouillon;
    F.ecran(b.id ? 'Modifier l’histoire' : 'Nouvelle histoire', '', () => {
      if (!change()) { brouillon = null; galerie(); return; }
      F.question('Garder cette histoire ?', 'Tu as fait des changements.', afficherEditeur, [
        ['Enregistrer', 'conserver', () => { afficherEditeur(); valider(); }],
        ['Continuer sans enregistrer', 'retour', abandonner]
      ]);
    });

    const champ = (nom, valeur, max, ecrire, attente, lignes) => {
      const l = el('label', 'champ', nom), c = el(lignes ? 'textarea' : 'input');
      if (lignes) c.rows = lignes;
      c.value = valeur;
      c.maxLength = max;
      c.autocomplete = 'off';
      c.placeholder = attente;
      c.addEventListener('input', () => ecrire(uneLigne(c.value)));
      l.append(c);
      return l;
    };
    const compte = el('h3'), choisies = el('ol', 'mes-cartes'), ajout = el('h3'), zone = el('div');
    F.corps.append(champ('Nom de l’histoire', b.nom, 40, t => { b.nom = t; }, nomLibre()), compte, choisies, ajout, zone,
      champ('Ce que montre l’histoire, à la fin (si tu veux)', b.fin, MAX_FIN, t => { b.fin = t; }, 'Par exemple : Demander de l’aide, tout le monde le fait.', 2));

    const zoneDe = (i, quoi) => choisies.children[i] && choisies.children[i].querySelector(quoi);

    function montrer() {
      compte.textContent = 'Les cartes, dans l’ordre : ' + b.cartes.length;
      ajout.textContent = b.cible >= 0 ? 'La nouvelle image de la carte ' + (b.cible + 1) : 'Ajouter des cartes';
      choisies.textContent = '';
      if (!b.cartes.length) choisies.append(el('li', 'aide', 'Ajoute de 3 à 6 cartes ci-dessous.'));
      b.cartes.forEach((c, i) => {
        const li = el('li', 'ma-carte'), im = el('button', 'changer-image'), t = el('textarea'), actions = el('div', 'carte-actions');
        im.type = 'button';
        im.append(Images.carte(c), el('b', 'numero', String(i + 1)), el('span', 'legende-image', b.cible === i ? 'Choisis en dessous' : 'Changer l’image'));
        im.firstChild.setAttribute('aria-hidden', 'true');
        im.setAttribute('aria-pressed', b.cible === i);
        im.setAttribute('aria-label', 'Changer l’image de la carte ' + (i + 1));
        im.addEventListener('click', () => {
          b.cible = b.cible === i ? -1 : i;
          montrer();
          if (b.cible >= 0) { ajout.scrollIntoView({ block: 'start' }); choix.onglets.querySelector('[aria-pressed=true]').focus({ preventScroll: true }); }
          else zoneDe(i, '.changer-image').focus();
        });
        t.value = c.t;
        t.rows = 2;
        t.maxLength = MAX_PHRASE;
        t.placeholder = 'Écris la phrase';
        t.setAttribute('aria-label', 'Phrase de la carte ' + (i + 1));
        t.addEventListener('input', () => { c.t = uneLigne(t.value); if (c.t && !info().hidden) F.dire(''); });
        const petit = (nom, trace, faire, possible) => {
          const x = el('button', 'bt');
          x.type = 'button';
          x.innerHTML = icone(trace);
          x.setAttribute('aria-label', nom + ' la carte ' + (i + 1));
          x.title = nom;
          x.disabled = !possible;
          x.addEventListener('click', faire);
          actions.append(x);
        };
        const bouger = d => () => {
          b.cible = -1;
          [b.cartes[i], b.cartes[i + d]] = [b.cartes[i + d], b.cartes[i]];
          montrer();
          const vers = choisies.children[i + d].querySelectorAll('.carte-actions .bt');
          (vers[d < 0 ? 0 : 1].disabled ? vers[d < 0 ? 1 : 0] : vers[d < 0 ? 0 : 1]).focus();
          Serie.annoncer('La carte est à la place ' + (i + d + 1) + '.');
        };
        petit('Monter', 'monter', bouger(-1), i > 0);
        petit('Descendre', 'descendre', bouger(1), i < b.cartes.length - 1);
        petit('Retirer', 'effacer', () => {
          b.cartes.splice(i, 1);
          b.cible = -1;
          F.dire('');
          montrer();
          (zoneDe(Math.min(i, b.cartes.length - 1), 'textarea') || choix.onglets.querySelector('button')).focus({ preventScroll: true });
        }, true);
        li.append(im, t, actions);
        choisies.append(li);
      });
      if (choix) choix.marquer();
    }

    let choix = null;
    const info = () => F.corps.querySelector('.info');

    /* image : { p }, { f } ou { h }. Remplace celle qu'on a touchée, sinon
       ajoute une carte à la fin. Renvoie la place, ou -1. */
    function mettre(image, phrase) {
      if (b.cartes.some(c => cleDe(c) === cleDe(image))) { F.dire('Cette image est déjà dans l’histoire.'); return -1; }
      let i = b.cible;
      if (i >= 0) { b.cartes[i] = { t: b.cartes[i].t, ...image }; b.cible = -1; F.dire('L’image de la carte ' + (i + 1) + ' a changé.'); }
      else if (b.cartes.length >= MAX_CARTES) { F.dire('Une histoire a au plus ' + MAX_CARTES + ' cartes. Touche une image, en haut, pour la remplacer.'); return -1; }
      else { i = b.cartes.push({ t: phrase || '', ...image }) - 1; F.dire('Carte ' + (i + 1) + ' ajoutée.' + (phrase ? '' : ' Écris sa phrase.')); }
      montrer();
      return i;
    }

    const ok = bouton('Enregistrer', 'conserver', valider, 'plein');
    if (b.id) F.pied.append(bouton('Supprimer', 'effacer', () => supprimer(histoires.find(h => h.id === b.id))));
    F.pied.append(ok);
    F.pied.hidden = false;

    async function valider() {
      if (b.cartes.length < MIN_CARTES) { F.dire('Il faut au moins ' + MIN_CARTES + ' cartes.'); return; }
      const vide = b.cartes.findIndex(c => !c.t);
      if (vide >= 0) { F.dire('Écris une phrase pour la carte ' + (vide + 1) + '.'); zoneDe(vide, 'textarea').focus(); return; }
      ok.disabled = true;
      const ancienne = histoires.find(h => h.id === b.id), avant = ancienne ? photosDe(ancienne.cartes) : [];
      const h = { id: b.id || 'm' + Date.now().toString(36), nom: b.nom || nomLibre(), fin: b.fin, cartes: b.cartes.map(c => ({ ...c })) };
      let erreur = '';
      /* Les photos d'abord : une histoire enregistrée ne doit jamais désigner
         une photo qui ne l'est pas. En cas d'échec, le travail reste là. */
      try { await Images.photos.enregistrer(photosDe(b.cartes).filter(f => !avant.includes(f))); } catch (e) { erreur = 'Pas enregistré.'; }
      if (!erreur) erreur = ecrire(ancienne ? histoires.map(x => x === ancienne ? h : x) : histoires.concat(h));
      ok.disabled = false;
      if (erreur) {
        F.dire(erreur + (erreur === 'Pas enregistré.' ? ' La place manque peut-être sur cet appareil. Ton travail est encore là.' : ''));
        ok.lastChild.textContent = 'Réessayer';
        return;
      }
      oublierPhotos(avant);
      brouillon = null;
      F.fermer();
      api.jouer(h.id);
    }

    montrer();
    choix = ChoixImage.monter(zone, {
      nom: 'Ajouter des cartes', etat: b, sources: ChoixImage.desHistoires(), plusieurs: true,
      prendre: mettre, prise: cle => b.cartes.some(c => cleDe(c) === cle),
      plein: () => { if (b.cible >= 0 || b.cartes.length < MAX_CARTES) return false; mettre({ f: '-' }); return true; },
      vivant: () => brouillon === b,
      fini: i => { const t = zoneDe(i, 'textarea'); if (t) t.focus(); }
    });
  }

  function brancher(outils) {
    api = outils;
    global.addEventListener('beforeunload', e => { if (change()) { e.preventDefault(); e.returnValue = true; } });
  }

  global.MesHistoires = { charger, brancher, ouvrir: galerie };
})(window);
