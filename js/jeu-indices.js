/* jeu-indices.js — un signe, plusieurs sens possibles.

   Un signe n'a pas un seul sens : quel que soit le sens choisi, on montre aussi
   l'autre, et la fin est toujours la même, « Pour savoir, je peux demander. »
   Au niveau 4, le signe n'est plus décrit, puis on le touche sur l'image. */
(function (global) {
  'use strict';

  const { el, icone, bouton, melanger, tirerPlace, annoncer, parle, Lecture } = Serie;
  const { MOTS } = Indices;

  const PROPOSES = { 1: ['A', 'C'], 2: ['A', 'C', 'D'], 3: ['A', 'B', 'C', 'D'], 4: ['A', 'B', 'C', 'D'] };
  const REGARDE = 'Regarde bien l’image.';

  const convient = cle => cle === 'A' || cle === 'B';
  const minuscule = t => t[0].toLowerCase() + t.slice(1);
  const peut = (s, cle) => MOTS.peut + minuscule(s.sens[cle]);
  const aussi = (s, cle) => MOTS.aussi + minuscule(s.sens[cle === 'A' ? 'B' : 'A']);
  const demander = s => MOTS.savoir + ' Je dis : ' + s.demande;

  function creer(hote, options) {
    let q = null, niveau = 1, jouees = [], imageLa = '';
    const serie = Serie.creer(hote, { mot: 'Signe', tirer, commencer, bandes: () => jouees, autreChose: options.autreChose });
    const { modele, jeu } = serie.vues;

    /* ---- La même page que Scènes ---- */
    const gauche = el('div', 'gauche'), droite = el('div', 'droite');
    const cadre = el('figure', 'case'), image = el('div', 'image'), legende = el('figcaption', 'legende');
    const barre = el('div', 'barre'), pied = el('div', 'pied');
    const ecoute = bouton('Écouter', 'ecouter', ecouter), aide = bouton('Une aide', 'indice', aider);
    ecoute.classList.add('voix-seule');
    const titre = el('h2', 'question'), reponses = el('div', 'reponses');
    const ligneTexte = el('p', 'texte'), ligneAussi = el('p', 'texte'), ligneSavoir = el('p', 'savoir'), ligneAide = el('p', 'indice');
    legende.append(ligneTexte, ligneAussi, ligneSavoir, ligneAide);
    cadre.append(image, legende);
    barre.append(ecoute, aide, serie.ronds);
    gauche.append(cadre, barre);
    droite.append(titre, reponses, pied);
    jeu.append(gauche, droite);

    /* ---- La série ---- */
    function tirer(derniers, { depuis, premiere }) {
      niveau = Reglages.choix.niveaux.indices;
      const signes = Indices.duNiveau(niveau), n = Math.min(Number(Reglages.valeurs.longueur), signes.length);
      if (premiere) return signes.slice(0, n);
      const l = melanger(signes).sort((a, b) => derniers.lastIndexOf(a) - derniers.lastIndexOf(b));
      return (depuis ? [depuis].concat(l.filter(x => x !== depuis)) : l).slice(0, n);
    }

    function commencer(id) {
      jouees = [];
      const ordre = melanger(PROPOSES[niveau].slice(1));
      ordre.splice(tirerPlace(ordre.length + 1), 0, 'A');
      imageLa = '';
      q = { id, s: Indices.signe(id), ordre, toucher: false, trouvee: '', zone: false, ...neuf() };
      if (niveau === 1) regarder(); else jouer();
    }
    /* Ce qui repart de zéro à chaque question. */
    const neuf = () => ({ essais: 0, tentees: new Set(), montree: '', aide: niveau === 2, entouree: false });

    function jouer() {
      serie.montrer('jeu');
      afficher();
      annoncer([niveau === 4 ? REGARDE : q.s.voit, q.s.question].join(' '));
      if (niveau <= 2) parler([[q.s.voit, cadre]]);
    }

    function parler(phrases) {
      const avant = q, vue = serie.enCours();
      Serie.parler(phrases, () => q === avant && serie.enCours() === vue && !q.montree);
    }

    /* ---- La petite BD : le signe, ses deux sens, ma question ---- */
    const bandeDe = (id, cle) => () => {
      const s = Indices.signe(id);
      return {
        titre: s.titre,
        cases: [
          { image: Dessins.signe(s), texte: s.voit },
          { image: Dessins.sens(s, cle), texte: peut(s, cle) + ' ' + aussi(s, cle) },
          { image: Dessins.demande(s), texte: MOTS.savoir, voix: demander(s) }
        ]
      };
    };

    function regarder(muet) {
      const b = Serie.bande(bandeDe(q.id, 'A')()), p = el('div', 'pied');
      p.append(bouton('À moi de choisir', 'suivant', () => { Lecture.arreter(); jouer(); }, 'plein'));
      modele.textContent = '';
      modele.append(el('p', 'consigne', 'Regarde d’abord. Ensuite, c’est à toi.'), b, p);
      serie.montrer('modele');
      if (!muet) { annoncer('Regarde d’abord le signe.'); parler(b.phrases()); }
    }

    /* ---- Afficher : tout se redessine à partir de q ---- */
    const fini = () => niveau === 4 ? q.zone : !!q.trouvee;

    function afficher() {
      const s = q.s, trouve = q.trouvee && !q.toucher;
      const vue = fini() && !q.toucher ? 'demande' : q.toucher ? 'zones' : 'signe';
      if (vue !== imageLa) {
        image.replaceChildren(vue === 'demande' ? Dessins.demande(s) : Dessins.signe(s));
        if (vue === 'zones') poserZones();
        imageLa = vue;
      }
      if (q.toucher) majZones();

      ligneTexte.textContent = q.zone ? s.voit : trouve ? peut(s, q.trouvee) : q.montree ? (q.toucher ? MOTS.ailleurs : MOTS.rien) : niveau === 4 ? REGARDE : s.voit;
      ligneAussi.textContent = trouve ? aussi(s, q.trouvee) : '';
      /* Sur l'image à toucher, il n'y a pas ma bulle : la question est écrite. */
      ligneSavoir.textContent = !fini() ? '' : q.toucher ? MOTS.savoir.replace('.', ' :') + ' «\u00a0' + s.demande + '\u00a0»' : MOTS.savoir;
      const ici = q.aide && !trouve && !q.zone;
      ligneAide.textContent = '';
      if (ici) { ligneAide.innerHTML = icone('indice'); ligneAide.append(el('span', '', s.regarde)); }
      ligneAussi.hidden = !ligneAussi.textContent;
      ligneSavoir.hidden = !ligneSavoir.textContent;
      ligneAide.hidden = !ici;
      cadre.classList.toggle('convient', !!trouve || q.zone);
      aide.classList.toggle('reserve', q.aide || !!trouve || q.zone);

      titre.textContent = q.toucher ? MOTS.touche : s.question;
      reponses.textContent = '';
      reponses.dataset.n = q.toucher ? 1 : q.ordre.length;
      (q.toucher ? [q.trouvee] : q.ordre).forEach((cle, i) => reponses.append(ligneReponse(cle, i)));

      pied.textContent = '';
      if (fini()) pied.append(bouton('Suivant', 'suivant', serie.avancer, 'plein'));
      else if (trouve) pied.append(bouton('À quoi je le vois ?', 'chercher', toucher, 'plein'));
      else if (q.montree && !q.toucher) pied.append(bouton('Essayer autre chose', 'retour', revenir, 'plein'));
      pied.hidden = !pied.firstChild;
      jeu.classList.toggle('repondu', !!q.trouvee);
      jeu.classList.toggle('a-toucher', q.toucher);
    }

    function ligneReponse(cle, i) {
      const texte = q.s.sens[cle], ligne = el('div', 'reponse'), b = el('button', 'choisir');
      b.type = 'button';
      b.append(Dessins.sens(q.s, cle), el('span', 'dire', texte));
      const juste = q.trouvee === cle, tentee = !q.trouvee && q.tentees.has(cle);
      if (!q.toucher) b.setAttribute('aria-keyshortcuts', String(i + 1));
      ligne.classList.toggle('juste', juste);
      ligne.classList.toggle('tentee', tentee);
      ligne.classList.toggle('montree', q.montree === cle && !juste);
      ligne.classList.toggle('entouree', q.entouree && cle === 'A' && !q.montree && !q.trouvee);
      if (juste) { b.insertAdjacentHTML('beforeend', '<i class="coche">' + icone('coche') + '</i>'); b.setAttribute('aria-label', texte + ' Réponse choisie.'); }
      else if (tentee) b.setAttribute('aria-label', texte + ' Déjà essayé.');
      if (q.trouvee) b.setAttribute('aria-disabled', 'true');
      b.addEventListener('click', () => choisir(cle));
      const h = el('button', 'haut-parleur voix-seule');
      h.type = 'button';
      h.innerHTML = icone('ecouter');
      h.setAttribute('aria-label', 'Écouter : ' + texte);
      h.addEventListener('click', () => Lecture.lire([[texte, ligne]]));
      ligne.append(b, h);
      ligne.dataset.cle = cle;
      return ligne;
    }

    /* Compter un essai : l'aide vient au deuxième, la réponse entourée au troisième. */
    function essayer(quoi) {
      q.essais++;
      q.tentees.add(quoi);
      const aide = q.essais === 2 && !q.aide;
      if (q.essais >= 2) q.aide = true;
      if (q.essais >= 3) q.entouree = true;
      return aide;
    }

    /* ---- Quel sens ? Toute réponse touchée est lue, puis ce qu'on en voit. ---- */
    function phrasesReponse() {
      const s = q.s, l = [[s.sens[q.montree], reponses.querySelector('[data-cle="' + q.montree + '"]')]];
      if (!q.trouvee) return l.concat([[MOTS.rien, ligneTexte]]);
      l.push([peut(s, q.trouvee), ligneTexte], [aussi(s, q.trouvee), ligneAussi]);
      return fini() ? l.concat([[demander(s), ligneSavoir]]) : l;
    }

    function choisir(cle) {
      if (q.trouvee || !q.ordre.includes(cle)) return;
      let aider = false;
      q.montree = cle;
      if (convient(cle)) {
        q.trouvee = cle;
        jouees.push(bandeDe(q.id, cle));
        if (fini()) serie.majRonds(true);
      } else aider = essayer(cle);
      afficher();
      jeu.scrollTop = 0;
      pied.firstChild.focus({ preventScroll: true });
      dire(phrasesReponse(), aider, !!q.trouvee);
    }

    /* Le premier morceau est ce qu'on vient de toucher : un lecteur d'écran l'a déjà dit. */
    function dire(phrases, aider, bien) {
      if (aider) phrases.push([q.s.regarde, ligneAide]);
      annoncer(phrases.slice(1).map(p => p[0]).join(' '));
      const lire = () => { if (parle()) Lecture.lire(phrases); else Lecture.arreter(); };
      if (bien) Serie.sonner(lire); else lire();
    }

    function revenir() {
      Lecture.arreter();
      q.montree = '';
      afficher();
      jeu.focus({ preventScroll: true });
      annoncer([niveau === 4 ? REGARDE : q.s.voit, q.entouree ? 'Une réponse possible est entourée.' : q.s.question].join(' '));
    }

    /* ---- Niveau 4 : « Touche ce qui te le dit. » ---- */
    function toucher() {
      Lecture.arreter();
      Object.assign(q, neuf(), { toucher: true });
      afficher();
      jeu.scrollTop = 0;
      jeu.focus({ preventScroll: true });
      annoncer(MOTS.touche);
      if (parle()) Lecture.lire([[MOTS.touche, titre]]);
    }

    function poserZones() {
      const svg = image.firstChild, places = Dessins.zones(q.s);
      svg.setAttribute('role', 'group');
      /* De gauche à droite : au clavier, la bonne n'est pas toujours la première. */
      places.map((p, i) => [p, i]).sort((a, b) => a[0][0] - b[0][0]).forEach(([[x, y, l, h], i]) => {
        const z = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        for (const [k, v] of Object.entries({ x, y, width: l, height: h, rx: 18, class: 'zone', role: 'button', tabindex: 0, 'data-zone': i })) z.setAttribute(k, v);
        z.addEventListener('click', () => montrerZone(i));
        z.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); montrerZone(i); } });
        svg.append(z);
      });
    }

    function majZones() {
      image.querySelectorAll('.zone').forEach(z => {
        const i = Number(z.dataset.zone), bonne = i === 0;
        z.classList.toggle('juste', q.zone && bonne);
        z.classList.toggle('tentee', q.tentees.has(i));
        z.classList.toggle('entouree', q.entouree && !q.zone && bonne);
        z.setAttribute('aria-label', q.s.zones[i] + (q.zone && bonne ? '. Réponse choisie.' : q.tentees.has(i) ? '. Déjà essayé.' : ''));
        if (q.zone) { z.setAttribute('aria-disabled', 'true'); z.setAttribute('tabindex', -1); }
      });
    }

    function phrasesZone() {
      const nom = [q.s.zones[q.montree] + '.', cadre];
      return q.zone ? [nom, [q.s.voit, ligneTexte], [demander(q.s), ligneSavoir]] : [nom, [MOTS.ailleurs, ligneTexte]];
    }

    function montrerZone(i) {
      if (q.zone) return;
      let aider = false;
      q.montree = String(i);
      if (i === 0) { q.zone = true; serie.majRonds(true); } else aider = essayer(i);
      afficher();
      if (q.zone) pied.firstChild.focus({ preventScroll: true });
      dire(phrasesZone(), aider, q.zone);
    }

    /* ---- L'aide et l'écoute ---- */
    function aider() {
      q.aide = true;
      afficher();
      annoncer(q.s.regarde);
      if (parle()) Lecture.lire([[q.s.regarde, ligneAide]]);
    }

    function ecouter() {
      if (q.montree) { Lecture.lire(q.toucher ? phrasesZone() : phrasesReponse()); return; }
      const phrases = [[ligneTexte.textContent, ligneTexte]];
      if (q.aide) phrases.push([q.s.regarde, ligneAide]);
      phrases.push([titre.textContent, titre]);
      if (!q.toucher) q.ordre.forEach((c, i) => phrases.push([q.s.sens[c], reponses.children[i]]));
      Lecture.lire(phrases);
    }

    function touche(e) {
      const vue = serie.enCours(), chiffre = /^(?:Digit|Numpad)([1-4])$/.exec(e.code);
      const sur = document.activeElement, surBouton = sur && (/^(BUTTON|A)$/.test(sur.tagName) || sur.matches('.zone'));
      if (e.key.toLowerCase() === 'e') {
        if (vue === 'jeu') ecouter(); else { const b = hote.querySelector('.vue:not([hidden]) .voix-seule'); if (b) b.click(); }
      } else if (e.key === 'Enter' && !surBouton) {
        const b = hote.querySelector('.vue:not([hidden]) .pied .plein');
        if (b) { e.preventDefault(); b.click(); }
      } else if (vue === 'jeu' && !q.toucher && chiffre && q.ordre[chiffre[1] - 1]) choisir(q.ordre[chiffre[1] - 1]);
    }

    return {
      nouvelle: o => serie.nouvelle(o), touche,
      arreter: Lecture.arreter,
      /* Une apparence ou un prénom a changé. */
      redessiner() {
        if (!q) return;
        q.s = Indices.signe(q.id);
        imageLa = '';
        if (serie.enCours() === 'jeu') afficher();
        else if (serie.enCours() === 'modele') regarder(true);
        else serie.redessiner();
      }
    };
  }

  Jeux.indices = {
    nom: 'Indices', description: 'Chercher ce qu’un signe peut vouloir dire.', creer,
    image: () => Dessins.signe(Indices.signe('baille')),
    niveaux: ['Des signes simples. On regarde d’abord, puis on choisit entre 2 réponses.', 'D’autres signes. 3 réponses, avec une aide pour regarder.', 'Tous les signes. 4 réponses. Deux sont possibles.', 'Le signe n’est plus décrit. Ensuite, on le touche sur l’image.']
  };
})(window);
