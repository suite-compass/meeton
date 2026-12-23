/* theatre.js — le petit théâtre : personnages, gestes, bulles et décors.

   Tout est dessiné par le code. Un personnage se décrit en une ligne et garde
   ses cheveux et ses habits d'une case à l'autre ; seuls son visage et ses
   gestes changent :

     { qui: 'samir', x: 330, regard: -1, air: 'triste', loin: 'salut' }

   Repère d'un personnage : (0,0) est le milieu de ses hanches, le haut de sa
   tête vers -238, ses pieds vers 122. Il est toujours dessiné tourné vers la
   droite ; regard: -1 le retourne. Son bras « pres » est du côté de celui qui
   regarde l'image, devant le corps. Son bras « loin » passe derrière.

   Les décors n'ont pas de contour noir : ce sont les personnages qu'on doit
   voir en premier. */
(function (global) {
  'use strict';

  const L = 480, H = 340;            /* taille d'une case */
  const T = '#2A2140';               /* le trait */
  const NS = 'http://www.w3.org/2000/svg';

  /* ================= LA TROUPE ================= */
  const GENS = {
    dame:     { peau: '#F6D3B8', coupe: 'chignon', teinte: '#A7A4AE', tenue: 'manteau', habit: '#8E74BF', dessous: '#F2D7A0', bas: '#4B4663', jupe: true, collier: true },
    monsieur: { peau: '#9A6544', coupe: 'chauve',  teinte: '#4A4550', tenue: 'chemise', habit: '#7F9152', dessous: '#F4F1E6', bas: '#5B5148' },
    samir:    { peau: '#D09A6E', coupe: 'boucles', teinte: '#2A1F1D', tenue: 'tshirt',  habit: '#F0A93C', dessous: '#FFF3DC', bas: '#3E5C86' },
    lea:      { peau: '#FBDCC5', coupe: 'long',    teinte: '#D06A35', tenue: 'gilet',   habit: '#2FA188', dessous: '#FDF3E3', bas: '#51608A', lunettes: true },
    diallo:   { peau: '#7A4A30', coupe: 'foulard', teinte: '#D2468E', tenue: 'robe',    habit: '#D2468E', dessous: '#F7C24B', bas: '#D2468E', jupe: true, boucle: true },
    martin:   { peau: '#F0C3A2', coupe: 'court',   teinte: '#8A5A34', tenue: 'chemise', habit: '#5E86A8', dessous: '#F4F1E6', bas: '#6A5A4C', lunettes: true },
    docteur:  { peau: '#DDA981', coupe: 'court',   teinte: '#75727C', tenue: 'blouse',  habit: '#FDFDFF', dessous: '#8CC4D8', bas: '#54627A' },
    vendeuse: { peau: '#B77F57', coupe: 'queue',   teinte: '#2A1F1D', tenue: 'tablier', habit: '#F6EBDD', dessous: '#B5473C', bas: '#4B4663' },
    vendeur:  { peau: '#F3C9AA', coupe: 'raide',   teinte: '#2B2530', tenue: 'tablier', habit: '#E9EEF4', dessous: '#3F7D5A', bas: '#4B4663' },

    maman:    { peau: '#EDBC97', coupe: 'long',    teinte: '#5A3826', tenue: 'pull',    habit: '#DE5D57', dessous: '#F9D9CF', bas: '#4A5B7E' },
    papa:     { peau: '#EDBC97', coupe: 'court',   teinte: '#5A3826', tenue: 'pull',    habit: '#DE5D57', dessous: '#F9D9CF', bas: '#4A5B7E' },
    mamie:    { peau: '#F1C6A6', coupe: 'permanente', teinte: '#DEDBE3', tenue: 'gilet', habit: '#DE5D57', dessous: '#FFF6EA', bas: '#5F5A78', jupe: true, lunettes: true },
    papi:     { peau: '#F1C6A6', coupe: 'chauve',  teinte: '#DEDBE3', tenue: 'gilet',   habit: '#DE5D57', dessous: '#FFF6EA', bas: '#6A5A4C', lunettes: true },
    soeur:    { peau: '#EDBC97', coupe: 'queue',   teinte: '#5A3826', tenue: 'tshirt',  habit: '#DE5D57', dessous: '#F9D9CF', bas: '#4A5B7E' },
    frere:    { peau: '#EDBC97', coupe: 'raide',   teinte: '#5A3826', tenue: 'tshirt',  habit: '#DE5D57', dessous: '#F9D9CF', bas: '#4A5B7E' }
  };

  /* « Moi » : six apparences, toujours en bleu pour qu'on se retrouve. */
  const BLEU = { tenue: 'sweat', habit: '#3B8EDB', dessous: '#D8EBFB', bas: '#3B4560' };
  const MOI = [
    { peau: '#EDBC97', coupe: 'court', teinte: '#5A3826', ...BLEU },
    { peau: '#FBDCC5', coupe: 'carre', teinte: '#E0B45C', ...BLEU },
    { peau: '#7A4A30', coupe: 'ras',   teinte: '#231B1C', ...BLEU },
    { peau: '#F1CFA8', coupe: 'queue', teinte: '#2B2530', ...BLEU, lunettes: true },
    { peau: '#B77F57', coupe: 'voile', teinte: '#E7D9F2', ...BLEU },
    { peau: '#F1C6A6', coupe: 'court', teinte: '#B9B6C0', ...BLEU, lunettes: true }
  ];

  const PROCHES = {
    maman: { nom: 'Maman', elle: true }, papa: { nom: 'Papa', elle: false },
    mamie: { nom: 'Mamie', elle: true }, papi: { nom: 'Papi', elle: false },
    soeur: { nom: 'ma sœur', elle: true }, frere: { nom: 'mon frère', elle: false }
  };

  const etat = { moi: 0, proche: 'maman', prenoms: {} };
  const fiche = qui => qui === 'moi' ? MOI[etat.moi] || MOI[0] : GENS[qui === 'proche' ? etat.proche : qui];

  /* ================= OUTILS ================= */
  const n = v => Math.round(v * 10) / 10;
  const trait = (d, w = 3, c = T) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const plein = (d, f, w = 3) => `<path d="${d}" fill="${f}" stroke="${T}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const ombre = (d, o = .13) => `<path d="${d}" fill="${T}" opacity="${o}"/>`;

  /* Plusieurs ronds et bâtons fondus en une seule forme : d'abord tous les
     contours, puis tous les remplissages. */
  function fondre(ronds, batons, couleur, bord = 2.8) {
    const passe = (c, plus) =>
      batons.map(([d, w]) => trait(d, w + plus * 2, c)).join('') +
      ronds.map(([x, y, r]) => `<circle cx="${n(x)}" cy="${n(y)}" r="${r + plus}" fill="${c}"/>`).join('');
    return passe(T, bord) + passe(couleur, 0);
  }

  function assombrir(hex, k = .84) {
    const v = [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * k));
    return '#' + v.map(x => x.toString(16).padStart(2, '0')).join('');
  }

  /* ================= LES BRAS =================
     On donne l'endroit où va la main : le coude se place tout seul, et un
     bras garde toujours la même longueur. coude : 1 ou -1, de quel côté il
     plie. */
  const EPAULE = { pres: [-24, -113], loin: [23, -113] };
  const HAUT = 47, AVANT = 45;

  const POSES = {
    pres: {
      repos:     { m: [-34, -25], coude: 1 },
      salut:     { m: [-62, -178], coude: -1, main: 'ouverte', angle: -96, pouce: 1 },
      tendu:     { m: [60, -88], coude: 1, main: 'tendue' },
      enlace:    { m: [62, -108], coude: 1 },
      ouvert:    { m: [-94, -138], coude: -1, main: 'ouverte', angle: -140, pouce: 1 },
      stop:      { m: [48, -128], coude: 1, main: 'ouverte', angle: -78, pouce: -1 },
      genoux:    { m: [18, -20], coude: 1 },
      epaule:    { m: [64, -118], coude: 1 },
      joue:      { m: [-14, -158], coude: -1, dessus: true, angle: -70 },
      coeur:     { m: [8, -92], coude: 1, angle: -20 },
      telephone: { m: [46, -88], coude: 1, angle: -58, tient: 'telephone' },
      montre:    { m: [30, -96], coude: 1, angle: -12, tient: 'montre' },
      croises:   { m: [20, -80], coude: 1, angle: -14 },
      oreille:   { m: [-34, -168], coude: -1, dessus: true, main: 'couvre', angle: -80 },
      crie:      { m: [-17, -157], coude: -1, dessus: true, angle: -30 },
      marche:    { m: [-52, -34], coude: 1 }
    },
    loin: {
      repos:     { m: [34, -25], coude: -1 },
      salut:     { m: [66, -172], coude: 1, main: 'ouverte', angle: -84, pouce: -1 },
      tendu:     { m: [98, -90], coude: 1, main: 'tendue' },
      enlace:    { m: [104, -122], coude: 1 },
      ouvert:    { m: [92, -138], coude: 1, main: 'ouverte', angle: -40, pouce: -1 },
      stop:      { m: [84, -130], coude: 1, main: 'ouverte', angle: -84, pouce: -1 },
      genoux:    { m: [40, -20], coude: -1 },
      epaule:    { m: [104, -122], coude: 1 },
      joue:      { m: [27, -154], coude: 1, dessus: true, angle: -110 },
      coeur:     { m: [16, -88], coude: 1, devant: true, angle: -160 },
      telephone: { m: [44, -86], coude: -1 },
      montre:    { m: [40, -30], coude: -1 },
      croises:   { m: [-14, -90], coude: 1, devant: true, angle: 192 },
      oreille:   { m: [45, -168], coude: 1, dessus: true, main: 'couvre', angle: -100 },
      crie:      { m: [40, -154], coude: 1, dessus: true, angle: -130 },
      marche:    { m: [54, -40], coude: -1 }
    }
  };

  function plier([ax, ay], [cx, cy], sens) {
    const dx = cx - ax, dy = cy - ay, loin = Math.hypot(dx, dy) || 1;
    const d = Math.max(12, Math.min(loin, HAUT + AVANT - .6));
    const fin = [ax + dx / loin * d, ay + dy / loin * d];
    const a = Math.acos((HAUT * HAUT + d * d - AVANT * AVANT) / (2 * HAUT * d));
    const t = Math.atan2(dy, dx) + sens * a;
    return { coude: [ax + Math.cos(t) * HAUT, ay + Math.sin(t) * HAUT], main: fin };
  }

  /* Repère d'une main : le poignet en (0,0), les doigts vers +x. */
  function main(p, forme, x, y, angle, pouce = -1) {
    const k = pouce;
    let dedans;
    if (forme === 'ouverte') {
      dedans = fondre([[7, 0, 8.2]], [
        [`M10 ${5 * k}L22 ${8.5 * k}`, 5.4], [`M11 ${1.8 * k}L26 ${3 * k}`, 5.4],
        [`M11 ${-1.8 * k}L25.500 ${-2.8 * k}`, 5.4], [`M9 ${-5 * k}L20 ${-8.4 * k}`, 5],
        [`M4 ${5 * k}L8 ${15 * k}`, 5.6]], p.peau, 2.5);
    } else if (forme === 'un') {
      dedans = fondre([[6.5, 0, 8.6]], [['M10 1L27 2', 5.6], [`M5 ${4 * k}L12 ${8 * k}`, 5]], p.peau, 2.5);
    } else if (forme === 'couvre') {
      /* La paume à plat sur l'oreille, les doigts serrés vers l'arrière de la
         tête. Pas de pouce : vers le visage, il montrerait les yeux. */
      dedans = fondre([[9, 0, 10]], [['M9 -5L22 -5', 7], ['M9 0L25 0', 7], ['M9 5L22 5', 7]], p.peau, 2.5) +
        trait('M17 -2.6L23 -2.6M17 2.6L23 2.6', 1.5, assombrir(p.peau, .72));
    } else if (forme === 'tendue') {
      dedans = fondre([[6, 0, 7.6]], [[`M8 -1.500L24 0`, 8], [`M8 3L20 4.500`, 6], [`M4 -4L13 -11`, 5.6]], p.peau, 2.6);
    } else {
      dedans = fondre([[6.5, 0, 8]], [['M8 0L13 1', 12], [`M4 ${4 * k}L12 ${8 * k}`, 5]], p.peau, 2.6);
    }
    return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(angle)})">${dedans}</g>`;
  }

  const TIENT = {
    /* Collé à l'oreille, on voit le dos du téléphone, pas son écran. */
    appel: `<g transform="rotate(-28)"><rect x="0" y="-35" width="18" height="46" rx="5" fill="#4A4568" stroke="${T}" stroke-width="2.600"/><circle cx="6" cy="-28.500" r="2.600" fill="#9AA6C8"/></g>`,
    telephone: `<rect x="-9" y="-38" width="25" height="44" rx="5" fill="#3A3552" stroke="${T}" stroke-width="2.600"/><rect x="-5" y="-33" width="17" height="32" rx="2" fill="#BFE6F5"/><path d="M-1-26H8M-1-20H5" stroke="#6D8FB0" stroke-width="2.400" stroke-linecap="round"/>`
  };

  function bras(p, cote, pose, inverse) {
    const base = POSES[cote], q = typeof pose === 'string' ? base[pose] || base.repos : { coude: 1, ...pose };
    const cible = q.la ? inverse(q.la) : q.m;
    const a = cote === 'loin' && q.main === 'couvre' ? [33, -110] : EPAULE[cote], { coude: b, main: c } = plier(a, cible, q.coude);
    const u = [(b[0] - a[0]) / HAUT, (b[1] - a[1]) / HAUT], v = [(c[0] - b[0]) / AVANT, (c[1] - b[1]) / AVANT];
    const pt = (o, w, k) => n(o[0] + w[0] * k) + ' ' + n(o[1] + w[1] * k);
    const courte = p.tenue === 'tshirt';
    /* Devant le corps, le contour ne commence qu'un peu après l'épaule : le
       bras sort du vêtement au lieu d'être collé dessus. */
    const debut = cote === 'pres' || q.devant ? pt(a, u, 15) : pt(a, u, 0);
    /* Une montre se voit : la manche s'arrête plus haut. */
    const montre = q.tient === 'montre', bout = montre ? 19 : 35;
    const manche = courte ? [`M${debut}L${pt(a, u, 32)}`, `M${pt(a, u, 0)}L${pt(a, u, 32)}`]
      : [`M${debut}L${pt(b, u, 0)}L${pt(b, v, bout)}`, `M${pt(a, u, 0)}L${pt(b, u, 0)}L${pt(b, v, bout)}`];
    const peau = `M${pt(courte ? a : b, courte ? u : v, montre && !courte ? 8 : 20)}L${courte ? pt(b, u, 0) + 'L' : ''}${pt(c, v, 1)}`;
    const ligne = (d, w, col, bout = 'butt') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="${bout}" stroke-linejoin="round"/>`;
    const angle = q.angle !== undefined ? q.angle : Math.atan2(v[1], v[0]) * 180 / Math.PI;
    const poignet = [c[0] - v[0] * 2, c[1] - v[1] * 2];
    const objet = q.tient && TIENT[q.tient] ? `<g transform="translate(${n(c[0])} ${n(c[1])}) rotate(14)">${TIENT[q.tient]}</g>` : '';
    const fin = pt(courte ? a : b, courte ? u : v, courte ? 32 : bout);
    const ang = Math.atan2(courte ? u[1] : v[1], courte ? u[0] : v[0]) * 180 / Math.PI;
    const l = courte ? 11 : 10;
    return objet + main(p, q.main, poignet[0], poignet[1], angle, q.pouce) +
      ligne(peau, 17.6, T) + ligne(peau, 12.4, p.peau) +
      (q.bande || montre ? `<g transform="translate(${pt(b, v, montre ? 34 : 41)}) rotate(${n(Math.atan2(v[1], v[0]) * 180 / Math.PI)})"><rect x="-4" y="-9" width="${q.bande ? 14 : 8}" height="18" rx="3" fill="${q.bande ? '#FFFFFF' : '#F7D774'}" stroke="${T}" stroke-width="2.200"/>${q.bande ? trait('M0-7L4 7M5-7L9 7', 1.4, '#A9A3BC') : `<circle r="6.800" fill="#fff" stroke="${T}" stroke-width="2.200"/>` + trait('M0-3.500V0H2.800', 1.6)}</g>` : '') +
      ligne(manche[0], courte ? 27 : 25, T, 'butt') + ligne(manche[1], courte ? 21.4 : 19.4, p.manche || p.habit, 'round') +
      /* le bord de la manche */
      `<g transform="translate(${fin}) rotate(${n(ang)})"><path d="M-3 ${-l}V${l}H4.500V${-l}Z" fill="${p.manche || p.habit}"/><path d="M-3 ${-l - 1.5}H4.500V${l + 1.5}H-3" fill="none" stroke="${T}" stroke-width="2.600" stroke-linejoin="round"/><path d="M-3.500 ${-l + 2}V${l - 2}" stroke="${T}" stroke-width="1.600" opacity=".35"/></g>`;
  }

  /* ================= LES CHEVEUX ================= */
  const nuage = (p, ronds) => fondre(ronds, [], p.teinte, 2.8);
  const mecheux = p => assombrir(p.teinte, p.teinte < '#444444' ? 1.7 : .8);

  const COUPES = {
    court: { devant: p => plein('M-33-182C-41-222-20-240 6-239 31-238 42-218 36-192 33-203 27-209 17-211 3-204-11-206-20-212-24-203-23-194-24-184-27-189-32-189-33-182Z', p.teinte) + trait('M-8-229C4-233 16-230 23-224', 2, mecheux(p)) },
    raide: { devant: p => plein('M-33-178C-42-220-22-241 6-240 34-239 42-216 36-190L30-203 22-196 14-206 5-197-4-207-13-197-21-206C-24-198-23-190-25-182-28-187-32-187-33-178Z', p.teinte) + trait('M-10-230C2-235 14-232 22-226', 2, mecheux(p)) },
    ras: { devant: p => plein('M-32-186C-37-218-18-233 5-233 29-233 39-216 35-196 29-208 17-214 4-214-9-214-19-207-23-188-26-192-31-192-32-186Z', p.teinte) },
    long: {
      derriere: p => plein('M-37-190C-44-240 46-244 39-190 40-168 49-146 42-120 22-108-28-107-48-119-41-145-39-166-37-190Z', p.teinte),
      devant: p => plein('M-34-176C-42-222-18-241 7-240 32-239 43-217 36-184 33-201 25-213 12-220 0-207-15-201-23-186-26-174-26-162-34-148-38-158-35-168-34-176Z', p.teinte) + trait('M-24-212C-16-224-6-229 6-230', 2, mecheux(p)), oreille: false
    },
    carre: {
      derriere: p => plein('M-37-190C-43-240 46-243 39-190 41-172 43-160 38-146 18-138-24-137-43-146-39-160-38-174-37-190Z', p.teinte),
      devant: p => plein('M-35-172C-42-222-18-241 7-240 33-239 43-216 36-186 33-196 31-200 28-204 10-201-8-203-21-209-25-196-24-176-31-156-38-160-36-168-35-172Z', p.teinte) + trait('M-20-222C-8-232 8-233 20-227', 2, mecheux(p)), oreille: false
    },
    chignon: {
      derriere: p => `<circle cx="-12" cy="-242" r="15" fill="${p.teinte}" stroke="${T}" stroke-width="3"/>` + trait('M-20-244C-16-250-8-250-5-245', 2, mecheux(p)),
      devant: p => plein('M-33-180C-40-220-18-237 6-237 30-237 41-216 36-190 30-206 18-217 5-219-10-215-20-204-24-184-27-189-32-187-33-180Z', p.teinte) + trait('M-22-204C-15-217-6-224 4-227', 2, mecheux(p))
    },
    queue: {
      derriere: p => plein('M-26-226C-48-236-62-214-56-186-54-172-60-164-64-156-46-154-36-172-36-190-36-204-32-212-26-226Z', p.teinte),
      devant: p => plein('M-33-180C-40-222-18-240 6-239 31-238 42-218 36-190 32-204 24-212 14-216 2-206-14-204-23-186-27-190-32-188-33-180Z', p.teinte) + trait('M-24-208C-16-222-6-228 6-230', 2, mecheux(p))
    },
    chauve: { devant: p => plein('M-33-178C-39-196-37-208-30-215-24-206-24-194-24-184-27-188-32-187-33-178Z', p.teinte) + trait('M8-220C15-219 20-216 23-212', 2.4, 'rgba(255,255,255,.45)') },
    boucles: {
      derriere: p => nuage(p, [[-34, -186, 11], [-37, -203, 13], [-28, -220, 15], [-10, -232, 16], [12, -233, 16], [30, -222, 14], [37, -205, 11]]),
      devant: p => fondre([], [], p.teinte) + [[-26, -206, 11], [-13, -216, 12], [3, -219, 12], [18, -217, 11], [29, -208, 9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${p.teinte}"/>`).join('') +
        trait('M-31-197q5 4 10-1M-19-206q6 5 12 0M-4-209q7 5 13 0M12-208q6 4 12-1M25-201q5 2 8-2', 2.4) + trait('M-16-228q6-6 13-3M8-232q7-3 12 3', 2, mecheux(p))
    },
    permanente: {
      derriere: p => nuage(p, [[-36, -178, 10], [-38, -194, 12], [-32, -212, 14], [-16, -228, 15], [6, -233, 15], [26, -224, 14], [37, -207, 11]]),
      devant: p => [[-27, -206, 10], [-15, -216, 11], [1, -220, 11], [17, -217, 10], [28, -209, 8]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${p.teinte}"/>`).join('') +
        trait('M-32-198q5 4 10-1M-21-207q6 5 12 0M-6-210q7 5 13 0M10-209q6 4 12-1M23-203q5 2 9-2', 2.4)
    },
    foulard: {
      derriere: p => nuage(p, [[-30, -238, 11], [-40, -224, 9]]),
      devant: p => plein('M-34-188C-44-226-22-247 6-246 36-245 45-218 36-192 22-211-14-212-34-188Z', p.teinte) + trait('M-30-208C-14-228 10-232 34-216M-22-226C-8-238 12-240 27-232', 2.4, '#F7C24B')
    },
    voile: {
      derriere: p => plein('M4-242C-28-242-40-218-40-190-40-160-44-138-50-120-22-106 32-106 48-122 41-140 41-165 41-190 41-218 32-242 4-242Z', p.teinte),
      devant: p => `<path d="M4-242C-28-242-40-218-40-190-40-160-44-138-50-120-22-106 32-106 48-122 41-140 41-165 41-190 41-218 32-242 4-242ZM6-220C24-220 33-206 33-188 33-168 22-152 7-152-10-152-22-168-22-188-22-206-12-220 6-220Z" fill="${p.teinte}" fill-rule="evenodd" stroke="${T}" stroke-width="3" stroke-linejoin="round"/>` + trait('M-26-150C-10-134 18-134 34-150M-34-132C-12-120 18-122 32-134', 2, assombrir(p.teinte, .78)), oreille: false
    }
  };

  /* ================= LE VISAGE =================
     Un visage ne suffit jamais : la phrase et la bulle disent aussi ce que la
     personne ressent. yeux : [x, y], où va le regard. */
  function visage(p, air, [ex, ey]) {
    const g = -4, d = 22, y = -187;                     /* les deux yeux */
    const X = 10, B = -164;                             /* le milieu et la bouche */
    const fonce = p.peau < '#A00000' ? '#1B1428' : T;
    const l = (s, w = 3) => trait(s, w, fonce);
    const oeil = (k = 1) => [[g, 1], [d, .92]].map(([x, z]) =>
      `<ellipse cx="${x + ex}" cy="${y + ey}" rx="${n(3.7 * z * k)}" ry="${n(4.9 * z * k)}" fill="${fonce}"/><circle cx="${x + ex + 1.2}" cy="${y + ey - 1.8}" r="1.300" fill="#fff"/>`).join('');
    const clos = [g, d].map(x => l(`M${x - 5} ${y}q5 5 10 0`)).join('');
    const serres = l(`M${g - 5} ${y - 4}L${g + 5} ${y}L${g - 5} ${y + 3}M${d + 5} ${y - 4}L${d - 4} ${y}L${d + 5} ${y + 3}`);
    /* i : hauteur du sourcil côté nez ; o : côté tempe */
    const sourcils = (i, o) => l(`M${g - 7} ${y - 13 + o}Q${g} ${y - 17 + (i + o) / 2} ${g + 6} ${y - 14 + i}M${d - 6} ${y - 14 + i}Q${d} ${y - 17 + (i + o) / 2} ${d + 7} ${y - 13 + o}`, 2.8);
    const nez = trait(`M${X + 2} ${y + 5}q6 6-1 9`, 2.4, assombrir(p.peau, .62));
    const joues = o => `<ellipse cx="-11" cy="-173" rx="6.500" ry="4.500" fill="#E4574F" opacity="${o}"/><ellipse cx="29" cy="-173" rx="4.500" ry="4.500" fill="#E4574F" opacity="${o}"/>`;
    const ouverte = (rx, ry, dy = 0) => `<ellipse cx="${X}" cy="${B + dy}" rx="${rx}" ry="${ry}" fill="#7A2436" stroke="${fonce}" stroke-width="2.600"/>` + (ry > 5 ? `<path d="M${X - rx * .55} ${B + dy + ry * .55}q${rx * .55} ${-ry * .5} ${rx * 1.1} 0" fill="none" stroke="#E98A8F" stroke-width="3" stroke-linecap="round"/>` : '');
    const sourire = l(`M${X - 10} ${B - 3}Q${X} ${B + 9} ${X + 10} ${B - 3}`);
    const rire = `<path d="M${X - 11} ${B - 5}Q${X} ${B - 2} ${X + 11} ${B - 5}Q${X + 9} ${B + 9} ${X} ${B + 9}Q${X - 9} ${B + 9} ${X - 11} ${B - 5}Z" fill="#7A2436" stroke="${fonce}" stroke-width="2.600" stroke-linejoin="round"/><path d="M${X - 8} ${B - 2.500}Q${X} ${B - .5} ${X + 8} ${B - 2.500}" stroke="#fff" stroke-width="2.800" fill="none"/>`;
    switch (air) {
      case 'content': return joues(.26) + oeil() + sourcils(-1, 0) + nez + sourire;
      case 'ravi':    return joues(.32) + oeil() + sourcils(-3, -2) + nez + rire;
      case 'clos':    return joues(.34) + clos + sourcils(-1, 0) + nez + sourire;
      case 'parle':   return joues(.22) + oeil() + sourcils(-1, 0) + nez + ouverte(6.5, 5.5);
      case 'crie':    return joues(.4) + serres + sourcils(4, -1) + ouverte(9.5, 11, 1);
      case 'surpris': return joues(.16) + oeil(1.14) + sourcils(-7, -5) + nez + ouverte(5, 6.5, 1);
      case 'bisou':   return joues(.36) + clos + sourcils(-1, 0) + nez + `<path d="M${X + 1} ${B - 7}q10-1 7 6q4 6-6 7q-6-1-5-6t4-7Z" fill="#E0566B" stroke="${fonce}" stroke-width="2.200" stroke-linejoin="round"/><path d="M${X + 1} ${B - .5}h6" stroke="${fonce}" stroke-width="1.800" stroke-linecap="round"/>`;
      case 'gene':    return joues(.42) + oeil() + sourcils(-6, 1) + nez + l(`M${X - 9} ${B + 1}q4.500-5 9 0t9 0`);
      case 'inquiet': return joues(.14) + oeil(1.06) + sourcils(-7, 1) + nez + l(`M${X - 8} ${B + 3}Q${X} ${B - 4} ${X + 8} ${B + 3}`);
      case 'triste':  return joues(.2) + oeil(.95) + sourcils(-7, 3) + nez + l(`M${X - 9} ${B + 5}Q${X} ${B - 6} ${X + 9} ${B + 5}`);
      case 'fache':   return joues(.34) + oeil(.95) + sourcils(5, -3) + nez + l(`M${X - 9} ${B + 4}Q${X} ${B - 4} ${X + 9} ${B + 4}`);
      case 'mal':     return joues(.36) + serres + sourcils(3, 0) + nez + l(`M${X - 9} ${B + 1}l4.500-4 4.500 4 4.500-4 4.500 4`);
      /* Les sourcils seulement : la bouche reste neutre. */
      case 'fronce':  return joues(.2) + oeil(.95) + sourcils(6, -3) + trait('M6-203v5M11-203v5', 2, fonce) + nez + l(`M${X - 8} ${B + 1}H${X + 8}`);
      case 'souffle': return joues(.3) + clos + sourcils(-2, 1) + nez + ouverte(4.5, 4.5);
      case 'fatigue': return joues(.18) + clos + sourcils(-4, 2) + nez + ouverte(7, 9.5, 1);
      default:        return joues(.2) + oeil() + sourcils(0, 0) + nez + l(`M${X - 8} ${B}Q${X} ${B + 2.500} ${X + 8} ${B}`);
    }
  }

  /* ================= LES HABITS ================= */
  const TORSE = 'M-34 10C-36-26-38-66-38-98-38-122-26-134-8-137L13-137C28-134 36-122 36-100 36-68 34-26 33 10Z';

  function torse(p) {
    const t = p.tenue, f = assombrir(p.habit, .78);
    let s = plein(TORSE, p.habit);
    if (t === 'gilet' || t === 'blouse' || t === 'manteau') {
      s += `<path d="M-3-136L20-136 26 9H2Z" fill="${p.dessous}"/>`;
      if (t === 'blouse') s += trait('M9-126V6', 1.8, assombrir(p.dessous, .75));
      s += trait('M-4-136C2-112 2-60 2 9M21-135C27-112 27-60 26 9', 2.6);
      if (t === 'blouse') s += trait('M-10-136C-14-112-8-98 2-94 14-98 26-112 22-135', 3.4, '#4A5A72') + trait('M2-94V-80', 3.4, '#4A5A72') + `<circle cx="2" cy="-75" r="5.500" fill="#C9D4E0" stroke="${T}" stroke-width="2.200"/>` + trait('M-30-52h18M-30-52v18h18v-18', 2, '#A9B1C4');
      if (t === 'manteau') s += `<path d="M-14-138C-4-124 16-124 24-137L26-126C16-112-6-112-16-127Z" fill="${p.dessous}" stroke="${T}" stroke-width="2.600" stroke-linejoin="round"/>` + `<circle cx="-7" cy="-78" r="3" fill="${f}"/><circle cx="-7" cy="-50" r="3" fill="${f}"/>`;
      if (t === 'gilet') s += `<circle cx="-4" cy="-60" r="2.600" fill="${f}"/><circle cx="-4" cy="-36" r="2.600" fill="${f}"/>`;
    } else if (t === 'chemise') {
      s += trait('M9-126V9', 2, f) + [-104, -78, -52, -26].map(y => `<circle cx="9" cy="${y}" r="2.200" fill="${p.dessous}"/>`).join('') +
        plein('M-10-139L6-124-4-112-17-131ZM15-139L6-124 17-113 25-131Z', p.habit, 2.4);
    } else if (t === 'sweat') {
      s += plein('M-20-134C-14-146 20-147 27-133 20-120-12-119-20-134Z', assombrir(p.habit, .86), 2.6) + trait('M-2-124V-104M12-124V-107', 2.2, p.dessous) +
        trait('M-20-14C-18-30-12-38-8-42H22C26-38 30-28 31-14', 2.2, f);
    } else if (t === 'tablier') {
      s += `<path d="M-14-104H28L32 9H-26C-24-30-16-70-14-104Z" fill="${p.dessous}"/>` + trait('M-14-104C-12-116-10-128-8-137M27-104C24-118 20-128 15-137M-14-104H28M-14-104C-16-70-24-30-26 9', 2.4) + trait('M-8-50H26V-28H-8Z', 2, assombrir(p.dessous, .7));
    } else if (t === 'robe') {
      s += trait('M-13-137C-4-120 14-120 20-137', 6, p.dessous);
      s += [[-18, -96], [6, -100], [24, -78], [-6, -72], [-24, -58], [14, -50], [-8, -34], [24, -28], [-24, -14], [8, -10]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="${p.dessous}" stroke-width="2.600"/><circle cx="${x}" cy="${y}" r="1.400" fill="${p.dessous}"/>`).join('');
    } else {
      s += trait('M-12-137C-4-124 14-124 19-137', t === 'pull' ? 6 : 4, t === 'pull' ? f : p.dessous);
      if (t === 'pull') s += trait('M-32 0H31', 2.2, f);
      if (t === 'tshirt') s += `<path d="M-37-84H36.500V-72H-37Z" fill="${p.dessous}" opacity=".9"/>`;
    }
    /* l'ombre du côté du dos, puis le contour repassé par-dessus */
    return s + ombre('M-34 10C-36-26-38-66-38-98-38-112-34-122-28-128-26-92-27-40-22 10Z', .1) + trait(TORSE, 3);
  }

  function jambes(p, pose) {
    const pieds = { debout: [[-14, 60, -15, 112], [17, 60, 17, 112]], marche: [[-26, 58, -52, 104], [32, 52, 34, 112]], assis: [[34, 8, 38, 76], [48, 6, 54, 78]] }[pose];
    const bas = p.jupe ? p.peau : p.bas, w = p.jupe ? 13 : 22;
    const chaussure = ([, , x, y]) => plein(`M${x - 10} ${y + 10}V${y - 1}Q${x} ${y - 7} ${x + 8} ${y - 1}Q${x + 20} ${y + 1} ${x + 21} ${y + 10}Z`, '#4A4263', 2.6);
    const l = pieds.map(q => { const d = `M${q[0] < 0 ? -12 : 14} -2L${q[0]} ${q[1]}L${q[2]} ${q[3]}`; return chaussure(q) + trait(d, w + 6) + trait(d, w, bas); });
    return l[1] + l[0] + (p.jupe ? plein(pose === 'assis' ? 'M-33-6C-6-20 40-18 58-2L56 26C30 32-10 30-32 16Z' : 'M-33-6H32L42 54C20 62-22 62-43 54Z', p.bas) : '');
  }

  /* ================= UN PERSONNAGE ================= */
  const FACE = 'M-31-192C-32-217-16-227 3-227 24-227 34-212 34-191 34-168 23-149 7-148-11-148-30-166-31-192Z';

  function placer(o) {
    const s = o.s || 1, r = o.regard || 1, a = (o.penche || 0) * Math.PI / 180, x = o.x, y = o.y === undefined ? H : o.y;
    return {
      vers: ([u, v]) => [x + s * r * (u * Math.cos(a) - v * Math.sin(a)), y + s * (u * Math.sin(a) + v * Math.cos(a))],
      depuis: ([X, Y]) => { const u = (X - x) / (s * r), v = (Y - y) / s; return [u * Math.cos(a) + v * Math.sin(a), -u * Math.sin(a) + v * Math.cos(a)]; },
      mot: `translate(${n(x)} ${n(y)}) scale(${n(s * r * 100) / 100} ${s}) rotate(${o.penche || 0})`
    };
  }

  function perso(o) {
    let p = o.fiche || fiche(o.qui);
    /* Chez le coiffeur, le voile est retiré. */
    if (o.coiffe && p.coupe === 'voile') p = { ...p, coupe: 'carre', teinte: '#3A2A26' };
    const c = COUPES[p.coupe], place = placer(o);
    const pose = cote => {
      const v = o[cote] || 'repos';
      return typeof v === 'string' ? { ...(POSES[cote][v] || POSES[cote].repos) } : { coude: 1, ...v };
    };
    const pres = pose('pres'), loin = pose('loin');
    if (o.bande) pres.bande = true;
    const dessine = (cote, q) => bras(p, cote, q, place.depuis);
    const tete = `<g transform="translate(${o.baisse || 0} ${(o.baisse || 0) * .8}) rotate(${o.tete || 0} 2 -146)${o.tourne ? ' translate(4 0) scale(-1 1)' : ''}">`;
    const oreille = c.oreille === false ? '' : `<ellipse cx="-27" cy="-184" rx="6.500" ry="9" fill="${p.peau}" stroke="${T}" stroke-width="2.800"/>` + trait('M-28-188q-4 4 0 8', 1.8, assombrir(p.peau, .65)) + (p.boucle ? `<circle cx="-27" cy="-170" r="4.500" fill="none" stroke="#F0B429" stroke-width="3"/>` : '');
    const lunettes = p.lunettes ? `<rect x="-14" y="-197" width="20" height="19" rx="8" fill="#fff" fill-opacity=".28" stroke="${T}" stroke-width="2.400"/><rect x="13" y="-197" width="18" height="19" rx="8" fill="#fff" fill-opacity=".28" stroke="${T}" stroke-width="2.400"/>` + trait('M6-189q3.500-3 7 0M-14-189L-25-191', 2.4) : '';
    return `<g transform="${place.mot}">` +
      (o.jambes ? (o.jambes === 'assis' ? '' : `<ellipse cx="4" cy="123" rx="${o.jambes === 'marche' ? 62 : 46}" ry="7" fill="${T}" opacity=".14"/>`) : '') +
      tete + (c.derriere ? c.derriere(p) : '') + '</g>' +
      (loin.dessus || loin.devant ? '' : dessine('loin', loin)) +
      (o.jambes ? jambes(p, o.jambes) : '') +
      `<path d="M-9-156V-134Q2-124 15-134V-152Z" fill="${assombrir(p.peau, .85)}" stroke="${T}" stroke-width="2.800"/>` +
      torse(p) + (loin.devant ? dessine('loin', loin) : '') +
      (pres.dessus ? '' : dessine('pres', pres)) +
      tete + plein(FACE, p.peau) + ombre('M-31-192C-30-166-11-148 7-148-8-154-22-172-24-200Z', .08) +
      visage(p, o.air, o.yeux || [0, 0]) + lunettes + (c.oreille === false ? '' : oreille) + c.devant(p) + '</g>' +
      (loin.dessus ? dessine('loin', loin) : '') + (pres.dessus ? dessine('pres', pres) : '') + '</g>';
  }

  /* ================= LES DÉCORS ================= */
  const r = (x, y, l, h, f, rx = 0, o = '') => `<rect x="${x}" y="${y}" width="${l}" height="${h}" rx="${rx}" fill="${f}" ${o}/>`;
  const c = (x, y, k, f) => `<circle cx="${x}" cy="${y}" r="${k}" fill="${f}"/>`;
  const fenetres = (x, y, cols, rangs, f, dx = 22, dy = 30, l = 11, h = 16) => { let s = ''; for (let i = 0; i < cols; i++) for (let j = 0; j < rangs; j++) s += r(x + i * dx, y + j * dy, l, h, f, 2); return s; };
  const arbre = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${r(-5, -46, 10, 46, '#A98C78', 3)}${c(0, -78, 34, '#A9D0AE')}${c(-20, -60, 22, '#A9D0AE')}${c(21, -62, 23, '#A9D0AE')}${c(-9, -88, 13, '#BEDDC0')}</g>`;
  const plante = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0-34C-6-62-24-74-36-74-34-54-22-38 0-34ZM0-34C4-70 20-88 32-90 34-66 22-44 0-34ZM0-34C-8-70-4-92 2-102 12-86 10-58 0-34Z" fill="#8FC3A0"/><path d="M-18-36H18L13 0H-13Z" fill="#D99A78"/></g>`;

  /* Les fonds débordent de la case : si l'écran est plus large que l'image,
     le décor continue sur les côtés. */
  const DECORS = {
    bus: () => r(-300, 0, 1080, H, '#DDEEF8') + c(408, 54, 24, '#FBEFC9') +
      r(-8, 116, 78, 160, '#CADFEC') + r(78, 146, 60, 130, '#D2E5F0') + r(404, 126, 84, 150, '#CADFEC') +
      fenetres(4, 130, 3, 4, '#DDEEF8') + fenetres(88, 160, 2, 3, '#E3F1F9') + fenetres(416, 140, 3, 4, '#DDEEF8') +
      arbre(384, 270, 1.05) +
      r(-300, 262, 1080, 78, '#E3DEE4') + r(-300, 262, 1080, 5, '#CFC8D3') + r(-300, 318, 1080, 22, '#B9B4C2') +
      /* l'abri, le banc et le panneau */
      r(158, 104, 168, 162, '#EAF6FB', 4, 'opacity=".85"') + r(150, 94, 184, 13, '#8FA6BC', 6) + r(158, 104, 6, 162, '#A9BCCD') + r(320, 104, 6, 162, '#A9BCCD') +
      '<path d="M176 210L222 122M194 214L240 126" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>' +
      r(184, 224, 116, 9, '#C49A77', 4) + r(196, 233, 6, 32, '#A9BCCD') + r(282, 233, 6, 32, '#A9BCCD') +
      r(238, 34, 6, 62, '#8FA6BC') + c(241, 34, 23, '#2F9E67') + r(229, 24, 24, 16, '#fff', 4) + r(232, 27, 18, 6, '#2F9E67', 1.5) + c(235, 41, 2.6, '#fff') + c(247, 41, 2.6, '#fff'),

    rue: () => r(-300, 0, 1080, H, '#DDEEF8') +
      r(-300, 10, 422, 170, '#F3DCCB') + r(122, 32, 112, 148, '#DDE3F2') + r(234, 0, 130, 180, '#E3EDDC') + r(364, 22, 416, 158, '#F6E6C8') +
      fenetres(14, 28, 4, 2, '#fff', 27, 38, 15, 22) + fenetres(138, 50, 4, 1, '#fff', 24, 38, 14, 20) + fenetres(250, 18, 4, 2, '#fff', 28, 40, 15, 24) + fenetres(378, 40, 4, 1, '#fff', 27, 38, 14, 20) +
      /* les vitrines */
      r(14, 112, 98, 68, '#D8EEF4', 3) + r(8, 102, 110, 14, '#E39A8C', 3) + r(138, 108, 34, 72, '#B8C2DC', 3) + r(182, 108, 40, 44, '#F1F6FB', 3) + r(250, 116, 98, 64, '#EAF6EE', 3) + r(244, 104, 110, 14, '#8DBFA0', 3) + r(384, 104, 36, 76, '#D9BD8B', 3) + r(430, 104, 38, 44, '#FFF8E8', 3) +
      r(-300, 180, 1080, 26, '#EAE5EA') + r(-300, 204, 1080, 5, '#CFC8D3') + r(-300, 209, 1080, 88, '#A9A6B8') +
      [0, 1, 2, 3, 4, 5].map(i => `<path d="M${168 + i * 34} 209h20l${8 + i * 3} 88h-26Z" fill="#F4F2F6"/>`).join('') +
      r(-300, 295, 1080, 6, '#CFC8D3') + r(-300, 300, 1080, 40, '#EAE5EA'),

    cabinet: () => r(-300, 0, 1080, H, '#E4F1EE') + r(-300, 276, 1080, 64, '#D5C8BE') + r(-300, 270, 1080, 7, '#FFFFFF') +
      r(26, 34, 100, 104, '#FFFFFF', 6) + r(34, 42, 40, 88, '#CFE7F4', 3) + r(78, 42, 40, 88, '#CFE7F4', 3) + c(56, 112, 18, '#B9DAC0') + c(98, 120, 22, '#B9DAC0') +
      r(200, 36, 66, 96, '#FFFFFF', 4) + '<g fill="#8A93AC" font-family="Segoe UI,system-ui,sans-serif" font-weight="700" text-anchor="middle"><text x="233" y="64" font-size="24">E</text><text x="233" y="84" font-size="15">F P</text><text x="233" y="100" font-size="11">T O Z</text><text x="233" y="114" font-size="8">L P E D</text></g>' +
      /* le bureau, derrière */
      r(158, 196, 164, 12, '#C99F7C', 4) + r(168, 208, 144, 66, '#DDB896', 2) + r(182, 220, 50, 42, '#CFA682', 3) + c(207, 232, 3, '#A98261') + r(262, 160, 44, 30, '#5E6B86', 4) + r(266, 164, 36, 22, '#BFE0EE', 2) + r(281, 190, 6, 7, '#5E6B86') + r(184, 188, 38, 8, '#fff', 1) + r(188, 183, 38, 6, '#F4D9A8', 1) +
      plante(448, 276, 1.1),

    fete: () => r(-300, 0, 1080, H, '#FCE8DA') + r(-300, 276, 1080, 64, '#DDBFA9') + r(-300, 270, 1080, 7, '#FFF7F0') +
      /* la guirlande */
      '<path d="M-246 30C-160 62-80 62-6 18 80 62 160 62 240 30 320 62 400 62 486 18 560 62 640 62 726 30" fill="none" stroke="#C99E8A" stroke-width="3"/>' +
      [[34, 35, '#8FC3E8'], [82, 48, '#F3B65F'], [132, 50, '#E98E9B'], [184, 43, '#9BCBA5'], [292, 43, '#E98E9B'], [344, 50, '#8FC3E8'], [394, 48, '#F3B65F'], [444, 36, '#9BCBA5']].map(([x, y, f]) => `<path d="M${x - 12} ${y}h24l-12 24Z" fill="${f}"/>`).join('') +
      /* des gens, au loin, sans visage */
      [[196, '#EBC5B2'], [232, '#E7BBA9'], [272, '#EBC5B2']].map(([x, f], i) => c(x, 142 + i % 2 * 8, 15, f) + `<path d="M${x - 20} 276C${x - 24} 200 ${x - 18} 166 ${x} 166S${x + 24} 200 ${x + 20} 276Z" fill="${f}"/>` + (i === 1 ? '' : `<path d="M${x + (i ? 14 : -14)} 178L${x + (i ? 30 : -30)} 132" stroke="${f}" stroke-width="11" stroke-linecap="round"/>`)).join('') +
      /* l'enceinte */
      r(214, 214, 46, 62, '#7D708F', 5) + c(237, 230, 8, '#B9AEC9') + c(237, 254, 14, '#B9AEC9') + c(237, 254, 5, '#7D708F'),

    calme: () => r(-300, 0, 1080, H, '#E3E4F4') + r(-300, 276, 1080, 64, '#C9BFD2') + r(-300, 270, 1080, 7, '#F5F4FC') +
      r(44, 40, 104, 122, '#FFFFFF', 6) + r(52, 48, 88, 106, '#54609A', 3) + c(110, 78, 14, '#FBEFC9') + c(74, 74, 2, '#fff') + c(86, 112, 2, '#fff') + c(122, 122, 2, '#fff') + r(93, 48, 5, 106, '#fff') +
      r(382, 120, 6, 156, '#A79ABF') + '<path d="M356 122L370 82H400L414 122Z" fill="#FBE3A6"/><path d="M356 122L320 276H450L414 122Z" fill="#FFF6D8" opacity=".5"/>' + r(366, 272, 38, 6, '#A79ABF', 3) + plante(44, 276, .9),

    dehors: () => r(-300, 0, 1080, H, '#C9D3EC') + c(96, 58, 24, '#FBEFC9') + [[40, 34], [160, 40], [206, 84], [28, 110]].map(([x, y]) => c(x, y, 2.2, '#fff')).join('') +
      arbre(60, 270, 1.1) + r(270, 0, 510, 272, '#E9CFC1') + r(290, 8, 50, 52, '#FCE9A9', 4) + r(404, 8, 50, 52, '#FCE9A9', 4) + r(313, 8, 4, 52, '#E9CFC1') + r(427, 8, 4, 52, '#E9CFC1') +
      r(316, 74, 112, 198, '#FFFFFF', 4) + r(325, 83, 94, 189, '#C86F62', 3) + r(338, 98, 30, 62, '#DB8B7E', 2) + r(376, 98, 30, 62, '#DB8B7E', 2) + c(408, 188, 5, '#FBE3A6') +
      r(-300, 270, 1080, 70, '#B4AFC4') + r(312, 268, 120, 9, '#DAD4E0', 2)
  };

  /* Des objets qu'on pose entre deux personnages. */
  const OBJETS = {
    notes: () => trait('M0 0V-26L16-31V-5', 3.4, '#8B6FA8') + c(-4, 1, 5, '#8B6FA8') + c(12, -4, 5, '#8B6FA8'),
    bruit: () => trait('M0 0l9-13 5 11 9-13M4 22l12-6 1 11 13-6', 4, '#D9705E'),
    fauteuil: () => plein('M-66 90V-60C-66-104-50-120-14-120H6C38-120 48-104 48-64V90Z', '#8E86C4') + plein('M-58 34H74V92H-58Z', '#A29AD6') + plein('M-82 92V0C-82-14-54-14-54 0V92Z', '#A29AD6'),
    accoudoir: () => plein('M-26 92V-2C-26-18 10-18 10-2V92Z', '#A29AD6'),
    main: o => main(fiche(o.qui), o.forme, 0, 0, o.angle || 0, o.pouce),
    coeur: () => '<path d="M0 9C-18-4-10-17 0-8 10-17 18-4 0 9Z" fill="#E4627A"/>',
    sursaut: () => trait('M0 0L-6-14M12-3V-18M24 0L30-14', 3.6, '#8B6FA8'),
    porte: () => r(-34, -96, 68, 98, '#FFFFFF', 3) + r(-28, -90, 56, 92, '#8FB7D8', 2) + '<path d="M-28-90L4-78V14L-28 2Z" fill="#C86F62"/>' + c(-2, -34, 3, '#FBE3A6'),
    message: () => plein('M-24-34H24Q30-34 30-28V-6Q30 0 24 0H-10L-20 11V0H-24Q-30 0-30-6V-28Q-30-34-24-34Z', '#fff', 2.6) + trait('M-18-22H18M-18-12H6', 3, '#8FA6BC')
  };
  /* js/decors.js complète les lieux, les objets, les gestes et les gens. */
  function ajouter(o) {
    Object.assign(DECORS, o.decors);
    Object.assign(OBJETS, o.objets);
    Object.assign(GENS, o.gens);
    for (const cote in o.poses) Object.assign(POSES[cote], o.poses[cote]);
  }

  const objet = o => `<g transform="translate(${o.x} ${o.y}) scale(${o.retourne ? -(o.s || 1) : o.s || 1} ${o.s || 1})">${OBJETS[o.objet](o)}</g>`;

  /* ================= LES BULLES =================
     Le texte est mesuré puis posé avec textContent : un prénom long tient, et
     un texte personnel n'entre jamais dans la page comme du code. */
  const POLICE = '"Segoe UI",system-ui,sans-serif', CORPS = 21, LIGNE = 26;
  let regle = null;

  function balise(nom, attributs, parent) {
    const e = document.createElementNS(NS, nom);
    for (const k in attributs) e.setAttribute(k, attributs[k]);
    if (parent) parent.append(e);
    return e;
  }

  function mesurer(texte, taille, gras) {
    if (!regle) {
      const s = balise('svg', { width: 10, height: 10, 'aria-hidden': 'true' }, document.body);
      s.style.cssText = 'position:absolute;left:-99px;top:0;visibility:hidden;pointer-events:none';
      regle = balise('text', { 'font-family': POLICE }, s);
    }
    regle.setAttribute('font-size', taille);
    regle.setAttribute('font-weight', gras ? 700 : 500);
    regle.textContent = texte;
    return regle.getComputedTextLength() || texte.length * taille * .5;
  }

  /* Coupe entre deux mots, avec des lignes de longueur proche. */
  function couper(texte, max, taille, gras) {
    /* L'espace avant ! ? : ; et dans les guillemets ne se coupe jamais. */
    const mots = texte.replace(/ ([!?:;»…])/g, '\u00a0$1').replace(/« /g, '«\u00a0').split(' ');
    const remplir = l => mots.reduce((s, m) => {
      const essai = s.length ? s[s.length - 1] + ' ' + m : m;
      if (s.length && mesurer(essai, taille, gras) <= l) s[s.length - 1] = essai; else s.push(m);
      return s;
    }, []);
    const but = remplir(max).length;
    let l = max;
    while (l > 40 && remplir(l - 8).length === but) l -= 8;
    return remplir(l);
  }

  function bulle(parent, o) {
    const cadre = o.cadre || [L, H], gras = !!o.crie;
    let taille = o.taille || CORPS;
    /* Un prénom très long écrit plus petit, plutôt que de cacher le visage. */
    const place = o.cote && cadre[0] < 300 ? 113 : cadre[0] - 40, long = Math.max(...o.t.split(o.cote ? ' ' : /[ \u00a0]/).map(m => mesurer(m, taille, gras))) + taille * 1.5;
    let max = o.max || 190;
    if (long > place) { taille = Math.max(12, Math.floor(taille * place / long)); max = Math.min(max, place - taille * 1.5 + 2); }
    const ligne = taille / CORPS * LIGNE;
    const lignes = couper(o.t, max, taille, gras);
    const l = Math.max(...lignes.map(t => mesurer(t, taille, gras))) + taille * 1.5, h = lignes.length * ligne + taille * .8;
    const [ax, ay] = o.ancre, bord = o.pense ? 18 : 5;
    const x = Math.max(bord, Math.min(cadre[0] - bord - l, o.x === undefined ? ax - l / 2 : o.x - l / 2));
    const y = Math.max(bord, o.y === undefined ? ay - h - (o.pense ? 32 : 20) : o.y);
    const g = balise('g', {}, parent), bas = y + h, droite = x + l;
    if (o.pense) {
      const ronds = [], pas = (long, but) => Math.max(1, Math.round(long / but)), nx = pas(l, 25), ny = pas(h, 24);
      for (let i = 0; i <= nx; i++) ronds.push([x + l * i / nx, y + 4], [x + l * i / nx, bas - 4]);
      for (let i = 1; i < ny; i++) ronds.push([x + 2, y + h * i / ny], [droite - 2, y + h * i / ny]);
      const dx = Math.max(x + 20, Math.min(droite - 20, ax)), d = [ax - dx, ay - bas - 8];
      const suite = [[dx + d[0] * .25, bas + 8 + d[1] * .45, 6], [dx + d[0] * .8, bas + 8 + d[1] * .95, 3.8]];
      let s = '';
      for (const [couleur, plus] of [[T, 2.4], ['#fff', 0]]) {
        s += ronds.map(([a, b]) => `<circle cx="${n(a)}" cy="${n(b)}" r="${13 + plus}" fill="${couleur}"/>`).join('') + r(n(x), n(y), n(l), n(h), couleur);
        s += suite.map(([a, b, k]) => `<circle cx="${n(a)}" cy="${n(b)}" r="${k + plus}" fill="${couleur}"/>`).join('');
      }
      g.innerHTML = s;
    } else {
      const k = 14, qx = Math.max(x + k + 11, Math.min(droite - k - 11, ax + (o.queue || 0)));
      /* cote : la bulle est à droite du visage, sa pointe part de son bord gauche. */
      const d = o.cote ? `M${n(x + k)} ${n(y)}H${n(droite - k)}Q${n(droite)} ${n(y)} ${n(droite)} ${n(y + k)}V${n(bas - k)}Q${n(droite)} ${n(bas)} ${n(droite - k)} ${n(bas)}H${n(x + 26)}L${n(x - 6)} ${n(bas + 17)}L${n(x + 9)} ${n(bas - 1)}Q${n(x)} ${n(bas - 2)} ${n(x)} ${n(bas - k)}V${n(y + k)}Q${n(x)} ${n(y)} ${n(x + k)} ${n(y)}Z` : `M${n(x + k)} ${n(y)}H${n(droite - k)}Q${n(droite)} ${n(y)} ${n(droite)} ${n(y + k)}V${n(bas - k)}Q${n(droite)} ${n(bas)} ${n(droite - k)} ${n(bas)}H${n(qx + 10)}L${n(ax)} ${n(ay)}L${n(qx - 9)} ${n(bas)}H${n(x + k)}Q${n(x)} ${n(bas)} ${n(x)} ${n(bas - k)}V${n(y + k)}Q${n(x)} ${n(y)} ${n(x + k)} ${n(y)}Z`;
      g.innerHTML = plein(d, '#fff', o.crie ? 4.6 : 2.8);
    }
    lignes.forEach((t, i) => {
      balise('text', { x: n(x + l / 2), y: n(y + taille * .4 + ligne * (i + .74)), 'text-anchor': 'middle', 'font-family': POLICE, 'font-size': taille, 'font-weight': gras ? 700 : 500, fill: T }, g).textContent = t;
    });
  }

  /* ================= UNE CASE =================
     o.decor, o.plan (personnages et objets, du fond vers l'avant), o.alt.
     paroles : { dit: {qui: texte}, pense: {qui: texte} }, écrites dans
     scenes.js. o.bulles[qui] déplace une bulle si besoin. */
  const ordre = l => l.map(x => x.objet ? objet(x) : perso(x)).join('');

  function poserBulles(svg, o, paroles, cadre) {
    for (const sorte of ['dit', 'pense']) {
      const l = paroles && paroles[sorte];
      for (const qui in l || {}) {
        const g = o.plan.find(x => x.qui === qui && !x.objet);
        /* « telephone » : un message, qui sort du téléphone et de personne. */
        const reglage = { ...o.style, ...(o.bulles && o.bulles[qui]) };
        if (reglage.ancre) { bulle(svg, { t: l[qui], pense: sorte === 'pense', cadre, ...reglage }); continue; }
        if (!g) continue;
        const air = Math.min(1, (g.s || 1));
        bulle(svg, { t: l[qui], ancre: placer(g).vers([reglage.ax === undefined ? 8 : reglage.ax, -244 - 4 / air]), pense: sorte === 'pense', cadre, ...reglage });
      }
    }
  }

  /* Les prénoms écrits dans un dessin (l'écran du téléphone) : le dessin sort
     avec ceux de départ, puis les vrais sont posés comme du texte. */
  function nommer(svg) {
    if (!global.Scenes || !Object.values(etat.prenoms).some(Boolean)) return;
    svg.querySelectorAll('text').forEach(t => {
      const neuf = Scenes.nommer(t.textContent);
      if (neuf === t.textContent) return;
      const taille = Number(t.getAttribute('font-size')), l = mesurer(neuf, taille, true), place = Number(t.dataset.place) || 150;
      t.textContent = neuf;
      if (l > place) t.setAttribute('font-size', Math.floor(taille * place / l * 10) / 10);
    });
  }

  function dessiner(o, paroles, alt) {
    const svg = balise('svg', { viewBox: `0 0 ${L} ${H}`, class: 'case-dessin' });
    if (alt) { svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', alt); } else svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = DECORS[o.decor]() + ordre(o.plan);
    nommer(svg);
    poserBulles(svg, o, paroles, [L, H]);
    return svg;
  }

  /* La vignette d'une réponse : mon geste, et rien d'autre. */
  const VL = 200, VH = 150;
  function vignette(o, paroles) {
    const svg = balise('svg', { viewBox: `0 0 ${VL} ${VH}`, class: 'vignette', 'aria-hidden': 'true', preserveAspectRatio: 'xMidYMid slice' });
    svg.innerHTML = r(0, 0, VL, VH, '#F1EAF7') + ordre(o.plan);
    const reglages = {};
    for (const qui in (o.bulles || { moi: {} })) reglages[qui] = { taille: 25, max: 130, ...(o.bulles || {})[qui] };
    poserBulles(svg, { ...o, bulles: reglages }, paroles, [VL, VH]);
    return svg;
  }

  /* Un portrait, pour « Les personnages » et les réglages. */
  function portrait(qui, options = {}) {
    const svg = balise('svg', { viewBox: '-70 -262 140 262', class: 'portrait', 'aria-hidden': 'true' });
    svg.innerHTML = perso({ qui, x: 0, y: 0, air: 'content', ...options });
    return svg;
  }
  const buste = (qui, options) => { const s = portrait(qui, options); s.setAttribute('viewBox', '-62 -256 124 150'); return s; };

  function bulleSeule(t, pense) {
    const svg = balise('svg', { viewBox: '0 0 200 112', class: 'bulle-seule', 'aria-hidden': 'true' });
    bulle(svg, { t, pense, ancre: [100, 100], cadre: [200, 112], y: pense ? 20 : 14 });
    return svg;
  }

  global.Theatre = {
    ajouter, outils: { T, trait, plein, r, c, fenetres, arbre, plante },
    dessiner, vignette, portrait, buste, bulleSeule, etat, MOI, PROCHES, GENS, POSES, DECORS,
    apparences: MOI.map((f, i) => i),
    AIRS: ['neutre', 'content', 'ravi', 'clos', 'parle', 'crie', 'surpris', 'bisou', 'gene', 'inquiet', 'triste', 'fache', 'mal', 'fatigue']
  };
})(window);
