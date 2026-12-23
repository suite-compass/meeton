/* imprimer.js — les cartes à découper, et le modèle.

   Quatre grandes cartes par feuille A4, à manipuler sur une table. Le numéro,
   dans un coin, permet de se corriger soi-même. L'impression passe par le
   navigateur ; la mise en page est à la fin de css/app.css. */
(function (global) {
  'use strict';

  const { el, bouton } = Serie, F = Fenetre;
  const choix = { quoi: 'cartes', numeros: true };

  function carte(h, i, numero) {
    const f = el('figure', 'papier'), c = h.cartes[i], image = Dessins.carte(h, i);
    image.removeAttribute('role');
    const t = el('figcaption', c.texte.length > 70 ? 'longue' : '', c.texte);
    if (c.pensee) t.append(' 💭');
    f.append(image, t);
    if (numero) f.append(el('b', '', String(i + 1)));
    return f;
  }

  /* Remplit la feuille. Rend le nombre d'images qui ne sont pas venues. */
  async function preparer(cle, { quoi, numeros }) {
    const h = Histoires.histoire(cle), zone = document.getElementById('impression');
    zone.textContent = '';
    const credit = h.cartes.some(c => c.image && c.image.p) ? 'Pictogrammes : Sergio Palao, ARASAAC, licence CC BY-NC-SA.' : '';
    const feuille = classe => { const s = el('section', 'feuille ' + classe); zone.append(s); return s; };
    if (quoi === 'modele') {
      const s = feuille('modele-papier'), g = el('div', 'papiers');
      h.cartes.forEach((c, i) => g.append(carte(h, i, true)));
      s.append(el('h2', '', h.titre), g);
      if (h.fin) s.append(el('p', 'fin', h.fin));
      if (credit) s.append(el('p', 'credit', credit));
    } else {
      for (let d = 0; d < h.cartes.length; d += 4) {
        const s = feuille('cartes-papier'), g = el('div', 'papiers');
        for (let i = d; i < Math.min(d + 4, h.cartes.length); i++) g.append(carte(h, i, numeros));
        s.append(g);
        if (credit) s.append(el('p', 'credit', credit));
      }
    }
    const venues = await Promise.all([...zone.querySelectorAll('.dessin')].map(d => d.prete));
    return venues.filter(v => !v).length;
  }

  function ouvrir(cle, retour) {
    F.ecran('Imprimer une histoire', '', retour);
    const l = el('label', 'champ', 'L’histoire'), menu = el('select'), segments = el('div', 'segments'), note = el('p', 'aide');
    const ajouter = (nom, ids) => {
      if (!ids.length) return;
      const g = document.createElement('optgroup');
      g.label = nom;
      ids.forEach(id => { const h = Histoires.histoire(id); g.append(new Option(h.titre + ' · ' + h.cartes.length + ' cartes', id)); });
      menu.append(g);
    };
    ajouter('Mes histoires', Histoires.persos());
    ajouter('Les histoires de Meet’On', Object.keys(Histoires.HISTOIRES));
    menu.value = cle;
    if (menu.selectedIndex < 0) menu.selectedIndex = 0;
    l.append(menu);

    [['cartes', 'Les cartes'], ['modele', 'Le modèle']].forEach(([v, nom]) => {
      const s = el('label'), i = el('input');
      i.type = 'radio';
      i.name = 'a-imprimer';
      i.value = v;
      i.checked = choix.quoi === v;
      i.addEventListener('change', () => { choix.quoi = v; dire(); });
      s.append(i, el('span', '', nom));
      segments.append(s);
    });
    const ligne = el('label', 'ligne-case'), coche = el('input');
    coche.type = 'checkbox';
    coche.checked = choix.numeros;
    coche.addEventListener('change', () => { choix.numeros = coche.checked; });
    ligne.append(coche, el('span', '', 'Avec les numéros, pour se corriger soi-même'));

    function dire() {
      const n = Math.ceil(Histoires.histoire(menu.value).cartes.length / 4);
      note.textContent = choix.quoi === 'modele' ? 'L’histoire entière, dans l’ordre, sur une feuille A4.'
        : 'Quatre grandes cartes par feuille, à découper\u00a0: ' + n + (n > 1 ? ' feuilles A4.' : ' feuille A4.');
      ligne.hidden = choix.quoi === 'modele';
    }
    menu.addEventListener('change', dire);

    const ok = bouton('Imprimer', 'imprimer', async () => {
      ok.disabled = true;
      F.dire('');
      const manque = await preparer(menu.value, choix);
      ok.disabled = false;
      if (!l.isConnected) return;
      if (manque && !ok.dataset.quandMeme) {
        F.dire((manque > 1 ? manque + ' images ne sont pas venues.' : 'Une image n’est pas venue.') + ' Vérifie Internet, ou touche encore « Imprimer » pour continuer sans.');
        ok.dataset.quandMeme = 'oui';
        return;
      }
      delete ok.dataset.quandMeme;
      document.body.classList.add('impression');
      /* Certains navigateurs rendent la main avant d'avoir imprimé : la feuille
         reste prête jusqu'au prochain geste. */
      global.print();
    }, 'plein');
    F.corps.append(l, segments, note, ligne);
    F.pied.append(ok);
    F.pied.hidden = false;
    dire();
  }

  ['pointerdown', 'keydown'].forEach(t => document.addEventListener(t, () => document.body.classList.remove('impression'), true));

  global.Imprimer = { ouvrir, preparer };
})(window);
