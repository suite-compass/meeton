/* decors-2.js — les lieux, les objets et les gens des thèmes 7 à 12, et des
   histoires et des signes ajoutés avec eux.

   Même règle que dans decors.js : un décor n'a pas de contour noir, un objet
   qu'on tient ou qu'on utilise en a un. */
(function () {
  'use strict';

  const { T, trait, plein, r, c, plante } = Theatre.outils;
  const fond = (y, h, f) => r(-300, y, 1080, h, f);
  const boite = (x, y, l, h, f, rx = 4, w = 3) => `<rect x="${x}" y="${y}" width="${l}" height="${h}" rx="${rx}" fill="${f}" stroke="${T}" stroke-width="${w}"/>`;
  const rond = (x, y, k, f, w = 2.6) => `<circle cx="${x}" cy="${y}" r="${k}" fill="${f}" stroke="${T}" stroke-width="${w}"/>`;
  const place = (x, y, s, dessin) => `<g transform="translate(${x} ${y}) scale(${s})">${dessin}</g>`;
  const piece = (mur, sol) => fond(0, 340, mur) + fond(276, 64, sol) + fond(270, 7, '#fff');
  const TEINTES = ['#EFB9A8', '#B9D8C2', '#F3D9A0', '#BBD0EA', '#D9C6E2'];
  const cintre = (x, y, f) => `<path d="M${x} ${y}l-20 14 6 12 6-4v48h16v-48l6 4 6-12Z" fill="${f}"/>`;
  const fiole = (x, f) => r(x, 176, 12, 22, f, 3) + r(x + 3, 169, 6, 8, '#fff', 2);

  const DECORS = {
    /* Un long couloir : le bout est loin, au milieu de l'image. */
    longCouloir: () => fond(0, 340, '#F6F2EA') + '<path d="M-300 493V-110L250 92V212Z" fill="#E9E1D3"/><path d="M780 545V-212L350 92V212Z" fill="#E9E1D3"/>' + r(250, 92, 100, 120, '#DCD2C2') +
      '<path d="M250 212H350L780 545H-300V493Z" fill="#CDBBA8"/><path d="M272 212H328L420 340H180Z" fill="#BFA98F"/>' + r(284, 128, 32, 84, '#B9D3DF', 2) +
      '<path d="M196 100L228 110V223L196 240Z" fill="#A9C4B4"/><path d="M376 100L412 78V270L376 233Z" fill="#A9C4B4"/><path d="M250 92L240 70H362L350 92Z" fill="#fff" opacity=".8"/>',
    coiffeur: () => piece('#F7EAF0', '#D8C6CC') +
      [40, 300].map(x => r(x, 22, 140, 140, '#fff', 14) + r(x + 9, 31, 122, 122, '#DCEDF5', 9) + `<path d="M${x + 24} 120l54-74M${x + 48} 132l44-60" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/>`).join('') +
      r(20, 198, 440, 10, '#C99F7C', 3) + [44, 64, 84, 150, 322, 396, 416].map((x, i) => fiole(x, TEINTES[i % 5])).join('') + plante(238, 198, .55),
    cafe: () => piece('#FBF0E0', '#CDB49C') + r(28, 26, 128, 118, '#fff', 5) + r(36, 34, 112, 102, '#CFE7F4', 3) + r(89, 34, 6, 102, '#fff') +
      r(210, 64, 236, 8, '#C99F7C', 3) + r(210, 122, 236, 8, '#C99F7C', 3) + [0, 1, 2, 3, 4, 5, 6].map(i => r(222 + i * 32, 46, 18, 18, TEINTES[i % 5], 4) + r(222 + i * 32, 100, 18, 22, TEINTES[(i + 2) % 5], 4)).join('') +
      r(200, 186, 260, 88, '#D9B894', 4) + r(192, 176, 276, 12, '#C99F7C', 4) + '<path d="M176 0V26M326 0V18" stroke="#B9A48E" stroke-width="3"/><path d="M158 42C158 20 194 20 194 42ZM308 34C308 12 344 12 344 34Z" fill="#E9A98F"/>',
    vetements: () => piece('#F1EDF7', '#D3C8D6') + r(20, 52, 150, 7, '#A79ABF', 3) + r(24, 52, 6, 220, '#A79ABF') + r(160, 52, 6, 220, '#A79ABF') + [0, 1, 2, 3].map(i => cintre(48 + i * 32, 60, TEINTES[i])).join('') + [0, 1, 2, 3].map(i => cintre(48 + i * 32, 158, TEINTES[(i + 3) % 5])).join('') + r(20, 150, 150, 7, '#A79ABF', 3) +
      r(196, 40, 70, 96, '#fff', 4) + r(203, 47, 56, 82, '#DCEDF5', 3),
    couloir: () => piece('#EFEAE0', '#CDBBA8') + r(30, 54, 84, 66, '#fff', 4) + r(38, 62, 68, 50, '#CFE7F4', 2) + '<path d="M38 112L62 82 80 98 92 88 106 112Z" fill="#A9CDAE"/>' + plante(40, 274, .85) + r(140, 292, 220, 10, '#BFA98F', 5),
    dentiste: () => piece('#E6F3F5', '#CBD6DB') + r(36, 34, 78, 92, '#fff', 4) + '<path d="M57 58C62 50 70 58 75 58S88 50 93 58C98 70 90 78 88 96 86 108 80 104 78 92 77 86 73 86 72 92 70 104 64 108 62 96 60 78 52 70 57 58Z" fill="#CFE4EE"/>' +
      r(352, 60, 108, 70, '#fff', 5) + r(360, 68, 44, 54, '#DDF0F2', 3) + r(408, 68, 44, 54, '#DDF0F2', 3) + r(340, 196, 130, 10, '#A9BCCD', 3) + r(346, 206, 118, 66, '#fff', 3) + r(346, 236, 118, 3, '#D5E2E8') +
      '<path d="M232 0V34L286 62" fill="none" stroke="#A9BCCD" stroke-width="7" stroke-linejoin="round"/><path d="M268 52L306 70 296 88 258 70Z" fill="#8FA6BC"/><path d="M262 76L292 90 286 98 256 84Z" fill="#FFF3C9"/>'
  };

  const PLATS = {
    pates: '<path d="M-28-8C-26-28 26-28 28-8Z" fill="#F4D58A"/>' + trait('M-20-10q8-14 16 0t16 0M-12-17q8-8 14 0t12 2', 3, '#D9A94E') + '<path d="M-9-20C-6-28 8-28 10-20 6-15-4-15-9-20Z" fill="#D9604F"/>',
    salade: '<path d="M-30-7C-34-20-20-26-14-20-8-32 8-30 10-21 20-28 34-18 28-7Z" fill="#8CC48A"/>' + c(-10, -14, 5, '#E0604F') + c(12, -13, 5, '#E0604F') + trait('M-22-14l8 4M2-20l4 7', 2.4, '#5E9E63'),
    noix: '<path d="M-30-7C-34-20-20-26-14-20-8-32 8-30 10-21 20-28 34-18 28-7Z" fill="#8CC48A"/>' + [[-16, -15], [0, -20], [15, -14]].map(([x, y]) => rond(x, y, 6, '#C28E58', 2) + trait(`M${x} ${y - 4}v8`, 1.6)).join(''),
    poisson: plein('M-24-10C-14-24 10-24 18-10L30-19V-1L18-10C10 0-14 0-24-10Z', '#9CC3DC', 2.4) + rond(-13, -12, 1.8, T, 0) + trait('M-2-17q5 7 0 13M7-16q4 6 0 11', 2)
  };

  const OBJETS = {
    /* ---- la boulangerie, la caisse, le café ---- */
    croissant: () => plein('M-24 8C-30-10-14-22 0-22S30-10 24 8C18 12 15 4 10 0 4-4-4-4-10 0-15 4-18 12-24 8Z', '#E3AE6A', 2.6) + trait('M-9-20L-12-2M9-20L12-2M-20-12L-19 2M20-12L19 2', 2.2, '#B97F3E'),
    viennoiserie: () => boite(-22, -14, 44, 22, '#E3AE6A', 9, 2.6) + trait('M-12-13L-8 7M4-13L8 7', 2.2, '#B97F3E') + '<path d="M-23-6h5v6h-5ZM18-6h5v6h-5Z" fill="#6A3F2C"/>',
    plateauVide: () => boite(-32, -5, 64, 9, '#EEF2F8', 3, 2.6) + trait('M-14-9h.1M2-8h.1M14-10h.1', 4, '#C98F4E'),
    pieces: () => [[-18, 3], [2, -6], [18, 6], [-4, 12]].map(([x, y]) => rond(x, y, 8, '#F4C24A', 2.4)).join(''),
    porteMonnaie: () => plein('M-22-8C-22-16 22-16 22-8V14C22 20-22 20-22 14Z', '#C86F62', 2.8) + trait('M-22-4H22', 2.4) + rond(0, -4, 4, '#F4C24A', 2),
    assiette: o => `<ellipse cx="0" cy="0" rx="44" ry="9" fill="#fff" stroke="${T}" stroke-width="2.800"/>` + (PLATS[o.plat] || ''),
    tasse: o => o.cassee ? OBJETS.morceaux() : trait('M17-24C32-26 32-6 15-8', 7) + trait('M17-24C32-26 32-6 15-8', 2.4, '#E9A98F') + plein('M-19-32H19L15 0H-15Z', '#E9A98F', 2.8) + `<ellipse cx="0" cy="-32" rx="19" ry="5" fill="${o.vide ? '#fff' : '#7A4A30'}" stroke="${T}" stroke-width="2.400"/>`,
    /* L'écran éteint, tout noir. */
    telephoneNoir: () => boite(-13, -24, 26, 46, '#3A3552', 5, 2.6) + '<rect x="-9" y="-18" width="18" height="33" rx="2" fill="#14122B"/><path d="M-5-3L5 7M5-3L-5 7" stroke="#8A84B0" stroke-width="2.400" stroke-linecap="round"/>',
    vapeur: () => trait('M-8 0q-7-8 0-16t0-16M8 0q-7-8 0-16t0-16', 3.4, '#B9AEC9'),
    morceaux: () => plein('M-34 4L-26-20-8-14-12 5Z', '#E9A98F', 2.6) + plein('M2 5L6-12 24-16 30 4Z', '#E9A98F', 2.6) + plein('M-7 12L4 9 8 18-6 19Z', '#F4C9B4', 2.4) + trait('M36-6C46-10 48 4 38 4', 5) + trait('M36-6C46-10 48 4 38 4', 1.8, '#E9A98F'),
    menu: () => plein('M-20-28H20V26H-20Z', '#7A4E8C', 2.8) + '<rect x="-14" y="-22" width="28" height="42" rx="2" fill="#FFF8E8"/>' + trait('M-8-14H8M-8-6H8M-8 2H8M-8 10H3', 2.4, '#A79FB8'),
    /* ---- la cabine d'essayage ---- */
    cabine: o => boite(-66, -214, 132, 218, '#C9B6DF', 4) + `<rect x="-57" y="-204" width="114" height="206" fill="#F4F0FA"/>` + trait('M-70-196H70', 8, '#8A7F9C') +
      (o.ouverte ? plein('M-60-196H-32C-28-120-36-50-30 2H-60Z', '#9C86C4', 2.8) : plein('M-60-196H60V2H-60Z', '#9C86C4', 2.8) + trait('M-38-190V-4M-14-190V-4M12-190V-4M36-190V-4', 2.2, '#7D67A6') + (o.pieds ? place(-14, 2, 1, plein('M-9 4V-6Q0-11 7-6 18-4 18 4Z', '#4A4263', 2.4)) + place(14, 2, 1, plein('M-9 4V-6Q0-11 7-6 18-4 18 4Z', '#4A4263', 2.4)) : '')),
    /* Devant la personne : le bord du rideau. */
    rideau: () => plein('M-28-196H2C8-120-6-50 0 2H-28Z', '#9C86C4', 2.8) + trait('M-14-190V-4', 2.2, '#7D67A6'),
    /* ---- le coiffeur ---- */
    fauteuilCoiffeur: () => boite(-9, 30, 18, 60, '#8A7F9C', 3) + boite(-44, -106, 88, 116, '#7D5A7E', 16) + boite(-52, -2, 104, 36, '#93708F', 9),
    cape: () => plein('M-14-140C-4-128 14-128 22-140 44-128 56-96 66-30L72 30H-68L-58-30C-52-96-38-130-14-140Z', '#B9A6D6') + trait('M-26-112C-34-70-38-30-40 24M4-126V24M34-112C42-70 46-30 48 24', 2.2, '#9A84BD') + trait('M-15-139C-5-126 14-126 23-139', 5, '#7D67A6'),
    meches: () => trait('M-24-6q6-8 12-2M4-18q7-6 12 0M22 4q6-8 12-2M-8 14q6-8 12-2', 4, '#5A3826'),
    ciseaux: () => trait('M-28-12L10 6M-28 8L10-8', 7) + trait('M-28-12L10 6M-28 8L10-8', 3, '#D5DEE8') + '<g fill="none" stroke="#C86F62" stroke-width="5"><circle cx="18" cy="11" r="8"/><circle cx="18" cy="-13" r="8"/></g>',
    peigne: () => boite(-26, -6, 52, 8, '#F0B44F', 3, 2.4) + trait('M-22 4V11M-15 4V11M-8 4V11M-1 4V11M6 4V11M13 4V11M20 4V11', 2.8),
    photoCoupe: () => boite(-20, -26, 40, 50, '#fff', 4, 2.6) + '<rect x="-15" y="-21" width="30" height="34" fill="#D5EBDD"/>' + plein('M-9-3C-10-18 10-18 9-3 8 8-8 8-9-3Z', '#F0C3A2', 2) + plein('M-10-4C-14-22 14-22 10-4 6-12-6-12-10-4Z', '#5A3826', 2),
    bac: () => plein('M-62-20C-62 26 40 26 44-14L58-20 54-32H-62Z', '#fff') + trait('M-48-32V-54C-48-68-28-68-26-54', 8) + trait('M-48-32V-54C-48-68-28-68-26-54', 3.4, '#C9D4E0') + boite(-70, 12, 34, 116, '#E3E9F0', 4),
    eau: () => trait('M0 0V18M-9 3V15M9 3V15', 4, '#6DB5DF'),
    mousse: () => [[-16, 2, 11], [0, -6, 13], [16, 1, 11], [6, 8, 9]].map(([x, y, k]) => rond(x, y, k, '#fff', 2.2)).join('') + '<g fill="#fff"><circle cx="-14" cy="3" r="9"/><circle cx="1" cy="0" r="11"/><circle cx="14" cy="2" r="9"/></g>',
    miroir: () => trait('M0 26V48', 8) + trait('M0 26V48', 3.4, '#C99F7C') + rond(0, 0, 28, '#C99F7C', 2.8) + rond(0, 0, 21, '#DCEDF5', 2) + trait('M-9 8L6-10', 4, '#fff'),
    /* ---- la dentiste ---- */
    siegeDentiste: () => plein('M-96-160C-86-176-62-172-54-156L10 30C40 34 92 30 124 38V64H-22C-34 62-40 56-44 46Z', '#8FC3C9') + boite(20, 62, 26, 60, '#C9D5DA', 3) + boite(-10, 114, 90, 12, '#A9BCCD', 4),
    outilDent: () => trait('M-24 0H22', 7) + trait('M-24 0H22', 3, '#D5DEE8') + rond(-28, -2, 6, '#DCEDF5', 2.2),
    balle: () => rond(0, 0, 13, '#F0A93C', 2.6) + trait('M-10-7q10 7 20 0M-10 7q10-7 20 0', 2, '#B97F3E'),
    livre: o => plein('M0-16C-14-26-30-24-40-20V18C-30 14-14 12 0 22 14 12 30 14 40 18V-20C30-24 14-26 0-16Z', o.mouille ? '#D3E6F2' : '#fff', 2.8) + trait('M0-16V22', 2.4) + (o.mouille ? trait('M-32-10q6 6 12 0t12 0M8-10q6 6 12 0t12 0', 2.6, '#6DB5DF') + place(-26, 32, .9, OBJETS.goutte()) + place(24, 34, .9, OBJETS.goutte()) : trait('M-32-12L-8-9M-32-3L-8 0M-32 6L-8 9M32-12L8-9M32-3L8 0M32 6L8 9', 2.2, '#A79FB8')),
    livreFerme: () => boite(-24, -30, 48, 60, '#5E9BC4', 4) + trait('M-15-30V30', 2.4) + boite(-7, -18, 24, 14, '#FFF8E8', 2, 2),
    goutte: () => plein('M0-10C7 0 6 8 0 8S-7 0 0-10Z', '#8CCBEA', 2.2),
    horloge: o => rond(0, 0, 30, '#fff', 3) + trait(o.tard ? 'M0-2V-19M0-2L12 9' : 'M0-2V-19M0-2H13', 3.6) + rond(0, -1, 2.4, T, 0),
    /* ---- chez moi ---- */
    porteMaison: o => r(-60, -214, 120, 218, '#fff', 4) + (o.ouverte ? (o.dedans ? r(-50, -204, 100, 206, '#F3EADD', 2) + r(-50, -26, 100, 28, '#D9C6B4') + r(-28, -166, 44, 40, '#fff', 3) + r(-22, -160, 32, 28, '#BFD9EA') : r(-50, -204, 100, 206, '#DDEEF8', 2) + '<path d="M-50 2V-40C-20-60 20-30 50-48V2Z" fill="#C4E1C2"/>') + plein('M50-204L88-188V22L50 2Z', '#6FA0B8')
      : boite(-50, -204, 100, 206, '#6FA0B8', 3) + boite(-34, -186, 68, 72, '#8DB9CD', 3, 2.2) + rond(-36, -88, 5.5, '#F7D774', 2.4)),
    porteBain: o => r(-60, -214, 120, 218, '#fff', 4) + (o.ouverte ? r(-50, -204, 100, 206, '#DDF0F2', 2) + [0, 1, 2, 3].map(j => trait(`M-50 ${-160 + j * 44}H50`, 1.6, '#B9DADD')).join('') + boite(8, -196, 38, 50, '#fff', 6, 2.2) + plein('M50-204L88-188V22L50 2Z', '#E3C9A6')
      : boite(-50, -204, 100, 206, '#E3C9A6', 3) + rond(36, -96, 5.5, '#F7D774', 2.4) + boite(-20, -176, 40, 34, '#fff', 4, 2.2) + place(-1, -154, .8, OBJETS.goutte())),
    toc: () => trait('M-10-12L-20-20M-14 0H-28M-10 12L-20 20', 4, '#D9705E'),
    part: () => `<ellipse cx="0" cy="0" rx="34" ry="7" fill="#fff" stroke="${T}" stroke-width="2.600"/>` + plein('M-20-3V-22L18-28 22-3Z', '#F7D9B5', 2.6) + plein('M-20-22L18-28 20-18-20-12Z', '#F3A6B8', 2.4),
    miettes: () => `<ellipse cx="0" cy="0" rx="34" ry="7" fill="#fff" stroke="${T}" stroke-width="2.600"/>` + trait('M-10-2h.1M2-1h.1M12-3h.1', 4, '#D9A94E'),
    parts: () => `<ellipse cx="0" cy="0" rx="44" ry="8" fill="#fff" stroke="${T}" stroke-width="2.600"/>` + [-26, 0, 26].map(x => place(x, 0, 1, plein('M-9-3V-20H9V-3Z', '#F7D9B5', 2.4) + plein('M-9-20H9V-13H-9Z', '#F3A6B8', 2))).join(''),
    avion: o => o.casse ? '<g transform="rotate(-14)">' + plein('M-44-4C-34-14-8-14-4-10L-8 6H-34C-42 6-46 2-44-4Z', '#D9604F', 2.8) + '</g>' + '<g transform="translate(22 10) rotate(24)">' + plein('M-14-8L18-6 30-20 28 4H-18Z', '#D9604F', 2.8) + '</g>' + plein('M-10 20L22 26 16 34-14 27Z', '#F0B44F', 2.6)
      : plein('M-44 0C-36-12-10-12 14-9L30-26H40L38 2C36 8-34 10-44 0Z', '#D9604F', 2.8) + plein('M-10-2H12L4 20H-8Z', '#F0B44F', 2.6) + boite(-26, -8, 12, 7, '#DDF0F8', 3, 2) + trait('M-46-10V10', 4),
    haut: () => boite(-60, 0, 120, 10, '#C99F7C', 3),
    nuit: () => '<rect x="-300" y="0" width="1080" height="340" fill="#1D1A3A" opacity=".62"/>',
    lit: () => boite(-150, -58, 20, 100, '#BC8B64', 5) + boite(130, -26, 16, 68, '#BC8B64', 4) + boite(-134, -14, 268, 40, '#fff', 8) + boite(-128, -34, 66, 26, '#EAF2FB', 11),
    couverture: () => plein('M-54-22C-10-34 90-34 134-14V28H-54Z', '#8FA9D6') + trait('M-54-6C-10-18 90-18 134 0', 4, '#D8E4F6'),
    pansement: () => '<g transform="rotate(-24)">' + boite(-20, -8, 40, 16, '#F3D3B8', 8, 2.4) + '<rect x="-7" y="-6" width="14" height="12" fill="#fff"/></g>',
    saigne: () => plein('M0-8C6 0 5 7 0 7S-6 0 0-8Z', '#D9434F', 2),
    casquePose: () => trait('M-24 8C-30-40 30-40 24 8', 11) + trait('M-24 8C-30-40 30-40 24 8', 5.5, '#8B6FD0') + boite(-33, 2, 17, 28, '#8B6FD0', 7, 2.8) + boite(16, 2, 17, 28, '#8B6FD0', 7, 2.8),
    casque: () => trait('M-31-186C-34-250 42-250 38-188', 11) + trait('M-31-186C-34-250 42-250 38-188', 5.5, '#8B6FD0') + boite(-41, -202, 18, 36, '#8B6FD0', 8, 2.8),
    mur: () => r(228, 0, 24, 340, '#B7A48F') + r(224, 0, 4, 340, '#8F7D69') + r(252, 0, 4, 340, '#8F7D69'),
    /* Chez la voisine, de l'autre côté du mur ; et un bout de mur seul. */
    jour: () => r(240, 0, 540, 340, '#F9E6D3') + r(240, 276, 540, 64, '#DDBFA9') + r(240, 270, 540, 7, '#FFF7F0') + r(376, 26, 76, 60, '#fff', 4) + r(383, 33, 62, 46, '#F3B65F', 2) + c(414, 56, 13, '#C86F62'),
    pan: () => r(0, 0, 60, 150, '#B7A48F') + r(0, 0, 5, 150, '#8F7D69'),
    enceinte: () => boite(-26, -84, 52, 84, '#5E5273', 5) + rond(0, -60, 10, '#B9AEC9', 2.4) + rond(0, -27, 17, '#B9AEC9', 2.4) + rond(0, -27, 6, '#5E5273', 0),
    /* ---- dehors ---- */
    panneauBus: () => boite(-92, -30, 184, 60, '#2F3350', 7) + `<text x="0" y="9" font-size="25" font-weight="700" font-family="Segoe UI,system-ui,sans-serif" fill="#F7C24B" text-anchor="middle">Pas de bus</text>`,
    question: () => `<text x="0" y="14" font-size="42" font-weight="800" font-family="Segoe UI,system-ui,sans-serif" fill="#8B6FA8" text-anchor="middle">?</text>`,
    fleche: () => trait('M-24 0H20M6-14L22 0 6 14', 11) + trait('M-24 0H20M6-14L22 0 6 14', 5.5, '#8DBFA0'),
    porteBus: o => boite(-58, -232, 116, 240, '#58B07F', 6) + (o.ouverte ? '<rect x="-46" y="-220" width="92" height="224" fill="#DDEEF8"/><path d="M-46 4V-40H46V4Z" fill="#E3DEE4"/>' : boite(-46, -220, 44, 214, '#DDF0F8', 3, 2.6) + boite(2, -220, 44, 214, '#DDF0F8', 3, 2.6)),
    boutonArret: () => boite(-18, -26, 36, 52, '#F4C24A', 7, 2.8) + rond(0, 6, 11, '#D9434F', 2.6) + `<text x="0" y="-11" font-size="12" font-weight="800" font-family="Segoe UI,system-ui,sans-serif" fill="${T}" text-anchor="middle">STOP</text>`,
    cles: () => rond(0, -12, 11, 'none', 6) + '<circle cx="0" cy="-12" r="11" fill="none" stroke="#D5DEE8" stroke-width="2.400"/>' + trait('M-3-2L-12 22M4-2L12 22', 7) + trait('M-3-2L-12 22M4-2L12 22', 3, '#F4C24A') + trait('M-10 16l-7-3M11 16l7-3', 4),
    parapluieOuvert: () => trait('M0-84V96C0 110 18 110 18 96', 7) + trait('M0-84V96C0 110 18 110 18 96', 2.8, '#C99F7C') + plein('M-118-16C-108-104 108-104 118-16 98-32 78-32 60-16 40-32 18-32 0-16-18-32-40-32-60-16-78-32-98-32-118-16Z', '#4FA39A') + trait('M0-82C-34-62-54-42-60-16M0-82C34-62 54-42 60-16M0-82V-16', 2.4, '#357B74'),
    pluie: () => '<g stroke="#7FB3D3" stroke-width="3.200" stroke-linecap="round">' + Array.from({ length: 46 }, (_, i) => { const x = -60 + i * 97 % 600, y = i * 61 % 330; return `<path d="M${x} ${y}l-6 22"/>`; }).join('') + '</g>',
    /* ---- l'atelier d'arts plastiques, les jeux ---- */
    bouteille: () => boite(-7, -76, 14, 12, '#5C9CCB', 3, 2.6) + plein('M-7-64H7V-58Q18-52 18-42V-6Q18 0 12 0H-12Q-18 0-18-6V-42Q-18-52-7-58Z', '#DDF1FA', 2.8) + '<path d="M-15-38H15V-7Q15-3 11-3H-11Q-15-3-15-7Z" fill="#A6D8EF"/>' + r(-16, -32, 32, 14, '#fff'),
    dessinDechire: () => { const m = (d, dedans, plus) => `<g transform="${plus}">` + plein(d, '#fff') + dedans + '</g>';
      return m('M-60-28H-10L-17-14-6-2-16 12-8 26H-60Z', c(-42, -13, 8, '#F7D774') + r(-57, 9, 38, 14, '#8FBF9B'), '') + m('M4-28H52V26H2L10 12-2-2 9-14Z', '<path d="M16 22V4L30-10 44 4V22Z" fill="#E98E7E"/>', 'translate(14 2) rotate(10)'); },
    zzz: () => [[0, 0, 30], [22, -26, 24], [40, -46, 18]].map(([x, y, t]) => `<text x="${x}" y="${y}" font-size="${t}" font-weight="800" font-family="Segoe UI,system-ui,sans-serif" fill="#8B6FA8">z</text>`).join(''),
    colle: o => `<g transform="rotate(${o.a || 0})">` + plein('M-5-22L-2-37H2L5-22Z', '#E98E5E', 2.6) + plein('M-15-8Q-15-21-6-23H6Q15-21 15-8V28Q15 32 11 32H-11Q-15 32-15 28Z', '#fff', 2.8) + boite(-15, -5, 30, 25, '#6FA8D6', 1, 2.4) + place(0, 8, .9, plein('M0-10C7 0 6 8 0 8S-7 0 0-10Z', '#fff', 1.8)) + '</g>',
    papier: o => { const l = o.l || 40, h = o.h || 28; return boite(-l, -h, l * 2, h * 2, o.f || '#F3A79B', 2, 2.8); },
    papierDechire: () => plein('M-62-20L-10-24-16-12-6-4-16 6-8 18-60 22Z', '#F3A79B') + '<g transform="translate(12 4) rotate(12)">' + plein('M4-22L52-20 50 20 2 20 10 8-2-2 8-10Z', '#F3A79B') + '</g>',
    /* Le grand cadre où le papier doit tenir : l'intérieur fait 132 sur 84. */
    grandCadre: () => boite(-78, -108, 156, 108, '#D3A57F', 4) + boite(-66, -96, 132, 84, '#fff', 2, 2.4),
    peinture: () => trait('M-34-6L-44 0M34-6L44 0', 5) + boite(-52, -104, 104, 98, '#fff', 3) + '<rect x="-43" y="-95" width="86" height="80" fill="#CFE7F4"/><circle cx="24" cy="-76" r="10" fill="#F7D774"/><path d="M-43-15V-44Q-20-64 4-42 24-56 43-44V-15Z" fill="#8FBF9B"/><path d="M-26-26V-46L-12-58 2-46V-26Z" fill="#E98E7E"/><path d="M-16-26V-38H-8V-26Z" fill="#fff"/>' + boite(-58, -8, 116, 9, '#D3A57F', 3, 2.6),
    collage: () => boite(-34, -58, 68, 58, '#fff', 3) + '<path d="M-26-50H-2V-30H-26Z" fill="#6FA8D6"/><circle cx="14" cy="-38" r="12" fill="#F7D774"/><path d="M-24-8L-8-26 10-8Z" fill="#E98E7E"/><path d="M12-20H28V-8H12Z" fill="#8FBF9B"/>',
    aDecouper: () => boite(-40, -30, 80, 60, '#F3A79B', 2, 2.8) + `<circle cx="0" cy="0" r="21" fill="none" stroke="${T}" stroke-width="2.600" stroke-dasharray="6 5"/>`,
    couleurs: () => ['#E98E7E', '#F7D774', '#6FA8D6'].map((f, i) => boite(-38 + i * 27, -24, 22, 24, f, 4, 2.6) + boite(-39 + i * 27, -29, 24, 8, '#fff', 3, 2.4)).join(''),
    metre: () => boite(-52, -5, 104, 11, '#F4C24A', 2, 2.4) + trait('M-40-4V2M-28-4V0M-16-4V2M-4-4V0M8-4V2M20-4V0M32-4V2M44-4V0', 2),
    cartes: () => [-24, -8, 8, 24].map((a, i) => `<g transform="rotate(${a} 0 26)">` + boite(-11, -20, 22, 34, '#fff', 3, 2.2) + `<circle cx="0" cy="-3" r="5" fill="${i % 2 ? '#2A2140' : '#D9434F'}"/></g>`).join(''),
    tas: () => boite(-20, -12, 40, 13, '#fff', 3, 2.4) + trait('M-18-8H18M-18-4H18', 1.8, '#B9AEC9') + boite(-20, -18, 40, 8, '#C86F62', 3, 2.4),
    cartesVolent: () => [[-60, -30, -30], [-18, -58, 14], [30, -36, 40], [66, -66, -12], [70, -6, 24]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})">` + boite(-11, -16, 22, 32, '#fff', 3, 2.2) + '<circle r="5" fill="#D9434F"/></g>').join(''),
    etoile: () => plein('M0-18L5-6 18-5 8 4 11 17 0 10-11 17-8 4-18-5-5-6Z', '#F9C74F', 2.4),
    boiteBiscuits: o => boite(-46, -42, 92, 44, '#E9A98F', 5) + boite(-28, -32, 56, 25, '#FFF8E8', 3, 2) + place(-10, -19, .62, OBJETS.biscuit()) + place(12, -19, .62, OBJETS.biscuit()) +
      (o.ouverte ? (o.crayons ? [[-26, '#5C9CCB'], [-8, '#F0B44F'], [10, '#8DBFA0'], [26, '#D9604F']].map(([x, f]) => boite(x - 4, -68, 8, 27, f, 1, 2.2) + plein(`M${x - 4}-68L${x}-79 ${x + 4}-68Z`, '#F6D9B8', 2)).join('') : '') : boite(-50, -52, 100, 13, '#C86F62', 4)),
    biscuit: () => rond(0, 0, 16, '#DDAE72', 2.6) + c(-6, -5, 2.6, '#6A3F2C') + c(5, -7, 2.6, '#6A3F2C') + c(7, 5, 2.6, '#6A3F2C') + c(-5, 6, 2.6, '#6A3F2C'),
    crayonsMain: () => [[-10, '#5C9CCB'], [2, '#F0B44F']].map(([x, f]) => boite(x - 4, -30, 8, 32, f, 1, 2.2) + plein(`M${x - 4}-30L${x}-41 ${x + 4}-30Z`, '#F6D9B8', 2)).join(''),
    sechoir: () => boite(-9, 0, 15, 34, '#5E5273', 5, 2.6) + plein('M-34-16H10C24-16 24 8 10 8H-20L-34 4Z', '#8B6FD0', 2.8),
    /* ---- les signes ---- */
    soleil: () => rond(0, 0, 17, '#F9C74F', 2.6) + trait('M0-24V-32M0 24V32M24 0H32M-24 0H-32M17-17L22-22M-17-17L-22-22M17 17L22 22M-17 17L-22 22', 4, '#E9A23C'),
    rouge: () => '<ellipse cx="-12" cy="-172" rx="11" ry="8" fill="#E0453F" opacity=".72"/><ellipse cx="27" cy="-172" rx="7" ry="8" fill="#E0453F" opacity=".72"/>',
    flocon: () => trait('M0-13V13M-11-6.500L11 6.500M-11 6.500L11-6.500', 7, '#fff') + trait('M0-13V13M-11-6.500L11 6.500M-11 6.500L11-6.500', 3.2, '#5C9CCB'),
    aie: () => trait('M0 0l10-12 4 12 10-12', 4, '#D9705E'),
    souffle: () => trait('M0 0H30M-2-11C8-14 20-13 26-19M-2 11C8 14 20 13 26 19', 4, '#8FA6BC')
  };

  Theatre.ajouter({
    decors: DECORS, objets: OBJETS,
    gens: {
      coiffeuse: { peau: '#F0C3A2', coupe: 'carre', teinte: '#8C3F63', tenue: 'tablier', habit: '#F3D3DE', dessous: '#5B4A78', bas: '#4B4663' },
      dentiste: { peau: '#A8714E', coupe: 'queue', teinte: '#2E2430', tenue: 'chemise', habit: '#8CC4D8', dessous: '#FFFFFF', bas: '#4F7C86' },
      serveur: { peau: '#7A4A30', coupe: 'ras', teinte: '#231B1C', tenue: 'tablier', habit: '#FFFFFF', dessous: '#7A2F45', bas: '#3B3550' },
      conducteur: { peau: '#DDA981', coupe: 'court', teinte: '#4A4550', tenue: 'chemise', habit: '#8FB3D9', dessous: '#FFFFFF', bas: '#3B4560' }
    },
    poses: {
      pres: { ventre: { m: [14, -46], coude: 1, angle: -8 } },
      loin: { ventre: { m: [16, -40], coude: -1, devant: true, angle: 190 } }
    }
  });
})();
