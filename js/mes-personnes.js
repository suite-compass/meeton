/* mes-personnes.js — les vrais prénoms, à la place de Samir, Léa, Madame Diallo
   et Monsieur Martin. Rangés avec les réglages, sur cet appareil. */
(function (global) {
  'use strict';

  const { el, bouton } = Serie, F = Fenetre;
  const QUI = [['samir', 'Un ami', 'il'], ['lea', 'Une amie', 'elle'], ['diallo', 'Une voisine', 'elle'], ['martin', 'Un monsieur qui explique', 'il']];
  let api = null, change = false;

  function ouvrir() {
    F.ecran('Mes personnes', 'Écris les vrais prénoms : ils remplacent ceux des scènes et des histoires. Ils restent sur cet appareil.');
    const zone = el('div', 'mes-personnes'), champs = [];
    const remettre = bouton('Remettre les prénoms de départ', 'retour', () => {
      champs.forEach(([qui, c]) => { c.value = ''; Reglages.definirPrenom(qui, ''); });
      suivre();
      champs[0][1].focus();
    });
    const pareil = el('p', 'aide note', 'Deux personnes ont le même prénom. On risque de les confondre.');
    pareil.setAttribute('role', 'status');

    function suivre() {
      change = true;
      const noms = champs.map(([qui]) => (Reglages.valeurs.prenoms[qui] || Scenes.PERSONNES[qui]).toLowerCase());
      pareil.hidden = new Set(noms).size === noms.length;
      remettre.hidden = !champs.some(([qui]) => Reglages.valeurs.prenoms[qui]);
    }

    QUI.forEach(([qui, lien, pronom]) => {
      const l = el('label', 'ma-personne'), t = el('span', 'textes'), c = el('input');
      c.value = Reglages.valeurs.prenoms[qui];
      c.placeholder = Scenes.PERSONNES[qui];
      c.maxLength = 24;
      c.autocomplete = 'off';
      c.addEventListener('input', () => { Reglages.definirPrenom(qui, c.value); suivre(); });
      t.append(el('strong', '', lien), c, el('small', '', 'Le dessin ne change pas. On dit « ' + pronom + ' ».'));
      l.append(Theatre.buste(qui), t);
      zone.append(l);
      champs.push([qui, c]);
    });

    const groupe = (nom, cle, remplir) => {
      const f = el('fieldset', 'groupe'), v = el('div', 'segments visages');
      f.append(el('legend', '', nom), v);
      remplir(v);
      v.querySelectorAll('input').forEach(i => { i.name = 'perso-' + cle; i.checked = Reglages.valeurs[cle] === i.value; });
      f.addEventListener('change', e => Reglages.definir(cle, e.target.value));
      return f;
    };
    F.corps.append(zone, pareil, remettre, groupe('Moi', 'moi', Reglages.visagesMoi), groupe('La personne proche', 'proche', Reglages.visagesProche));
    F.pied.append(bouton('C’est fait', 'conserver', F.fermer, 'plein'));
    F.pied.hidden = false;
    suivre();
    change = false;
  }

  function brancher(outils) {
    api = outils;
    /* Les images et les phrases à l'écran prennent les nouveaux prénoms. */
    document.getElementById('panneau-perso').addEventListener('close', () => { if (change) { change = false; api.redessiner(); } });
  }

  global.MesPersonnes = { ouvrir, brancher };
})(window);
