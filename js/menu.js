/* menu.js — l'écran d'ouverture : une carte par jeu, avec une image, un nom et
   une phrase. On touche une carte, le jeu s'ouvre. Rien d'autre à choisir ici :
   ni thème, ni niveau.

   Chaque jeu déclare lui-même ce qu'il montre, dans Jeux.<clé> :
   nom, description et image(). */
(function (global) {
  'use strict';

  const $ = id => document.getElementById(id);
  const { el, icone, Lecture } = Serie;
  let cles = [], choisir = () => {};

  function carte(cle) {
    const jeu = Jeux[cle], li = el('li', 'menu-carte');
    const b = el('button', 'menu-ouvrir'), image = el('span', 'menu-image'), nom = el('span', 'menu-nom');
    b.type = 'button';
    b.dataset.cle = cle;
    image.append(jeu.image());
    image.setAttribute('aria-hidden', 'true');
    nom.innerHTML = icone(cle);
    nom.append(el('strong', '', jeu.nom));
    const textes = el('span', 'menu-textes');
    textes.append(nom, ' ', el('span', 'menu-phrase', jeu.description));
    b.append(image, textes);
    b.addEventListener('click', () => choisir(cle));

    const h = el('button', 'haut-parleur voix-seule');
    h.type = 'button';
    h.innerHTML = icone('ecouter');
    h.setAttribute('aria-label', 'Écouter : ' + jeu.nom);
    h.addEventListener('click', () => Lecture.lire([[jeu.nom + '. ' + jeu.description, li]]));
    li.append(b, h);
    return li;
  }

  function basculer(oui) {
    Lecture.arreter();
    $('menu').hidden = !oui;
    $('scene').hidden = oui;
    $('btn-logo').disabled = oui;
    document.body.classList.toggle('au-menu', oui);
  }

  /* Les images sont refaites à chaque fois : une apparence a pu changer. */
  function montrer() {
    basculer(true);
    $('menu-cartes').replaceChildren(...cles.map(carte));
    $('menu').scrollTop = 0;
  }

  function brancher(liste, faire) {
    cles = liste;
    choisir = faire;
    $('btn-logo').addEventListener('click', () => { montrer(); $('titre-menu').focus({ preventScroll: true }); });
  }

  global.Menu = { brancher, montrer, fermer: () => basculer(false), ouvert: () => !$('menu').hidden };
})(window);
