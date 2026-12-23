/* choix-image.js — choisir une image : dans Meet'On, chez ARASAAC, ou une photo.
   Commun à « Mes histoires » et à « Mes scènes ».

   Une image est { p } un pictogramme, { f } une photo de cet appareil,
   { h: [histoire, rang] } la carte d'une histoire livrée, ou
   { d: [scène, 'situation' | 'geste' | 'suite', réponse] } un dessin de scène. */
(function (global) {
  'use strict';

  const { el, bouton } = Serie, F = Fenetre;
  const cleDe = c => String(c.f || (c.h || c.d || []).join('.') || c.p);

  /* Ce qui est relu passe par ici : une image abîmée est ignorée. */
  function valide(c) {
    if (!c || typeof c !== 'object') return null;
    if (Number.isSafeInteger(c.p) && c.p > 0) return { p: c.p };
    if (typeof c.f === 'string' && /^f[a-z0-9]+$/.test(c.f)) return { f: c.f };
    const h = Array.isArray(c.h) && Object.keys(Histoires.HISTOIRES).includes(c.h[0]) && Histoires.HISTOIRES[c.h[0]];
    if (h && Number.isInteger(c.h[1]) && h.cartes[c.h[1]]) return { h: [c.h[0], c.h[1]] };
    const [id, quoi, cle] = Array.isArray(c.d) ? c.d : [];
    if (!Number.isInteger(id) || !Scenes.SCENES[id]) return null;
    if (quoi === 'situation') return { d: [id, quoi] };
    return ['geste', 'suite'].includes(quoi) && Object.keys(Scenes.SCENES[id].reponses).includes(cle) ? { d: [id, quoi, cle] } : null;
  }

  const net = t => t.replace(/\u00a0/g, ' ');
  const desHistoires = () => Object.keys(Histoires.HISTOIRES).map(cle => ({
    groupe: 'Histoires', cle, titre: Histoires.histoire(cle).titre,
    images: () => Histoires.histoire(cle).cartes.map((c, i) => ({ image: { h: [cle, i] }, texte: c.texte, phrase: net(c.texte) }))
  }));

  /* o : { nom, etat: { onglet, source }, sources, plusieurs, muet,
           prendre(image, phrase) → sa place ou -1, prise(clé), plein(), vivant(), fini(place) } */
  function monter(hote, o) {
    const onglets = el('div', 'onglets'), zone = el('div', 'ajout');
    onglets.setAttribute('role', 'group');
    onglets.setAttribute('aria-label', o.nom);
    hote.append(onglets, zone);

    function marquer() {
      zone.querySelectorAll('[data-cle]').forEach(e => e.setAttribute('aria-pressed', o.prise(e.dataset.cle)));
    }

    function proposer(liste, grille) {
      grille.textContent = '';
      liste.forEach(({ image, texte, phrase }) => {
        const e = el('button', 'carte-liste');
        e.type = 'button';
        e.dataset.cle = cleDe(image);
        e.append(Images.carte(image, { paresseux: true, muet: o.muet }), el('span', '', texte));
        e.firstChild.setAttribute('aria-hidden', 'true');
        e.addEventListener('click', () => o.prendre(image, phrase));
        grille.append(e);
      });
      marquer();
    }

    const vues = {
      cartes() {
        const menu = el('select', 'menu'), grille = el('div', 'grille-listes'), groupes = new Map();
        menu.setAttribute('aria-label', 'Où prendre des images');
        o.sources.forEach(s => {
          if (!groupes.has(s.groupe)) { const g = document.createElement('optgroup'); g.label = s.groupe; groupes.set(s.groupe, g); menu.append(g); }
          groupes.get(s.groupe).append(new Option(s.titre, s.cle));
        });
        menu.value = o.etat.source;
        if (menu.selectedIndex < 0) menu.selectedIndex = 0;
        const remplir = () => {
          o.etat.source = menu.value;
          proposer(o.sources.find(s => String(s.cle) === menu.value).images(), grille);
        };
        menu.addEventListener('change', remplir);
        zone.append(menu, grille);
        remplir();
      },
      chercher() {
        const f = el('form', 'recherche'), mot = el('input'), ok = bouton('Chercher', 'chercher', () => {});
        const note = el('p', 'aide'), grille = el('div', 'grille-listes');
        let demande = 0;
        mot.type = 'search';
        mot.placeholder = 'Mot à chercher';
        mot.autocomplete = 'off';
        mot.enterKeyHint = 'search';
        mot.maxLength = 30;
        mot.setAttribute('aria-label', 'Mot à chercher');
        ok.type = 'submit';
        note.setAttribute('role', 'status');
        f.append(mot, ok);
        f.addEventListener('submit', async e => {
          e.preventDefault();
          const q = mot.value.trim(), numero = ++demande;
          if (!q) { mot.focus(); return; }
          grille.textContent = '';
          note.textContent = 'Recherche…';
          try {
            const r = await Images.chercher(q);
            if (numero !== demande) return;
            note.textContent = r.length ? 'Touche une image pour la prendre.' : 'Aucune image. Essaie un mot plus simple.';
            proposer(r.map(x => ({ image: { p: x.p }, texte: x.m })), grille);
          } catch (err) {
            if (numero === demande) note.textContent = 'La recherche a besoin d’Internet. Réessaie un peu plus tard.';
          }
        });
        zone.append(el('p', 'aide', 'ARASAAC reçoit les mots que tu cherches. Tes photos restent sur cet appareil.'), f, note, grille);
      },
      photos() {
        const fichier = el('input');
        fichier.type = 'file';
        fichier.accept = 'image/*';
        fichier.multiple = !!o.plusieurs;
        fichier.hidden = true;
        fichier.addEventListener('change', async () => {
          const fichiers = [...fichier.files];
          fichier.value = '';
          let ratees = 0, premiere = -1;
          for (const x of fichiers) {
            if (o.plein && o.plein()) break;
            let cle = '';
            try { cle = await Images.photos.nouvelle(x); } catch (e) { ratees++; continue; }
            /* La fenêtre a pu se fermer pendant la lecture d'une grande photo. */
            if (!zone.isConnected || !o.vivant()) return;
            const i = o.prendre({ f: cle });
            if (premiere < 0) premiere = i;
          }
          if (ratees) F.dire(ratees > 1 ? ratees + ' images n’ont pas pu être lues.' : 'Une image n’a pas pu être lue.');
          if (premiere >= 0 && o.fini) o.fini(premiere);
        });
        zone.append(el('p', 'aide', 'Tes photos restent sur cet appareil. Demande l’accord des personnes photographiées.'),
          bouton(o.plusieurs ? 'Choisir des photos' : 'Choisir une photo', 'photo', () => fichier.click()), fichier);
      }
    };

    function montrer(focus) {
      onglets.textContent = zone.textContent = '';
      [['cartes', 'Meet’On', 'themes'], ['chercher', 'Chercher', 'chercher'], ['photos', 'Photos', 'photo']].forEach(([cle, n, trace]) => {
        const e = bouton(n, trace, () => { o.etat.onglet = cle; montrer(true); });
        e.setAttribute('aria-pressed', o.etat.onglet === cle);
        onglets.append(e);
        if (focus && o.etat.onglet === cle) e.focus();
      });
      vues[o.etat.onglet]();
    }
    montrer();
    return { marquer, onglets };
  }

  global.ChoixImage = { monter, valide, cleDe, net, desHistoires };
})(window);
