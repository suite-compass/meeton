/* glisser.js — déplacer une réponse au doigt ou à la souris.

   Toucher fait toujours la même chose que glisser : personne n'est obligé de
   tenir un objet. Le jeu dit où l'on peut poser (zones) et ce qui se passe
   (deposer). Lâcher ailleurs ne fait rien et ne compte pas comme un essai. */
(function (global) {
  'use strict';

  const SEUIL = 9;    /* en dessous, c'est un toucher un peu tremblé */
  const MARGE = 26;   /* on peut lâcher juste à côté */
  let prise = null, avaler = 0;

  const ecart = (r, x, y) => Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));

  /* La zone la plus proche du doigt, ou de l'image tenue au-dessus de lui. */
  function viser(p, x, y) {
    let trouvee = null, min = MARGE;
    p.zones.forEach(z => {
      const r = z.getBoundingClientRect(), d = Math.min(ecart(r, x, y), ecart(r, x, y - p.leve) + 1);
      if (d < min) { min = d; trouvee = z; }
    });
    return trouvee;
  }

  function soulever(p) {
    if (p.reg.debut) p.reg.debut();
    const r = p.b.getBoundingClientRect(), f = p.b.cloneNode(true);
    /* La copie garde ce qui était caché : elle ne doit rien révéler. */
    const vrais = p.b.querySelectorAll('*');
    f.querySelectorAll('*').forEach((e, i) => {
      const s = getComputedStyle(vrais[i]);
      e.style.visibility = s.visibility;
      if (s.display === 'none') e.style.display = 'none';
    });
    f.classList.remove('entouree', 'retrait');
    f.classList.add('fantome');
    f.setAttribute('aria-hidden', 'true');
    f.tabIndex = -1;
    f.style.cssText += ';left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px';
    p.b.closest('[data-jeu]').append(f);
    p.fantome = f;
    p.zones = p.reg.zones();
    p.b.classList.add('tenue');
    p.zones.forEach(z => z.classList.add('accueille'));
  }

  function poser() {
    const p = prise;
    prise = null;
    if (!p || !p.fantome) return;
    p.fantome.remove();
    p.b.classList.remove('tenue');
    p.zones.forEach(z => z.classList.remove('accueille', 'dessus'));
  }

  document.addEventListener('pointermove', e => {
    const p = prise;
    if (!p || e.pointerId !== p.id) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y;
    if (!p.fantome) {
      if (Math.hypot(dx, dy) < SEUIL) return;
      if (!p.b.isConnected || !p.reg.actif()) { prise = null; return; }
      soulever(p);
    }
    p.fantome.style.transform = 'translate(' + dx + 'px,' + (dy - p.leve) + 'px) scale(1.06)';
    const sur = viser(p, e.clientX, e.clientY);
    p.zones.forEach(z => z.classList.toggle('dessus', z === sur));
  });

  document.addEventListener('pointerup', e => {
    const p = prise;
    if (!p || e.pointerId !== p.id) return;
    const tenait = !!p.fantome, sur = tenait && viser(p, e.clientX, e.clientY);
    poser();
    if (!tenait) return;
    if (p.b.isConnected && p.reg.actif() && (p.reg.dehors ? !sur : sur)) p.reg.deposer(sur);
    /* Le clic qui suit toucherait la réponse, ou passerait à la suite. */
    avaler = Date.now() + 80;
  });
  document.addEventListener('pointercancel', e => { if (prise && e.pointerId === prise.id) poser(); });
  global.addEventListener('blur', poser);

  document.addEventListener('click', e => {
    if (e.detail && Date.now() < avaler) { e.stopPropagation(); e.preventDefault(); }
    avaler = 0;
  }, true);

  /* reg : actif(), zones(), deposer(zone), debut() facultatif ; dehors : on
     dépose en sortant des zones. */
  function glisser(b, reg) {
    b.classList.add('a-glisser');
    b.addEventListener('pointerdown', e => {
      if (!e.isPrimary || e.button) return;
      poser();
      /* Au doigt, l'image se tient un peu plus haut : la main la cacherait. */
      if (reg.actif()) prise = { b, reg, id: e.pointerId, x: e.clientX, y: e.clientY, leve: e.pointerType === 'touch' ? 22 : 0, zones: [], fantome: null };
    });
    /* Un appui long ouvrirait le menu de l'image à la place. */
    b.addEventListener('contextmenu', e => e.preventDefault());
  }

  global.Glisser = { glisser };
})(window);
