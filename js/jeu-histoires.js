/* jeu-histoires.js — remettre une histoire dans l'ordre.

   Toucher une carte la pose dans la première place libre ; toucher une carte
   posée la reprend. On peut aussi les faire glisser, vers la place qu'on
   veut ; ce n'est jamais obligé. « J'ai fini » garde les cartes bien placées
   et rend les autres. Rien n'est compté à l'écran. */
(function (global) {
  'use strict';

  const { el, icone, bouton, melanger, tirerPlace, annoncer, parle, parler, Lecture } = Serie;
  const CONSIGNE = 'Remets l’histoire dans l’ordre.';
  /* La main se montre une fois, jusqu'à ce qu'on recharge la page. */
  let gesteVu = false;

  /* Une petite BD de l'histoire entière, pour la page « Fini ». */
  const bandeDe = cle => () => {
    const h = Histoires.histoire(cle);
    return { titre: h.titre, fin: h.fin, cases: h.cartes.map((c, i) => ({ image: Dessins.carte(h, i), texte: c.texte, voix: c.voix })) };
  };

  function creer(hote, options) {
    let q = null, niveau = 1;
    const serie = Serie.creer(hote, {
      tirer, commencer, bandes: () => [bandeDe(q.h.cle)], autreChose: options.autreChose,
      motFin: 'L’histoire est dans l’ordre. Fini.',
      /* À la fin, l'histoire se lit en entier. */
      finir: ([b]) => {
        const lire = () => { if (parle()) Lecture.lire(b.phrases()); };
        /* Au niveau 4, les notes ont déjà sonné pour l'ordre et pour la question. */
        if (niveau === 4 && q.h.question) lire(); else Serie.sonner(lire);
      }
    });
    const { jeu } = serie.vues;
    jeu.classList.replace('vue-jeu', 'vue-ordre');

    const tete = el('div', 'ordre-tete'), titre = el('h2', 'question'), barre = el('div', 'barre');
    const ecoute = bouton('Écouter', 'ecouter', ecouter), aide = bouton('Un indice', 'indice', indice);
    ecoute.classList.add('voix-seule');
    barre.append(ecoute, aide);
    tete.append(titre, barre);
    const modele = el('div', 'modele'), mot = el('p', 'mot'), places = el('ol', 'places'), cartes = el('div', 'cartes');
    const zone = el('div', 'interroge'), pied = el('div', 'pied');
    jeu.append(tete, modele, places, mot, cartes, zone, pied);

    /* Quand l'histoire défile, le doigt doit d'abord pouvoir la faire monter :
       au doigt, on touche. À la souris, on glisse toujours. */
    function mesurer() { jeu.classList.toggle('defile', jeu.scrollHeight > jeu.clientHeight + 1); }
    new ResizeObserver(mesurer).observe(jeu);

    const libres = () => [...places.children].filter((li, i) => q.places[i] === null);

    /* Rend faux si on n'est pas en train de ranger : ce sera pour plus tard. */
    function montrerGeste(oui) {
      if (!oui || !q) return false;
      const de = cartes.querySelectorAll('.poser'), vers = libres()[0];
      if (q.etape !== 'ordre' || serie.enCours() !== 'jeu' || !de.length || !vers) return false;
      gesteVu = true;
      const g = { de: [de[0], de[de.length - 1]], immobile: Reglages.valeurs.confort === 'non' };
      if (!jeu.classList.contains('defile')) g.vers = vers;
      Reperes.geste(g);
      return true;
    }

    /* ---- Une série, c'est une histoire ---- */
    function tirer(derniers, { depuis, premiere }) {
      niveau = Reglages.choix.niveaux.histoires;
      const l = Histoires.duNiveau(niveau);
      if (depuis) return [depuis];
      if (premiere) return [l[0]];
      return [melanger(l).sort((a, b) => derniers.lastIndexOf(a) - derniers.lastIndexOf(b))[0]];
    }

    function commencer(cle) {
      const h = Histoires.histoire(cle), n = h.cartes.length;
      const reste = h.cartes.map(c => c.rang).slice(niveau === 2 ? 1 : 0);
      let melange = melanger(reste);
      /* Jamais déjà dans l'ordre. À deux cartes, on laisse le hasard : sinon
         l'ordre serait toujours l'inverse. */
      while (reste.length > 2 && melange.every((r, i) => r === reste[i])) melange = melanger(reste);
      q = { h, melange, places: Array(n).fill(null), fixes: new Set(), pile: [], essais: 0, mot: '', montre: null, etape: 'ordre', reponses: [], tentees: new Set(), trouvee: false };
      if (niveau === 2) { q.places[0] = 0; q.fixes.add(0); }
      serie.montrer('jeu');
      afficher();
      annoncer(h.titre + '. ' + CONSIGNE);
      montrerGeste(Reglages.valeurs.geste === 'oui' && !gesteVu);
      const figures = [...modele.querySelectorAll('.modele-case')], avant = q;
      const valable = () => q === avant && serie.enCours() === 'jeu' && !q.pile.length && !q.essais;
      if (niveau === 1) parler([[h.titre + '.', titre], ...h.cartes.map((c, i) => [c.voix, figures[i]]), [CONSIGNE, titre]], valable);
      else if (niveau === 2) parler([[h.titre + '. ' + CONSIGNE, titre], [h.cartes[0].voix, places.children[0]]], valable);
    }

    /* ---- Afficher : tout se redessine à partir de q ---- */
    function dedans(c) {
      const t = el('span', 'dire', c.texte);
      if (c.pensee) { const p = el('span', 'pensee', ' 💭'); p.setAttribute('aria-hidden', 'true'); t.append(p); }
      const s = Dessins.carte(q.h, c.rang);
      s.setAttribute('aria-hidden', 'true');
      return [s, t];
    }

    function hautParleur(texte, voix, ou) {
      const h = el('button', 'haut-parleur voix-seule');
      h.type = 'button';
      h.innerHTML = icone('ecouter');
      h.setAttribute('aria-label', 'Écouter : ' + texte);
      h.addEventListener('click', () => Lecture.lire([[voix, ou]]));
      return h;
    }

    function afficher() {
      const n = q.h.cartes.length, question = q.etape === 'question';
      jeu.dataset.etape = q.etape;
      jeu.dataset.niveau = niveau;
      jeu.style.setProperty('--n', n);
      titre.replaceChildren(el('strong', '', q.h.titre), ' ', el('span', '', question ? 'L’histoire est dans l’ordre.' : CONSIGNE));

      modele.hidden = niveau !== 1 || question;
      modele.replaceChildren(...(modele.hidden ? [] : [el('p', 'modele-nom', 'Le modèle')].concat(q.h.cartes.map((c, i) => {
        const f = el('figure', 'modele-case');
        f.append(Dessins.carte(q.h, i), el('b', 'numero', String(i + 1)));
        return f;
      }))));

      places.replaceChildren(...q.places.map((r, i) => {
        const li = el('li', 'place'), num = el('b', 'numero', String(i + 1));
        num.setAttribute('aria-hidden', 'true');
        if (r === null) { li.append(num); li.setAttribute('aria-label', 'Place ' + (i + 1) + ', libre'); return li; }
        const c = q.h.cartes[r], fixe = q.fixes.has(r), b = el(question ? 'div' : 'button', 'posee');
        b.append(...dedans(c), num);
        if (!question) {
          b.type = 'button';
          b.setAttribute('aria-label', 'Place ' + (i + 1) + ' : ' + c.texte + (fixe ? ' Bien placée.' : ' Reprendre cette carte.'));
          if (fixe) b.setAttribute('aria-disabled', 'true');
          b.addEventListener('click', () => reprendre(i));
          /* Vers une autre place libre, ou de retour avec les autres cartes. */
          if (!fixe) Glisser.glisser(b, {
            actif: () => q.etape === 'ordre',
            zones: () => libres().concat(cartes),
            deposer: z => z === cartes ? reprendre(i) : deplacer(i, [...places.children].indexOf(z))
          });
        }
        li.classList.add('pleine');
        li.classList.toggle('fixe', fixe && !question);
        li.classList.toggle('entouree', q.montre === r || (question && q.tentees.size > 0 && !q.trouvee && q.h.question.regarde.includes(i + 1)));
        if (fixe && !question) b.insertAdjacentHTML('beforeend', '<i class="coche">' + icone('coche') + '</i>');
        li.append(b);
        return li;
      }));

      mot.textContent = q.mot;
      mot.hidden = !q.mot || question;

      cartes.hidden = question;
      cartes.replaceChildren(...(question ? [] : q.melange.map((r, i) => {
        const c = q.h.cartes[r], d = el('div', 'carte');
        if (q.places.includes(r)) { d.classList.add('partie'); return d; }
        const b = el('button', 'poser');
        b.type = 'button';
        b.append(...dedans(c));
        b.setAttribute('aria-keyshortcuts', String(i + 1));
        b.setAttribute('aria-label', c.texte);
        b.addEventListener('click', () => poser(r));
        Glisser.glisser(b, { actif: () => q.etape === 'ordre', zones: libres, deposer: z => poser(r, [...places.children].indexOf(z)) });
        d.dataset.rang = r;
        d.classList.toggle('entouree', q.montre === r);
        d.append(b, hautParleur(c.texte, c.voix, d));
        return d;
      })));
      aide.classList.toggle('reserve', question || !q.places.includes(null));
      interroger();

      pied.replaceChildren();
      if (question) { if (q.trouvee) pied.append(bouton('Suivant', 'suivant', serie.avancer, 'plein')); }
      else if (!q.places.includes(null)) pied.append(bouton('J’ai fini', 'coche', verifier, 'plein'));
      pied.hidden = !pied.firstChild;
      mesurer();
    }

    /* Le clavier reste où il était : la carte suivante, ou le bouton du bas. */
    function garderPlace(faire) {
      const dans = jeu.contains(document.activeElement);
      faire();
      afficher();
      if (dans) (pied.querySelector('.plein') || cartes.querySelector('.entouree .poser') || cartes.querySelector('.poser') || zone.querySelector('.choisir') || jeu).focus({ preventScroll: true });
    }

    /* ---- Poser, reprendre, vérifier ---- */
    function poser(r, visee) {
      const i = visee === undefined ? q.places.indexOf(null) : visee;
      if (q.etape !== 'ordre' || i < 0 || q.places[i] !== null || q.places.includes(r)) return;
      garderPlace(() => { q.places[i] = r; q.pile.push(r); q.montre = null; q.mot = ''; });
      annoncer('Place ' + (i + 1) + ' : ' + q.h.cartes[r].texte);
      if (parle()) Lecture.lire([[q.h.cartes[r].voix, places.children[i]]]); else Lecture.arreter();
    }

    function deplacer(i, j) {
      const r = q.places[i];
      if (r === null || q.fixes.has(r) || q.places[j] !== null) return;
      Lecture.arreter();
      garderPlace(() => { q.places[i] = null; q.places[j] = r; q.montre = null; q.mot = ''; });
      annoncer('Place ' + (j + 1) + ' : ' + q.h.cartes[r].texte);
    }

    function reprendre(i) {
      const r = q.places[i];
      if (r === null || q.fixes.has(r) || q.etape !== 'ordre') return;
      Lecture.arreter();
      garderPlace(() => { q.places[i] = null; q.pile = q.pile.filter(x => x !== r); q.montre = null; q.mot = ''; });
      annoncer('Carte reprise. La place ' + (i + 1) + ' est libre.');
    }

    function verifier() {
      if (q.etape !== 'ordre' || q.places.includes(null)) return;
      Lecture.arreter();
      if (q.places.every((r, i) => r === i)) {
        /* La question du niveau 4 : une histoire personnelle n'en a pas. */
        if (niveau !== 4 || !q.h.question) { serie.avancer(); return; }
        const autres = tirerPlace(2);
        garderPlace(() => { q.etape = 'question'; q.montre = null; q.reponses = autres ? ['autre', 'convient'] : ['convient', 'autre']; });
        jeu.scrollTop = 0;
        annoncer('L’histoire est dans l’ordre. ' + q.h.question.texte);
        Serie.sonner(() => {});
        return;
      }
      garderPlace(() => {
        q.essais++;
        const avant = q.fixes.size;
        q.places.forEach((r, i) => { if (r === i) q.fixes.add(r); else q.places[i] = null; });
        q.pile = [];
        const n = q.fixes.size;
        q.mot = n === avant ? 'Ces cartes reviennent. Essaie un autre ordre.'
          : n === 1 ? 'Une carte est à sa place. Les autres reviennent.' : n + ' cartes sont à leur place. Les autres reviennent.';
        /* Au deuxième essai, la première carte qui manque se pose toute seule. */
        if (q.essais >= 2) {
          const i = q.places.indexOf(null);
          q.places[i] = i;
          q.fixes.add(i);
          q.mot = 'La carte ' + (i + 1) + ' est posée. Continue avec les autres.';
        }
      });
      jeu.scrollTop = 0;
      annoncer(q.mot);
      if (parle()) Lecture.lire([[q.mot, mot]]);
    }

    /* L'indice entoure la carte qui va à la première place libre. */
    function indice() {
      const i = q.places.indexOf(null);
      if (i < 0) return;
      q.montre = i;
      q.mot = q.places.includes(i) ? 'La carte entourée va plutôt à la place ' + (i + 1) + '.' : 'La carte entourée va à la place ' + (i + 1) + '.';
      afficher();
      const e = jeu.querySelector('.entouree');
      if (e) e.scrollIntoView({ block: 'nearest' });
      annoncer(q.mot + ' ' + q.h.cartes[i].texte);
      if (parle()) Lecture.lire([[q.mot, mot], [q.h.cartes[i].voix, e]]);
    }

    /* ---- La question du niveau 4 : ce que l'autre pense ou sait ---- */
    function interroger() {
      zone.hidden = q.etape !== 'question';
      zone.replaceChildren();
      if (zone.hidden) return;
      const d = q.h.question, liste = el('div', 'reponses'), suite = el('p', 'suite-question');
      q.reponses.forEach((cle, i) => {
        const ligne = el('div', 'reponse'), b = el('button', 'choisir'), juste = q.trouvee && cle === 'convient';
        b.type = 'button';
        b.append(el('span', 'dire', d[cle]));
        b.setAttribute('aria-keyshortcuts', String(i + 1));
        ligne.classList.toggle('juste', juste);
        ligne.classList.toggle('tentee', q.tentees.has(cle));
        if (juste) { b.insertAdjacentHTML('beforeend', '<i class="coche">' + icone('coche') + '</i>'); b.setAttribute('aria-label', d[cle] + ' Réponse choisie.'); }
        else if (q.tentees.has(cle)) b.setAttribute('aria-label', d[cle] + ' Déjà essayé.');
        if (q.trouvee) b.setAttribute('aria-disabled', 'true');
        b.addEventListener('click', () => repondre(cle));
        ligne.append(b, hautParleur(d[cle], d[cle], ligne));
        ligne.dataset.cle = cle;
        liste.append(ligne);
      });
      suite.textContent = q.trouvee ? d.suite : q.tentees.size ? d.aide : '';
      suite.classList.toggle('convient', q.trouvee);
      suite.hidden = !suite.textContent;
      zone.append(el('h3', 'question', d.texte), liste, suite);
      zone.classList.toggle('repondu', q.trouvee);
    }

    function repondre(cle) {
      if (q.trouvee || q.etape !== 'question') return;
      const d = q.h.question, bien = cle === 'convient';
      garderPlace(() => { if (bien) q.trouvee = true; else q.tentees.add(cle); });
      const texte = bien ? d.suite : d.aide;
      annoncer(texte);
      const lire = () => {
        if (parle()) Lecture.lire([[d[cle], zone.querySelector('[data-cle="' + cle + '"]')], [texte, zone.querySelector('.suite-question')]]);
        else Lecture.arreter();
      };
      if (bien) Serie.sonner(lire); else lire();
    }

    function ecouter() {
      if (q.etape === 'question') {
        const d = q.h.question, phrases = [[d.texte, zone.querySelector('.question')]];
        const suite = zone.querySelector('.suite-question');
        if (!q.trouvee) q.reponses.forEach(cle => phrases.push([d[cle], zone.querySelector('[data-cle="' + cle + '"]')]));
        if (!suite.hidden) phrases.push([suite.textContent, suite]);
        Lecture.lire(phrases);
        return;
      }
      /* D'abord ce qui est posé, puis les cartes qui restent, comme à l'écran. */
      const phrases = [[q.h.titre + '. ' + CONSIGNE, titre]];
      q.places.forEach((r, i) => { if (r !== null) phrases.push([q.h.cartes[r].voix, places.children[i]]); });
      cartes.querySelectorAll('[data-rang]').forEach(d => phrases.push([q.h.cartes[d.dataset.rang].voix, d]));
      Lecture.lire(phrases);
    }

    function touche(e) {
      const vue = serie.enCours(), chiffre = /^(?:Digit|Numpad)([1-6])$/.exec(e.code);
      const sur = document.activeElement, surBouton = sur && /^(BUTTON|A)$/.test(sur.tagName);
      if (e.key.toLowerCase() === 'e') {
        if (vue === 'jeu') ecouter(); else { const b = hote.querySelector('.vue:not([hidden]) .voix-seule'); if (b) b.click(); }
      } else if (vue !== 'jeu') return;
      else if (e.key === 'Enter' && !surBouton) {
        const b = pied.querySelector('.plein');
        if (b) { e.preventDefault(); b.click(); }
      } else if (e.key === 'Backspace' && q.pile.length) {
        e.preventDefault();
        reprendre(q.places.indexOf(q.pile[q.pile.length - 1]));
      } else if (chiffre && q.etape === 'question') { if (q.reponses[chiffre[1] - 1]) repondre(q.reponses[chiffre[1] - 1]); }
      else if (chiffre && q.melange[chiffre[1] - 1] !== undefined) poser(q.melange[chiffre[1] - 1]);
    }

    return {
      nouvelle: o => serie.nouvelle(o), touche,
      encours: () => q ? q.h.cle : '',
      revoirGeste() { if (!montrerGeste(true)) gesteVu = false; },
      oublierGeste() { gesteVu = false; },
      arreter: Lecture.arreter,
      redessiner() {
        if (!q) return;
        if (!Histoires.existe(q.h.cle)) { serie.nouvelle(); return; }
        q.h = Histoires.histoire(q.h.cle);
        if (serie.enCours() === 'jeu') afficher(); else serie.redessiner();
      }
    };
  }

  /* L'image du menu : trois places vides, et trois cartes mélangées. Les cartes
     sont celles d'une vraie histoire, sans dire laquelle vient d'abord. */
  function image() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const case_ = (x, y, plus) => '<rect x="' + x + '" y="' + y + '" width="144" height="102" rx="12" ' + plus + '/>';
    const X = [12, 168, 324], h = Histoires.histoire('verre');
    svg.setAttribute('viewBox', '0 0 480 340');
    svg.setAttribute('class', 'case-dessin');
    svg.innerHTML = '<rect width="480" height="340" fill="#F1EAF7"/>' + X.map((x, i) =>
      case_(x, 42, 'fill="#fff" stroke="#7D2590" stroke-width="4" stroke-dasharray="11 8"') +
      '<text x="' + (x + 72) + '" y="112" text-anchor="middle" font-size="54" font-weight="800" fill="#7D2590">' + (i + 1) + '</text>').join('');
    [1, 2, 0].forEach((c, i) => {
      const d = Dessins.carte(h, c, true);
      Object.entries({ x: X[i], y: 196, width: 144, height: 102 }).forEach(([k, v]) => d.setAttribute(k, v));
      svg.append(d);
      svg.insertAdjacentHTML('beforeend', case_(X[i], 196, 'fill="none" stroke="#2A2140" stroke-width="5"'));
    });
    return svg;
  }

  Jeux.histoires = {
    nom: 'Histoires', description: 'Remettre une histoire dans l’ordre.', creer, image,
    niveaux: ['3 cartes. Le modèle reste visible.', '3 ou 4 cartes. La première est posée.', '4 ou 5 cartes, dans le désordre.', '5 ou 6 cartes, puis une question.']
  };
})(window);
