/* mes-scenes.js — les scènes personnelles : une situation, de 2 à 4 réponses,
   et ce qui se passe après chacune.

   Enregistré dans meeton.scenes : { version, scenes: [{ id, nom, t, i, indice,
   bulles, reponses: [{ t, ok, s, i, j }] }] }.
     t   la phrase             i   l'image (voir choix-image.js)
     ok  la réponse convient   s   ce qui se passe ensuite    j   son image
   Ces phrases n'entrent dans la page que par textContent. */
(function (global) {
  'use strict';

  const { el, icone, bouton } = Serie, F = Fenetre, { cleDe, valide, net } = ChoixImage;
  const MAX = 12, MIN_REPONSES = 2, MAX_REPONSES = 4;
  const LONG = { nom: 40, t: 160, reponse: 90, s: 160, indice: 120 };

  let scenes = [], lu = null, api = null, brouillon = null;
  const uneLigne = t => t.replace(/\s+/g, ' ').trim();
  const imagesDe = s => [s.i, ...s.reponses.flatMap(r => [r.i, r.j])].filter(Boolean);
  const photosDe = s => imagesDe(s).filter(c => c.f).map(c => c.f);
  const livrees = () => Object.keys(Scenes.SCENES).map(Number);

  /* ---- Relire avec méfiance : ce qui est abîmé est ignoré, le reste gardé ---- */
  const texte = (t, max) => typeof t === 'string' ? uneLigne(t).slice(0, max) : '';
  function propre(s) {
    return {
      id: s.id, nom: texte(s.nom, LONG.nom), t: texte(s.t, LONG.t), i: valide(s.i), indice: texte(s.indice, LONG.indice), bulles: s.bulles !== false,
      reponses: (Array.isArray(s.reponses) ? s.reponses : []).filter(r => r && typeof r === 'object').slice(0, MAX_REPONSES)
        .map(r => ({ t: texte(r.t, LONG.reponse), ok: r.ok === true, s: texte(r.s, LONG.s), i: valide(r.i), j: valide(r.j) }))
    };
  }

  function charger() {
    lu = Memoire.brut('scenes');
    const garde = Memoire.lire('scenes').scenes, ids = new Set();
    scenes = (Array.isArray(garde) ? garde : [])
      .filter(s => s && typeof s.id === 'string' && /^s[a-z0-9]+$/.test(s.id) && typeof s.nom === 'string' && !ids.has(s.id) && ids.add(s.id))
      .slice(0, MAX).map(propre);
    publier();
  }

  /* Ce qui manque encore, en une phrase, et où. Rien si la scène est prête. */
  function manque(s) {
    if (!s.t) return ['Écris la phrase de la situation.', 'situation'];
    if (!s.i) return ['Choisis une image pour la situation.', 'image-situation'];
    if (s.reponses.length < MIN_REPONSES) return ['Il faut au moins ' + MIN_REPONSES + ' réponses.', 'situation'];
    for (const [i, r] of s.reponses.entries()) {
      if (!r.t) return ['Écris la réponse ' + (i + 1) + '.', 'reponse-' + i];
      if (!r.s) return ['Écris ce qui se passe après la réponse ' + (i + 1) + '.', 'suite-' + i];
    }
    if (!s.reponses.some(r => r.ok)) return ['Une réponse au moins doit convenir.', 'convient-0'];
    return null;
  }

  function publier() { Scenes.definirPersos(scenes.filter(s => !manque(s))); }

  /* Renvoie une phrase si rien n'a été enregistré. */
  function ecrire(nouvelles) {
    if (Memoire.brut('scenes') !== lu) return 'Tes scènes ont changé dans une autre fenêtre. Recharge la page avant d’enregistrer.';
    if (!Memoire.ecrireOuDire('scenes', { version: 1, scenes: nouvelles })) return 'Pas enregistré.';
    lu = Memoire.brut('scenes');
    scenes = nouvelles;
    publier();
    return '';
  }

  /* Une photo retirée de toutes les scènes ne reste pas sur l'appareil. */
  function oublierPhotos(cles) {
    Images.photos.oublier(cles.filter(f => !scenes.some(s => photosDe(s).includes(f))));
  }

  /* ============ La liste ============ */
  function galerie() {
    F.ecran('Mes scènes', scenes.length ? 'Tes scènes sont enregistrées sur cet appareil.'
      : 'Raconte une situation de ta vie, ce qu’on peut faire, et ce qui se passe ensuite.');
    const zone = el('div', 'mes-listes');
    scenes.forEach(s => {
      const ligne = el('div', 'ma-liste'), b = el('button', 'carte-ligne'), textes = el('span', 'textes'), prete = !manque(s);
      b.type = 'button';
      if (s.i) { const a = el('span', 'apercu'); a.append(Images.carte(s.i, { paresseux: true, muet: !s.bulles })); a.setAttribute('aria-hidden', 'true'); b.append(a); }
      textes.append(el('strong', '', s.nom), el('small', '', prete ? s.reponses.length + ' réponses' : 'À compléter'));
      b.append(textes);
      b.addEventListener('click', () => { if (!prete) { editer(s); return; } F.fermer(); api.jouer(s.id); });
      const m = bouton('Modifier', 'crayon', () => editer(s));
      m.setAttribute('aria-label', 'Modifier « ' + s.nom + ' »');
      ligne.append(b, m);
      zone.append(ligne);
    });
    const plein = faire => () => {
      if (scenes.length >= MAX) F.dire('Les ' + MAX + ' places sont prises. Supprime une scène pour en créer une autre.');
      else faire();
    };
    const actions = el('div', 'rangee');
    actions.append(bouton('Nouvelle scène', 'ajouter', plein(() => editer())), bouton('Copier et modifier', 'copier', plein(choisirModele)));
    F.corps.append(zone, actions);
  }

  /* On copie une scène livrée : l'originale ne bouge pas. */
  function choisirModele() {
    F.ecran('Copier et modifier', 'Choisis une scène. Tu modifieras une copie : la scène de départ ne bouge pas.', galerie);
    Scenes.THEMES.filter(t => t.id !== 'mes').forEach(t => {
      const grille = el('div', 'grille-scenes');
      t.scenes.forEach(id => {
        const s = Scenes.situation(id, false), b = el('button', 'carte-scene');
        b.type = 'button';
        b.append(Dessins.situation(s), el('span', '', s.titre));
        b.firstChild.setAttribute('aria-hidden', 'true');
        b.addEventListener('click', () => editer(null, {
          nom: net(s.titre).slice(0, LONG.nom - 9) + ' (à moi)', t: net(s.texte), i: { d: [id, 'situation'] }, indice: net(s.indice), bulles: true, source: id,
          reponses: Object.values(s.reponses).map(r => ({ t: net(r.texte), ok: r.convient, s: net(r.suite), i: { d: [id, 'geste', r.cle] }, j: { d: [id, 'suite', r.cle] } }))
        }));
        grille.append(b);
      });
      F.corps.append(el('h3', '', t.nom), grille);
    });
  }

  function supprimer(s) {
    F.question('Supprimer « ' + s.nom + ' » ?', 'Cette scène et ses photos seront retirées de cet appareil. On ne peut pas revenir en arrière.', () => afficherEditeur(), [
      ['Garder', 'conserver', () => afficherEditeur()],
      ['Supprimer', 'effacer', () => {
        const erreur = ecrire(scenes.filter(x => x.id !== s.id));
        if (erreur) { F.dire(erreur); return; }
        oublierPhotos(photosDe(s).concat(photosDe(brouillon)));
        brouillon = null;
        api.retiree();
        galerie();
      }]
    ]);
  }

  /* ============ Créer ou modifier ============ */
  const garde = b => ({ nom: b.nom, t: b.t, i: b.i, indice: b.indice, bulles: b.bulles, reponses: b.reponses });
  const etat = () => JSON.stringify(garde(brouillon));
  const change = () => !!brouillon && etat() !== brouillon.depart;
  const vide = ok => ({ t: '', ok, s: '', i: null, j: null });

  function editer(s, copie) {
    const d = JSON.parse(JSON.stringify(s || copie || { nom: '', t: '', i: null, indice: '', bulles: true, reponses: [vide(true), vide(false)] }));
    while (d.reponses.length < MIN_REPONSES) d.reponses.push(vide(!d.reponses.length));
    brouillon = { ...garde(d), id: s ? s.id : '', onglet: 'cartes', source: String(d.source || (d.i && d.i.d && d.i.d[0]) || livrees()[0]) };
    /* Une copie n'est pas encore enregistrée : la fermer doit prévenir. */
    brouillon.depart = copie ? '' : etat();
    afficherEditeur();
  }

  function nomLibre() {
    let n = 1;
    while (scenes.some(s => s.nom === 'Scène ' + n)) n++;
    return 'Scène ' + n;
  }

  function abandonner() {
    const ancienne = scenes.find(s => s.id === brouillon.id);
    oublierPhotos(photosDe(brouillon).filter(f => !ancienne || !photosDe(ancienne).includes(f)));
    brouillon = null;
    galerie();
  }

  /* vers : le champ où revenir (« reponse-0 », « image-situation »…). */
  function afficherEditeur(vers) {
    const b = brouillon;
    F.ecran(b.id ? 'Modifier la scène' : 'Nouvelle scène', '', () => {
      if (!change()) { brouillon = null; galerie(); return; }
      F.question('Garder cette scène ?', 'Tu as fait des changements.', () => afficherEditeur(), [
        ['Enregistrer', 'conserver', () => { afficherEditeur(); valider(); }],
        ['Continuer sans enregistrer', 'retour', abandonner]
      ]);
    });
    const lieu = nom => F.corps.querySelector('[data-lieu="' + nom + '"]');
    const aller = nom => { const e = lieu(nom); if (e) { e.scrollIntoView({ block: 'center' }); e.focus({ preventScroll: true }); } };
    const calmer = () => { if (!F.corps.querySelector('.info').hidden) F.dire(''); };

    function zoneTexte(nom, objet, cle, max, attente, dit) {
      const c = el('textarea');
      c.rows = 2;
      c.value = objet[cle];
      c.maxLength = max;
      c.placeholder = attente;
      c.autocomplete = 'off';
      c.dataset.lieu = nom;
      c.setAttribute('aria-label', dit);
      c.addEventListener('input', () => { objet[cle] = uneLigne(c.value); if (objet[cle]) calmer(); });
      return c;
    }

    /* Une image à toucher pour la choisir, avec sa phrase à côté. */
    function boutonImage(o) {
      const im = el('button', 'changer-image'), c = o.objet[o.cle];
      im.type = 'button';
      im.dataset.lieu = o.lieu;
      if (c) { im.append(Images.carte(c, { muet: !b.bulles })); im.firstChild.setAttribute('aria-hidden', 'true'); } else im.classList.add('vide');
      if (!c) im.innerHTML = icone('ajouter');
      im.append(el('span', 'legende-image', c ? 'Changer l’image' : o.libre ? 'Image, si tu veux' : 'Choisir l’image'));
      im.setAttribute('aria-label', (c ? 'Changer ' : 'Choisir ') + o.dit);
      im.addEventListener('click', () => choisirImage(o));
      return im;
    }

    const nom = el('label', 'champ', 'Nom de la scène'), saisie = el('input');
    saisie.value = b.nom;
    saisie.maxLength = LONG.nom;
    saisie.placeholder = nomLibre();
    saisie.autocomplete = 'off';
    saisie.addEventListener('input', () => { b.nom = uneLigne(saisie.value); });
    nom.append(saisie);

    const situation = el('div', 'ma-carte simple');
    situation.append(boutonImage({ objet: b, cle: 'i', texte: 't', genre: 'situation', lieu: 'image-situation', dit: 'l’image de la situation' }),
      zoneTexte('situation', b, 't', LONG.t, 'Par exemple : Au travail, quelqu’un prend ma chaise.', 'Phrase de la situation'));

    const fiches = el('ol', 'mes-cartes');
    b.reponses.forEach((r, i) => {
      const n = i + 1, li = el('li', 'ma-reponse'), tete = el('div', 'reponse-tete'), retirer = el('button', 'bt');
      retirer.type = 'button';
      retirer.innerHTML = icone('effacer');
      retirer.title = 'Retirer';
      retirer.setAttribute('aria-label', 'Retirer la réponse ' + n);
      retirer.disabled = b.reponses.length <= MIN_REPONSES;
      retirer.addEventListener('click', () => { b.reponses.splice(i, 1); afficherEditeur('reponse-' + Math.min(i, b.reponses.length - 1)); });
      tete.append(el('strong', '', 'Réponse ' + n), retirer);

      const geste = el('div', 'ma-carte simple'), suite = el('div', 'ma-carte simple'), choix = el('div', 'segments');
      geste.append(boutonImage({ objet: r, cle: 'i', texte: 't', genre: 'geste', libre: true, lieu: 'image-reponse-' + i, dit: 'l’image de la réponse ' + n }),
        zoneTexte('reponse-' + i, r, 't', LONG.reponse, 'Ce que je fais. Par exemple : Je dis « C’est ma place. »', 'Réponse ' + n));
      choix.setAttribute('role', 'radiogroup');
      choix.setAttribute('aria-label', 'La réponse ' + n);
      [[true, 'Elle convient'], [false, 'Elle gêne']].forEach(([v, mot]) => {
        const l = el('label'), x = el('input');
        x.type = 'radio';
        x.name = 'convient-' + i;
        x.checked = r.ok === v;
        if (v) x.dataset.lieu = 'convient-' + i;
        x.addEventListener('change', () => { r.ok = v; calmer(); });
        l.append(x, el('span', '', mot));
        choix.append(l);
      });
      suite.append(boutonImage({ objet: r, cle: 'j', texte: 's', genre: 'suite', libre: true, lieu: 'image-suite-' + i, dit: 'l’image de la suite ' + n }),
        zoneTexte('suite-' + i, r, 's', LONG.s, 'Ce que l’autre fait ou ressent.', 'Ce qui se passe après la réponse ' + n));
      li.append(tete, geste, choix, el('p', 'aide', 'Ce qui se passe ensuite :'), suite);
      fiches.append(li);
    });

    const indice = el('label', 'champ', 'Un indice (si tu veux)');
    indice.append(zoneTexte('indice', b, 'indice', LONG.indice, 'Par exemple : Regarde son visage.', 'Un indice'));
    F.corps.append(nom, el('h3', '', 'La situation'), situation, el('h3', '', 'Les réponses : ' + b.reponses.length),
      el('p', 'aide', 'Au moins une doit convenir. Dire non, ou ne rien dire, peut convenir aussi. Dans le jeu, leur ordre change.'), fiches);
    if (b.reponses.length < MAX_REPONSES) F.corps.append(bouton('Ajouter une réponse', 'ajouter', () => { b.reponses.push(vide(false)); afficherEditeur('reponse-' + (b.reponses.length - 1)); }, 'large'));
    F.corps.append(indice);

    /* Une bulle dessinée ne suit pas une phrase qu'on a changée. */
    if (imagesDe(b).some(c => c.h || c.d)) {
      const l = el('label', 'ligne-case'), c = el('input');
      c.type = 'checkbox';
      c.checked = b.bulles;
      c.dataset.lieu = 'bulles';
      c.addEventListener('change', () => { b.bulles = c.checked; afficherEditeur('bulles'); });
      l.append(c, el('span', '', 'Montrer les bulles des images de Meet’On. Décoche si tu as changé les phrases.'));
      F.corps.append(l);
    }

    const ok = bouton('Enregistrer', 'conserver', valider, 'plein');
    if (b.id) F.pied.append(bouton('Supprimer', 'effacer', () => supprimer(scenes.find(s => s.id === b.id))));
    F.pied.append(ok);
    F.pied.hidden = false;
    if (vers) aller(vers);

    async function valider() {
      const m = manque(b);
      if (m) { F.dire(m[0]); aller(m[1]); return; }
      ok.disabled = true;
      const ancienne = scenes.find(s => s.id === b.id), avant = ancienne ? photosDe(ancienne) : [];
      const s = { id: b.id || 's' + Date.now().toString(36), ...JSON.parse(JSON.stringify(garde(b))), nom: b.nom || nomLibre() };
      let erreur = '';
      /* Les photos d'abord : une scène enregistrée ne doit jamais désigner une
         photo qui ne l'est pas. En cas d'échec, le travail reste là. */
      try { await Images.photos.enregistrer(photosDe(b).filter(f => !avant.includes(f))); } catch (e) { erreur = 'Pas enregistré.'; }
      if (!erreur) erreur = ecrire(ancienne ? scenes.map(x => x === ancienne ? s : x) : scenes.concat(s));
      ok.disabled = false;
      if (erreur) {
        F.dire(erreur + (erreur === 'Pas enregistré.' ? ' La place manque peut-être sur cet appareil. Ton travail est encore là.' : ''));
        ok.lastChild.textContent = 'Réessayer';
        return;
      }
      oublierPhotos(avant);
      brouillon = null;
      F.fermer();
      api.jouer(s.id);
    }
  }

  /* ============ Choisir une image ============ */
  const AIDES = {
    situation: 'Ce qu’on voit au début.',
    geste: 'Montre ton geste, sans la réaction de l’autre : elle donnerait la réponse.',
    suite: 'Montre la réaction de l’autre. Sans image, celle de la situation reste.'
  };

  function sources(genre) {
    const s = Scenes.THEMES.filter(t => t.id !== 'mes').flatMap(t => t.scenes.map(id => ({
      groupe: t.nom, cle: String(id), titre: Scenes.situation(id, false).titre,
      images() {
        const x = Scenes.situation(id, false), r = Object.values(x.reponses);
        if (genre === 'geste') return r.map(y => ({ image: { d: [id, 'geste', y.cle] }, texte: y.texte, phrase: net(y.texte) }));
        return [{ image: { d: [id, 'situation'] }, texte: x.texte, phrase: net(x.texte) }]
          .concat(r.map(y => ({ image: { d: [id, 'suite', y.cle] }, texte: y.suite, phrase: net(y.suite) })));
      }
    })));
    return genre === 'geste' ? s : s.concat(ChoixImage.desHistoires());
  }

  function choisirImage(o) {
    const b = brouillon, retour = () => afficherEditeur(o.lieu);
    F.ecran(o.dit[0].toUpperCase() + o.dit.slice(1), AIDES[o.genre], retour);
    if (o.libre && o.objet[o.cle]) F.corps.append(bouton('Enlever cette image', 'effacer', () => { o.objet[o.cle] = null; retour(); }, 'enlever'));
    ChoixImage.monter(F.corps, {
      nom: 'Où prendre l’image', etat: b, sources: sources(o.genre), muet: !b.bulles,
      prendre(image, phrase) {
        o.objet[o.cle] = image;
        /* La phrase de l'image, seulement si rien n'est encore écrit. */
        if (phrase && !o.objet[o.texte]) o.objet[o.texte] = phrase;
        retour();
        return 0;
      },
      prise: cle => !!o.objet[o.cle] && cleDe(o.objet[o.cle]) === cle,
      vivant: () => brouillon === b
    });
  }

  function brancher(outils) {
    api = outils;
    global.addEventListener('beforeunload', e => { if (change()) { e.preventDefault(); e.returnValue = true; } });
  }

  global.MesScenes = { charger, brancher, ouvrir: galerie };
})(window);
