/* images.js — les pictogrammes ARASAAC et les photos.

   Repris de Read'On. Les scènes, elles, sont dessinées par js/theatre.js et ne
   demandent rien au réseau. On charge peu à la fois, car ARASAAC coupe les
   connexions trop nombreuses. Une image qui ne vient pas laisse son texte. */
(function (global) {
  'use strict';

  const ADRESSE = 'https://static.arasaac.org/pictograms/';
  const MAX_ENSEMBLE = 4, DELAI = 12000;

  const chargees = new Map();   /* numéro ou clé de photo → promesse d'une image */
  const file = [];
  let actives = 0;

  function suite() {
    while (actives < MAX_ENSEMBLE && file.length) {
      actives++;
      file.shift()().finally(() => { actives--; suite(); });
    }
  }

  function telecharger(p) {
    return new Promise((ok, echec) => {
      const i = new Image();
      const garde = setTimeout(() => { i.src = ''; echec(new Error('délai')); }, DELAI);
      i.onload = () => { clearTimeout(garde); ok(i); };
      i.onerror = () => { clearTimeout(garde); echec(new Error('absente')); };
      i.referrerPolicy = 'no-referrer';
      i.src = ADRESSE + p + '/' + p + '_300.png';
    });
  }

  function charger(p) {
    if (!chargees.has(p)) {
      const promesse = new Promise((ok, echec) => {
        if (typeof p === 'string') lirePhoto(p).then(ok, echec);
        else file.push(() => telecharger(p).then(ok, echec));
      });
      chargees.set(p, promesse);
      promesse.catch(() => chargees.delete(p));   /* un échec n'est pas définitif */
      suite();
    }
    return chargees.get(p);
  }

  /* Une copie à poser dans la page. Sans « place », le cadre reste caché
     jusqu'à l'arrivée de l'image. cadre.prete dit si elle est venue. */
  function poser(p, parent, { place, paresseux } = {}) {
    const cadre = document.createElement('span');
    cadre.className = 'dessin';
    cadre.hidden = !place;
    parent.append(cadre);
    const venir = () => charger(p).then(i => {
      const copie = i.cloneNode();
      copie.alt = '';
      copie.draggable = false;
      cadre.append(copie);
      cadre.hidden = false;
      return copie.decode().then(() => true, () => true);
    }, () => false);
    if (paresseux && global.IntersectionObserver) {
      const guet = new IntersectionObserver(vues => {
        if (vues.some(v => v.isIntersecting)) { guet.disconnect(); cadre.prete = venir(); }
      });
      guet.observe(cadre);
    } else cadre.prete = venir();
    return cadre;
  }

  /* L'image d'une carte de « Mes histoires » : { p } un pictogramme, { f } une
     photo, { h: [histoire, rang] } la carte d'une histoire livrée. */
  function carte(c, options) {
    const muet = options && options.muet;
    if (c.h) return Dessins.carte(Histoires.histoire(c.h[0]), c.h[1], muet);
    if (c.d) return Dessins.deScene(c.d, muet);
    const d = document.createElement('div');
    d.className = 'case-dessin image-perso';
    poser(c.f || c.p, d, { place: true, ...options });
    return d;
  }

  /* Les bulles qu'on voit dans une image livrée : elles sont lues à voix haute. */
  function paroles(c) {
    let o = null;
    if (c && c.h) o = Histoires.histoire(c.h[0]).cartes[c.h[1]];
    else if (c && c.d && c.d[1] !== 'geste') { o = Scenes.situation(c.d[0], false); if (c.d[1] === 'suite') o = o.reponses[c.d[2]]; }
    return { dit: (o && o.dit) || {}, pense: (o && o.pense) || {} };
  }

  /* ============ Les photos, sur cet appareil seulement ============
     Dans IndexedDB : le petit stockage partagé par toute la suite se
     remplirait en quelques photos. Une photo est désignée par une clé en
     texte, là où un pictogramme l'est par un nombre. */
  const enCours = new Map();   /* clé → image en texte, avant enregistrement */
  let base = null;

  function ouvrirBase() {
    if (!base) {
      base = new Promise((ok, non) => {
        const d = indexedDB.open('meeton', 1);
        d.onupgradeneeded = () => d.result.createObjectStore('photos');
        d.onsuccess = () => {
          /* Sans cette fermeture, « Effacer mes données » resterait bloqué. */
          d.result.onversionchange = () => { d.result.close(); base = null; };
          ok(d.result);
        };
        d.onerror = () => non(d.error);
      });
      base.catch(() => { base = null; });
    }
    return base;
  }

  async function rayon(mode, faire) {
    const db = await ouvrirBase();
    return new Promise((ok, non) => {
      const t = db.transaction('photos', mode), r = faire(t.objectStore('photos'));
      t.oncomplete = () => ok(r && r.result);
      t.onabort = t.onerror = () => non(t.error);
    });
  }

  async function lirePhoto(cle) {
    const texte = enCours.get(cle) || await rayon('readonly', s => s.get(cle));
    if (typeof texte !== 'string' || !/^data:image\//.test(texte)) throw new Error('photo absente');
    const i = new Image();
    i.src = texte;
    await i.decode();
    return i;
  }

  /* Réduite dans la page. Un peu plus grande que dans Read'On (420) : une
     carte imprimée fait neuf centimètres de large. */
  function reduire(fichier) {
    return new Promise((ok, non) => {
      const url = URL.createObjectURL(fichier), img = new Image();
      img.onerror = () => { URL.revokeObjectURL(url); non(new Error('photo illisible')); };
      img.onload = () => {
        const k = Math.min(1, 900 / Math.max(img.width, img.height)), cv = document.createElement('canvas');
        cv.width = Math.max(1, Math.round(img.width * k));
        cv.height = Math.max(1, Math.round(img.height * k));
        const c = cv.getContext('2d');
        c.fillStyle = '#fff';
        c.fillRect(0, 0, cv.width, cv.height);
        c.drawImage(img, 0, 0, cv.width, cv.height);
        URL.revokeObjectURL(url);
        ok(cv.toDataURL('image/jpeg', .82));
      };
      img.src = url;
    });
  }

  const photos = {
    async nouvelle(fichier) {
      const texte = await reduire(fichier), cle = 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      enCours.set(cle, texte);
      return cle;
    },
    enregistrer: cles => cles.length ? rayon('readwrite', s => { cles.forEach(c => s.put(enCours.get(c), c)); }) : Promise.resolve(),
    oublier(cles) {
      if (!cles.length) return;
      cles.forEach(c => { enCours.delete(c); chargees.delete(c); });
      rayon('readwrite', s => { cles.forEach(c => s.delete(c)); }).catch(() => {});
    },
    vider() {
      enCours.clear();
      [...chargees.keys()].filter(p => typeof p === 'string').forEach(p => chargees.delete(p));
    }
  };

  /* La recherche de Read'On : les correspondances exactes d'abord. */
  async function chercher(q) {
    const sortie = [], vus = new Set();
    let joint = false;
    for (const type of ['bestsearch/', 'search/']) {
      let liste;
      try {
        const r = await fetch('https://api.arasaac.org/v1/pictograms/fr/' + type + encodeURIComponent(q),
          { credentials: 'omit', referrerPolicy: 'no-referrer' });
        joint = true;
        if (!r.ok) continue;
        liste = await r.json();
      } catch (e) { continue; }
      if (!Array.isArray(liste)) continue;
      for (const p of liste) {
        if (!p || !Number.isSafeInteger(p._id) || vus.has(p._id)) continue;
        vus.add(p._id);
        const mots = (p.keywords || []).map(k => k && k.keyword).filter(Boolean);
        const mot = mots.find(m => m.toLowerCase() === q.toLowerCase()) || mots[0] || q;
        sortie.push({ p: p._id, m: String(mot).slice(0, 30) });
        if (sortie.length >= 24) return sortie;
      }
    }
    if (!joint) throw new Error('ARASAAC injoignable');
    return sortie;
  }

  global.Images = { charger, poser, carte, paroles, photos, chercher };
})(window);
