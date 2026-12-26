/* jeu-scenes.js — une situation, plusieurs réponses, et la suite de chacune.

   L'application ne dit jamais « bien » ou « mal » : elle montre ce que l'autre
   ressent, puis laisse choisir. */
(function (global) {
  'use strict';

  const { el, icone, bouton, melanger, tirerPlace, annoncer, parle, Lecture } = Serie;

  /* Les réponses proposées à chaque niveau : d'abord une qui convient, puis
     celles qui gênent, puis les autres qui conviennent. Dans une scène livrée,
     cela donne A, C, D, B. */
  const COMBIEN = { 1: 2, 2: 3, 3: 4, 4: 4 };
  function proposees(s, niveau) {
    const cles = Object.keys(s.reponses), bien = cles.filter(c => s.reponses[c].convient);
    return [bien[0], ...cles.filter(c => !bien.includes(c)), ...bien.slice(1)].slice(0, COMBIEN[niveau]);
  }
  const QUESTION = 'Qu’est-ce que je fais ?';

  /* « Je dis non » devient « je dis non ». Un prénom garde sa majuscule. */
  const minuscule = t => /^(J[e’']|On|Rien|Tu|Il|Elle)(?!\p{L})|^J[’']/u.test(t) ? t[0].toLowerCase() + t.slice(1) : t;
  const sansPoint = t => t.replace(/\.$/, '');

  /* Ce qu'on entend : « Samir dit : … ». Une bulle déjà écrite dans la phrase,
     ou dans ma réponse qu'on vient de lire, n'est pas lue deux fois. */
  const nu = t => t.toLowerCase().replace(/[«»\s.,!?…:]/g, '');

  /* La situation, puis ce que quelqu'un dit déjà et qui n'est pas dans le texte. */
  function voixDepart(s) {
    const lu = [s.cette, s.texte].filter(Boolean).join(' ');
    const plus = [[s.dit, 'Je dis', 'dit'], [s.pense, 'Je pense', 'pense']].flatMap(([bulles, moi, autre]) =>
      Object.keys(bulles || {}).filter(qui => !nu(lu).includes(nu(bulles[qui]))).map(qui => (qui === 'moi' ? moi : Scenes.nom(qui) + ' ' + autre) + ' : ' + bulles[qui]));
    return [lu].concat(plus).join(' ');
  }

  function voixSuite(r) {
    const s = [];
    let texte = r.suite;
    for (const [bulles, moi, autre] of [[r.dit, 'Je dis', 'dit'], [r.pense, 'Je pense', 'pense']]) {
      for (const qui in bulles || {}) {
        const auteur = qui === 'moi' ? moi : Scenes.nom(qui) + ' ' + autre;
        if (qui === 'moi' && nu(r.texte).includes(nu(bulles[qui]))) continue;
        if (nu(r.suite) === nu(bulles[qui])) { s.push(auteur + ' : ' + bulles[qui]); texte = ''; }
        else if (!nu(r.suite).includes(nu(bulles[qui]))) s.push(auteur + ' : ' + bulles[qui]);
      }
    }
    return s.concat(texte || []).join(' ');
  }

  function creer(hote, options) {
    let q = null, niveau = 1, premiereSerie = [];
    const serie = Serie.creer(hote, {
      tirer, commencer, bandes: () => premiereSerie, autreChose: options.autreChose
    });
    const { modele, jeu } = serie.vues;

    /* ---- La page de jeu : ses places ne bougent jamais ---- */
    const gauche = el('div', 'gauche'), droite = el('div', 'droite');
    const cadre = el('figure', 'case'), image = el('div', 'image'), legende = el('figcaption', 'legende');
    const barre = el('div', 'barre'), pied = el('div', 'pied');
    const ecoute = bouton('Écouter', 'ecouter', ecouter), aide = bouton('Un indice', 'indice', () => { q.indice = true; afficher(); annoncer(q.s.indice); if (parle()) Lecture.lire([[q.s.indice, ligneIndice]]); });
    ecoute.classList.add('voix-seule');
    const titre = el('h2', 'question', QUESTION), reponses = el('div', 'reponses');
    const ligneCette = el('p', 'cette'), ligneTexte = el('p', 'texte'), ligneAussi = el('p', 'aussi'), ligneIndice = el('p', 'indice');
    legende.append(ligneCette, ligneTexte, ligneAussi, ligneIndice);
    cadre.append(image, legende);
    barre.append(ecoute, aide, serie.ronds);
    gauche.append(cadre, barre);
    droite.append(titre, reponses, pied);
    jeu.append(gauche, droite);



    /* ---- La série ---- */
    function tirer(derniers, { depuis, premiere }) {
      const theme = Scenes.THEMES.find(t => t.id === Reglages.choix.theme) || Reglages.themes()[0];
      niveau = Reglages.choix.niveaux.scenes;
      /* Le niveau choisit l'aide, et aussi les scènes : voir DEGRES. */
      const scenes = Scenes.duNiveau(theme, niveau), n = Math.min(Number(Reglages.valeurs.longueur), scenes.length);
      if (premiere) return scenes.slice(0, n);
      /* D'abord ce qu'on n'a pas vu depuis le plus longtemps, puis ce qui
         commence à ce niveau. */
      const l = melanger(scenes).sort((a, b) => derniers.lastIndexOf(a) - derniers.lastIndexOf(b) || Scenes.degre(b) - Scenes.degre(a));
      if (!depuis) return l.slice(0, n);
      return [depuis].concat(l.filter(x => x !== depuis)).slice(0, n);
    }

    function commencer(id) {
      premiereSerie = [];
      const [premiere, ...cles] = proposees(Scenes.situation(id, false), niveau), ordre = melanger(cles);
      ordre.splice(tirerPlace(cles.length + 1), 0, premiere);
      poser(id, false, ordre);
      q.premiere = premiere;
      if (niveau === 1) regarder(); else jouer();
    }

    function poser(id, si, ordre) {
      q = { id, ordre, s: Scenes.situation(id, si), essais: 0, tentees: new Set(), montree: '', trouvee: '', indice: niveau === 2, entouree: '' };
    }

    /* « Et si… ? » : une scène personnelle n'en a pas. */
    const changera = () => niveau === 4 && !q.s.si && !!q.s.bouton;

    function jouer() {
      serie.montrer('jeu');
      afficher();
      const s = q.s;
      annoncer([s.cette, s.texte, QUESTION].join(' '));
      if (niveau <= 2) parler([[voixSituation(), cadre]]);
    }

    function parler(phrases) {
      const avant = q, vue = serie.enCours();
      Serie.parler(phrases, () => q === avant && serie.enCours() === vue && !q.montree);
    }

    /* ---- Niveau 1 : la BD qui se passe bien, avant de choisir ---- */
    function bandeDe(s, cle) {
      const r = s.reponses[cle];
      return () => {
        const frais = Scenes.situation(s.id, s.si), f = frais.reponses[cle];
        return {
          titre: frais.titre,
          cases: [
            { image: Dessins.situation(frais), texte: [frais.cette, frais.texte].filter(Boolean).join(' '), voix: voixDepart(frais) },
            { image: Dessins.geste(frais, r.cle), texte: f.texte },
            { image: Dessins.suite(frais, r.cle), texte: f.suite, voix: voixSuite(f) }
          ]
        };
      };
    }

    function regarder(muet) {
      const b = Serie.bande(bandeDe(q.s, q.premiere)()), p = el('div', 'pied');
      p.append(bouton('À moi de choisir', 'suivant', () => { Lecture.arreter(); jouer(); }, 'plein'));
      modele.textContent = '';
      modele.append(el('p', 'consigne', 'Regarde d’abord. Ensuite, c’est à toi.'), b, p);
      serie.montrer('modele');
      if (!muet) { annoncer('Regarde d’abord la scène.'); parler(b.phrases()); }
    }

    /* ---- Afficher : tout se redessine à partir de q ---- */
    const voixSituation = () => voixDepart(q.s);

    function aussi() {
      if (!q.trouvee) return '';
      /* Au niveau 1 ou 2, B n'est pas proposée : on la montre ici. */
      const autres = Object.keys(q.s.reponses).filter(c => c !== q.trouvee && q.s.reponses[c].convient);
      return autres.length ? 'Ça va aussi : ' + autres.map(c => sansPoint(minuscule(q.s.reponses[c].texte))).join(', ou ').replace(/([^»])$/, '$1.') : '';
    }

    function afficher() {
      const s = q.s, r = q.montree && s.reponses[q.montree];
      jeu.dataset.si = s.si ? 'oui' : 'non';
      image.replaceChildren(r ? Dessins.suite(s, q.montree) : Dessins.situation(s));
      ligneCette.textContent = r ? '' : s.cette;
      ligneTexte.textContent = r ? r.suite : s.texte;
      ligneAussi.textContent = '';
      const a = aussi();
      if (a) { ligneAussi.innerHTML = icone('coche'); ligneAussi.append(el('span', '', a)); }
      const montrerIndice = q.indice && !q.trouvee && !!s.indice;
      ligneIndice.textContent = '';
      if (montrerIndice) { ligneIndice.innerHTML = icone('indice'); ligneIndice.append(el('span', '', s.indice)); }
      ligneCette.hidden = !ligneCette.textContent;
      ligneAussi.hidden = !a;
      ligneIndice.hidden = !montrerIndice;
      cadre.classList.toggle('convient', !!q.trouvee);
      aide.classList.toggle('reserve', q.indice || !!q.trouvee || !s.indice);

      reponses.textContent = '';
      reponses.dataset.n = q.ordre.length;
      q.ordre.forEach((cle, i) => reponses.append(ligneReponse(cle, i)));

      pied.textContent = '';
      if (q.trouvee && changera()) pied.append(bouton(s.bouton, '', etSi, 'plein et-si'));
      else if (q.trouvee) pied.append(bouton('Suivant', 'suivant', serie.avancer, 'plein'));
      else if (q.montree) pied.append(bouton('Essayer autre chose', 'retour', revenir, 'plein'));
      pied.hidden = !pied.firstChild;
      jeu.classList.toggle('repondu', !!q.trouvee);
    }

    function ligneReponse(cle, i) {
      const r = q.s.reponses[cle], ligne = el('div', 'reponse'), b = el('button', 'choisir');
      b.type = 'button';
      const geste = Dessins.geste(q.s, cle);
      b.append(...[geste].filter(Boolean), el('span', 'dire', r.texte));
      b.classList.toggle('sans-image', !geste);
      b.setAttribute('aria-keyshortcuts', String(i + 1));
      const juste = q.trouvee === cle;
      ligne.classList.toggle('juste', juste);
      ligne.classList.toggle('tentee', q.tentees.has(cle));
      ligne.classList.toggle('montree', q.montree === cle && !juste);
      ligne.classList.toggle('entouree', q.entouree === cle && !q.montree);
      if (juste) { b.insertAdjacentHTML('beforeend', '<i class="coche">' + icone('coche') + '</i>'); b.setAttribute('aria-label', r.texte + ' Réponse choisie.'); }
      else if (q.tentees.has(cle)) b.setAttribute('aria-label', r.texte + ' Déjà essayé.');
      if (q.trouvee) b.setAttribute('aria-disabled', 'true');
      b.addEventListener('click', () => choisir(cle));
      const h = el('button', 'haut-parleur voix-seule');
      h.type = 'button';
      h.innerHTML = icone('ecouter');
      h.setAttribute('aria-label', 'Écouter : ' + r.texte);
      h.addEventListener('click', () => Lecture.lire([[r.texte, ligne]]));
      ligne.append(b, h);
      ligne.dataset.cle = cle;
      return ligne;
    }

    /* La réponse touchée, puis sa suite : la même chose pour toutes les
       réponses, qu'elles conviennent ou non. */
    function phrasesReponse() {
      const r = q.s.reponses[q.montree];
      return [[r.texte, reponses.querySelector('[data-cle="' + r.cle + '"]')],
        [[voixSuite(r), aussi()].filter(Boolean).join(' '), cadre]];
    }

    /* ---- Répondre ---- */
    function choisir(cle) {
      if (q.trouvee || !q.ordre.includes(cle)) return;
      const r = q.s.reponses[cle];
      q.montree = cle;
      if (r.convient) {
        q.trouvee = cle;
        premiereSerie.push(bandeDe(q.s, cle));
        if (!changera()) serie.majRonds(true);
      } else {
        q.essais++;
        q.tentees.add(cle);
        if (q.essais >= 2) q.indice = true;
        if (q.essais >= 3) q.entouree = q.ordre.find(c => q.s.reponses[c].convient);
      }
      afficher();
      jeu.scrollTop = 0;   /* c'est dans la case que tout se passe */
      pied.firstChild.focus({ preventScroll: true });
      const phrase = [voixSuite(r), aussi()].filter(Boolean).join(' '), aider = !r.convient && q.essais === 2 && !!q.s.indice;
      annoncer(phrase + (aider ? ' Un indice : ' + q.s.indice : ''));
      const lire = () => {
        if (parle()) Lecture.lire(phrasesReponse().concat(aider ? [[q.s.indice, ligneIndice]] : []));
        else Lecture.arreter();
      };
      if (r.convient) Serie.sonner(lire); else lire();
    }

    function revenir() {
      Lecture.arreter();
      q.montree = '';
      afficher();
      jeu.focus({ preventScroll: true });
      annoncer([q.s.cette, q.s.texte, q.entouree ? 'Une réponse qui convient est entourée.' : QUESTION].filter(Boolean).join(' '));
    }

    /* Une chose change. Les réponses restent les mêmes, à la même place. */
    function etSi() {
      Lecture.arreter();
      poser(q.id, true, q.ordre);
      jeu.scrollTop = 0;
      jouer();
    }

    function ecouter() {
      if (q.montree) {
        Lecture.lire(phrasesReponse());
        return;
      }
      const lignes = [...reponses.children];
      const phrases = [[voixSituation(), cadre]];
      if (q.indice && q.s.indice) phrases.push([q.s.indice, ligneIndice]);
      Lecture.lire(phrases.concat(q.ordre.map((c, i) => [q.s.reponses[c].texte, lignes[i]])));
    }

    function touche(e) {
      const vue = serie.enCours(), chiffre = /^(?:Digit|Numpad)([1-4])$/.exec(e.code);
      const sur = document.activeElement, surBouton = sur && /^(BUTTON|A)$/.test(sur.tagName);
      if (e.key.toLowerCase() === 'e') {
        if (vue === 'jeu') ecouter(); else { const b = hote.querySelector('.vue:not([hidden]) .voix-seule'); if (b) b.click(); }
      } else if (e.key === 'Enter' && !surBouton) {
        const b = hote.querySelector('.vue:not([hidden]) .pied .plein');
        if (b) { e.preventDefault(); b.click(); }
      } else if (vue === 'jeu' && chiffre && q.ordre[chiffre[1] - 1]) choisir(q.ordre[chiffre[1] - 1]);
    }

    return {
      nouvelle: o => serie.nouvelle(o), touche,
      arreter: Lecture.arreter,
      /* L'apparence de « Moi » ou la personne proche a changé. */
      redessiner() {
        if (!q) return;
        if (!Scenes.existe(q.id)) { serie.nouvelle(); return; }
        q.s = Scenes.situation(q.id, q.s.si);
        if (serie.enCours() === 'jeu') afficher();
        else if (serie.enCours() === 'modele') regarder(true);
        else serie.redessiner();
      }
    };
  }

  Jeux.scenes = {
    nom: 'Scènes', description: 'Choisir quoi faire, et voir la suite.', creer,
    /* L'image du menu : je me demande quoi faire. */
    image() {
      const { moi, lui } = Dessins.outils;
      return Theatre.dessiner({ decor: 'bus', plan: [lui('dame'), moi({})], style: { taille: 36 } }, { pense: { moi: '?' } });
    },
    niveaux: ['Des scènes simples. On regarde d’abord, puis on choisit entre 2 réponses.', 'D’autres scènes. 3 réponses, avec un indice.', 'Deviner ce que l’autre ressent. 4 réponses.', 'Toutes les scènes, même les plus difficiles. 4 réponses, puis une chose change.']
  };
})(window);
