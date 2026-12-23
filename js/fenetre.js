/* fenetre.js — la fenêtre de « Mes personnes », « Mes histoires » et
   « Imprimer ». Un écran à la fois, sur le modèle de « Mes mots » dans
   Read'On : mêmes places, mêmes boutons. */
(function (global) {
  'use strict';

  const { el, bouton } = Serie;
  const $ = id => document.getElementById(id);
  let info = null, retour = null;

  const F = {
    get corps() { return $('corps-perso'); },
    get pied() { return $('pied-perso'); },

    /* retour : ce que fait la croix. Sans lui, elle ferme. */
    ecran(nom, aide, faire) {
      Serie.Lecture.arreter();
      retour = faire || null;
      $('titre-perso').textContent = nom;
      F.corps.textContent = F.pied.textContent = '';
      F.pied.hidden = true;
      info = el('p', 'aide info', aide || '');
      info.setAttribute('role', 'status');
      info.hidden = !aide;
      F.corps.append(info);
      F.corps.scrollTop = 0;
      if (!$('panneau-perso').open) $('panneau-perso').showModal();
    },
    dire(texte) {
      info.textContent = texte;
      info.hidden = !texte;
      info.classList.toggle('note', !!texte);
      if (texte) info.scrollIntoView({ block: 'nearest' });
    },
    question(nom, texte, faire, choix) {
      F.ecran(nom, texte, faire);
      const actions = el('div', 'rangee');
      choix.forEach(([n, trace, f]) => actions.append(bouton(n, trace, f)));
      F.corps.append(actions);
      actions.firstChild.focus();
    },
    fermer() { $('panneau-perso').close(); },
    /* Ce que font la croix, Échap et un clic à côté : jamais un travail
       abandonné sans prévenir. */
    partir() { if (retour) retour(); else F.fermer(); },
    brancher() {
      const d = $('panneau-perso'), partir = F.partir;
      d.addEventListener('cancel', e => { if (e.target === d) { e.preventDefault(); partir(); } });
      d.querySelector('.suite-close').addEventListener('click', partir);
    }
  };

  global.Fenetre = F;
})(window);
