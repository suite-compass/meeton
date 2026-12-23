/* decors.js — les lieux et les objets ajoutés pour les histoires.

   Même règle que dans theatre.js : un décor n'a pas de contour noir, un objet
   qu'on tient ou qu'on utilise en a un. */
(function (global) {
  'use strict';

  const { T, trait, plein, r, c, fenetres, arbre, plante } = Theatre.outils;
  const L = 1080, G = -300;           /* les fonds débordent de la case */
  const fond = (y, h, f) => r(G, y, L, h, f);
  const boite = (x, y, l, h, f, rx = 4, w = 3) => `<rect x="${x}" y="${y}" width="${l}" height="${h}" rx="${rx}" fill="${f}" stroke="${T}" stroke-width="${w}"/>`;
  const BOIS = '#D3A57F', BOIS2 = '#BC8B64';

  const rayons = (x, l) => [96, 146, 196].map((y, j) => r(x, y, l, 7, '#C9B59E', 2) +
    Array.from({ length: Math.floor(l / 24) }, (_, i) => r(x + 5 + i * 24, y - 27 + (i + j) % 3 * 5, 16, 27 - (i + j) % 3 * 5, ['#EFB9A8', '#B9D8C2', '#F3D9A0', '#BBD0EA'][(i + j * 2) % 4], 3)).join('')).join('');
  const cuisine = () => fond(0, 340, '#FDF1DC') + fond(270, 70, '#DDC9B4') + fond(263, 7, '#FFFBF3') +
    r(24, 28, 170, 84, '#F0D3B0', 5) + r(30, 34, 76, 72, '#F7E2C6', 3) + r(112, 34, 76, 72, '#F7E2C6', 3) + c(98, 72, 3.500, '#BE9A74') + c(120, 72, 3.500, '#BE9A74') +
    r(232, 36, 92, 84, '#fff', 5) + r(239, 43, 78, 70, '#CFE7F4', 3) + r(275, 43, 5, 70, '#fff') +
    r(362, 60, 96, 204, '#E6EDF2', 8) + r(362, 128, 96, 4, '#C5D2DC') + r(372, 92, 5, 24, '#B2C2CE', 2) + r(372, 144, 5, 36, '#B2C2CE', 2) +
    r(20, 178, 320, 10, '#C99F7C', 3) + r(26, 188, 308, 76, '#F0D3B0', 2) + r(132, 196, 4, 60, '#DDB98F') + r(232, 196, 4, 60, '#DDB98F');
  const salon = () => fond(0, 340, '#E8F0E4') + fond(276, 64, '#D9C7B2') + fond(270, 7, '#FFFFFF') +
    r(38, 38, 92, 66, '#fff', 4) + r(45, 45, 78, 52, '#F6D9B8', 2) + '<path d="M45 97L72 66 92 86 104 74 123 97Z" fill="#A9CDAE"/>' + c(106, 60, 7, '#FBEFC9') +
    r(364, 34, 84, 104, '#fff', 5) + r(371, 41, 70, 90, '#CFE7F4', 3) + r(403, 41, 5, 90, '#fff') + plante(456, 274, .85) + r(150, 292, 190, 10, '#C9B29A', 5);
  const magasin = () => fond(0, 340, '#EDF1F8') + fond(276, 64, '#D3D3DE') + fond(270, 7, '#fff') + rayons(-280, 260) + rayons(10, 250) + rayons(286, 480);

  const fenetre = (ciel, pre) => fond(0, 340, '#F1EBE2') + fond(276, 64, '#D3C0AC') + fond(270, 7, '#fff') + r(102, 20, 276, 162, '#fff', 6) + r(112, 30, 256, 142, ciel, 3) + `<path d="M112 172V142C160 122 200 138 240 130S330 118 368 136V172Z" fill="${pre}"/>` + r(94, 180, 292, 9, '#fff', 3) + r(60, 14, 34, 200, '#D9C6E2', 6) + r(386, 14, 34, 200, '#D9C6E2', 6) + plante(456, 274, .85);

  const DECORS = {
    hall: () => fond(0, 340, '#EDE7F2') + fond(276, 64, '#CFC6D6') + fond(270, 7, '#fff') +
      [0, 1, 2, 3, 4, 5].map(i => r(40 + i % 3 * 40, 88 + Math.floor(i / 3) * 34, 35, 28, '#C5BAD3', 3) + r(48 + i % 3 * 40, 96 + Math.floor(i / 3) * 34, 19, 4, '#EDE7F2', 2)).join('') + plante(24, 274, .8),
    cuisine, salon, magasin,
    boulangerie: () => fond(0, 340, '#FBF0E0') + fond(276, 64, '#DDC9B4') + fond(270, 7, '#fff') + r(150, 26, 300, 10, '#C99F7C', 3) + r(150, 100, 300, 9, '#C99F7C', 3) + [0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="${182 + i * 47}" cy="${88}" rx="20" ry="12" fill="${i % 2 ? '#E8C08A' : '#DFAE72'}"/>`).join('') + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => r(168 + i * 31, 112, 10, 44 - i % 2 * 5, '#E8C08A', 5)).join('') + r(156, 146, 288, 22, '#D9B894', 4) +
      r(20, 40, 90, 120, '#fff', 5) + r(27, 47, 76, 106, '#CFE7F4', 3) + plante(24, 274, .75),
    atelier: () => fond(0, 340, '#EEF0E6') + fond(276, 64, '#CDBFAE') + fond(270, 7, '#fff') + r(24, 60, 78, 62, '#fff', 4) + r(31, 67, 64, 48, '#CFE7F4', 3) +
      /* Un atelier d'arts plastiques : des peintures qui sèchent sur un fil,
         et des pots de couleur sur une planche. */
      '<path d="M136 24Q230 38 324 24" fill="none" stroke="#B9A48E" stroke-width="3"/>' + r(152, 30, 46, 56, '#fff', 2) + r(157, 35, 36, 46, '#CFE7F4') + c(183, 45, 6, '#F7D774') + r(157, 65, 36, 16, '#A9CDAE') +
      r(208, 33, 46, 56, '#fff', 2) + r(213, 38, 36, 46, '#FBE9DA') + c(231, 54, 9, '#E98E9B') + c(231, 54, 3.5, '#F7D774') + r(229, 64, 4, 18, '#8DBB97') +
      r(264, 30, 46, 56, '#fff', 2) + r(269, 35, 36, 46, '#E3DDF2') + '<path d="M270 78L282 52 292 66 298 58 305 78Z" fill="#9C86C4"/>' +
      [166, 180, 222, 236, 278, 292].map(x => r(x, 24, 5, 11, '#D9A05E', 1)).join('') +
      r(156, 146, 150, 8, '#C99F7C', 3) + ['#E0A08A', '#F0CB72', '#8FBF9B', '#8DB4D6'].map((f, i) => r(166 + i * 26, 126, 18, 20, '#fff', 3) + r(166 + i * 26, 132, 18, 14, f, 3)).join('') +
      '<path d="M282 128L276 106M288 128L289 102M293 128L300 108" stroke="#A98C6E" stroke-width="3" stroke-linecap="round"/>' + r(278, 124, 20, 22, '#93A0B4', 3),
    fenetrePluie: () => fenetre('#A9BCCB', '#8FB79A') + '<g stroke="#EAF4FA" stroke-width="2.6" stroke-linecap="round" opacity=".9">' + Array.from({ length: 34 }, (_, i) => { const x = 122 + i * 43 % 238, y = 36 + i * 29 % 108; return `<path d="M${x} ${y}l-5 22"/>`; }).join('') + '</g>' + r(237, 30, 6, 142, '#fff'),
    fenetreSoleil: () => fenetre('#CFE7F4', '#B5D8B8') + c(318, 62, 16, '#FBE7A8') + r(237, 30, 6, 142, '#fff'),
    attente: () => fond(0, 340, '#EAF2F0') + fond(276, 64, '#CFCAD6') + fond(270, 7, '#fff') + r(28, 24, 88, 66, '#fff', 4) + r(35, 31, 74, 52, '#F6D9B8', 2) + c(72, 57, 15, '#E9A98F') + r(214, 28, 80, 58, '#fff', 4) + r(221, 35, 66, 44, '#CFE4EE', 2) + trait('M231 64q12-22 23-6t24-10', 4, '#8DBFA0') + `<circle cx="162" cy="42" r="24" fill="#fff" stroke="#B9AEC9" stroke-width="5"/>` + trait('M162 28V42L172 48', 4, '#8A7F9C') + plante(30, 274, .85),
    hopital: () => fond(0, 340, '#EDF5F6') + fond(276, 64, '#C9D5DA') + fond(270, 7, '#fff') + fond(196, 12, '#B7DAD8') + r(196, 82, 92, 192, '#fff', 4) + r(204, 90, 76, 184, '#9FC9CC', 2) + r(218, 104, 48, 50, '#DDF0F2', 3) + r(188, 34, 108, 34, '#5FA6A8', 5) + '<text x="242" y="57" font-size="17" font-weight="700" font-family="Segoe UI,system-ui,sans-serif" fill="#fff" text-anchor="middle">HÔPITAL</text>' + r(26, 60, 56, 76, '#fff', 4) + r(33, 67, 42, 62, '#D7EBDD', 2) + plante(456, 274, .85),
    dansLeBus: () => fond(0, 340, '#E9EEF2') + fond(20, 128, '#C9DFEB') + '<path d="M-300 148V112C-200 96-120 118-20 104S160 118 260 100 460 116 780 98V148Z" fill="#B5D8B8"/>' + [-250, -130, -10, 110, 230, 350, 470, 590, 710].map(x => r(x, 14, 12, 140, '#F7FAFC')).join('') + fond(14, 8, '#F7FAFC') + fond(146, 10, '#F7FAFC') + fond(290, 50, '#B9BFCC') + fond(286, 5, '#A3ABBB') +
      r(78, 0, 8, 292, '#F4C24A', 3) + r(-300, 26, 1080, 6, '#F4C24A'),
    palier: () => fond(0, 340, '#F2E6D8') + fond(276, 64, '#C8B8A8') + fond(270, 7, '#fff') + r(28, 60, 76, 58, '#fff', 4) + r(35, 67, 62, 44, '#C6DDE9', 2) + '<path d="M35 111L58 84 76 100 84 92 97 111Z" fill="#A9CDAE"/>' + plante(28, 274, .9),
    parc: () => fond(0, 340, '#DCEFF7') + c(404, 54, 24, '#FBEFC9') + '<path d="M-300 226C-160 176-60 176 60 214S300 166 420 206 640 190 780 220V340H-300Z" fill="#C4E1C2"/><path d="M-300 262C-100 238 120 250 260 244S600 240 780 258V340H-300Z" fill="#AED3AC"/>' + arbre(44, 254, 1.25) + arbre(452, 246, 1),
    piece: () => fond(0, 340, '#E9EAF6') + fond(276, 64, '#CFC3BA') + fond(270, 7, '#fff') + r(118, 84, 92, 190, '#fff', 4) + r(126, 92, 76, 182, '#A9B7D6', 2) + '<path d="M126 274L150 236H202V274Z" fill="#BFC9E2"/>' + r(238, 48, 74, 58, '#fff', 4) + r(245, 55, 60, 44, '#F3D9B4', 2) + c(275, 77, 13, '#E9A98F'),
    trottoir: () => fond(0, 340, '#DDEEF8') + r(G, 20, 420, 250, '#F3DCCB') + r(120, 44, 150, 226, '#DDE3F2') + r(270, 8, 510, 262, '#F7E8CE') +
      fenetres(16, 40, 3, 3, '#fff', 34, 58, 20, 34) + fenetres(138, 66, 4, 2, '#fff', 33, 58, 19, 32) + fenetres(292, 30, 6, 1, '#fff', 34, 50, 20, 34) + fond(236, 40, '#B4B0C0') + fond(272, 68, '#E6E1E8') + fond(272, 5, '#CFC8D3'),
    devanture: () => fond(0, 340, '#DDEEF8') + fond(276, 64, '#E6E1E8') + fond(270, 7, '#CFC8D3') + r(90, 0, 690, 270, '#F7E8CE') + r(110, 118, 128, 128, '#fff', 4) + r(118, 126, 112, 112, '#D8EEF4', 3) + [0, 1, 2, 3].map(i => r(124 + i * 26, 208 - i % 2 * 12, 18, 30 + i % 2 * 12, ['#EFB9A8', '#B9D8C2', '#F3D9A0', '#BBD0EA'][i], 3)).join('') +
      r(268, 104, 118, 168, '#fff', 4) + r(278, 114, 98, 156, '#BFDDE8', 2) + '<path d="M278 114L316 128V282L278 270Z" fill="#8DBFA0"/><path d="M284 128L310 138V230L284 224Z" fill="#CBE5D3"/>' +
      '<path d="M96 62H470V92H96Z" fill="#8DBFA0"/>' + Array.from({ length: 9 }, (_, i) => `<path d="M${96 + i * 41.6} 92h41.600a20.800 16 0 0 1-41.600 0Z" fill="${i % 2 ? '#fff' : '#8DBFA0'}"/>`).join('') +
      '<text x="283" y="84" font-size="21" font-weight="700" font-family="Segoe UI,system-ui,sans-serif" fill="#fff" text-anchor="middle">MAGASIN</text>'
  };

  const OBJETS = {
    /* ---- meubles ---- */
    table: o => { const l = o.l || 320; return boite(-l / 2 + 16, 12, 16, 120, BOIS2) + boite(l / 2 - 32, 12, 16, 120, BOIS2) + boite(-l / 2, 0, l, 17, BOIS, 6); },
    chaise: () => boite(-34, 0, 9, 74, BOIS2, 3) + boite(26, 0, 9, 74, BOIS2, 3) + boite(-37, -84, 11, 86, BOIS2, 4) + boite(-37, -6, 76, 13, BOIS, 5) + trait('M-26-66H-14M-26-44H-14', 3, BOIS2),
    armoire: o => boite(-58, -196, 116, 196, BOIS, 5) + (o.ouverte
      ? `<rect x="-50" y="-188" width="100" height="180" fill="#8C6A50"/>` + trait('M-50-92H50', 4) + '<g transform="translate(0 -96)">' + (o.sac ? sacADos : '') + '</g>' + plein('M-58-196L-92-182V14L-58 0Z', BOIS2) + plein('M58-196L92-182V14L58 0Z', BOIS2)
      : trait('M0-190V-6', 3) + boite(-50, -186, 42, 176, '#DDB593', 3, 2) + boite(8, -186, 42, 176, '#DDB593', 3, 2) + `<circle cx="-13" cy="-96" r="4" fill="${T}"/><circle cx="13" cy="-96" r="4" fill="${T}"/>`),
    banc: () => boite(-104, 0, 12, 84, '#8A6A54') + boite(92, 0, 12, 84, '#8A6A54') + boite(-120, -76, 240, 20, BOIS, 5) + boite(-120, -46, 240, 20, BOIS, 5) + boite(-124, -8, 248, 18, BOIS, 5),
    canape: () => plein('M-168 86V-52C-168-84-156-94-126-94H126C156-94 168-84 168-52V86Z', '#7FA9A3') + trait('M0-92V26', 2.600) + plein('M-150 30H150V88H-150Z', '#97BFB8'),
    bras: () => plein('M-24 90V-8C-24-28 24-28 24-8V90Z', '#97BFB8'),
    comptoir: () => boite(-90, 0, 240, 110, '#C7D3E6', 4) + boite(-100, -12, 260, 18, '#EEF2F8', 5),
    caisse: () => boite(-26, -38, 52, 38, '#5E6B86', 5) + `<rect x="-19" y="-31" width="38" height="18" rx="2" fill="#BFE0EE"/>`,
    /* ---- la porte de l'immeuble ---- */
    porteHall: o => r(-62, -212, 124, 216, '#fff', 4) + (o.ouverte
      ? r(-52, -202, 104, 204, '#CDE4F0', 2) + `<path d="M-52 2V-60C-20-80 20-50 52-70V2Z" fill="#C4E1C2"/>` + plein('M52-202L96-184V26L52 2Z', '#8FA9C9') + plein('M60-180L88-168V-64L60-72Z', '#D8EAF5', 2.4)
      : boite(-52, -202, 104, 204, '#8FA9C9', 3) + boite(-36, -184, 72, 104, '#D8EAF5', 3, 2.4) + `<circle cx="-38" cy="-58" r="5.500" fill="#F7D774" stroke="${T}" stroke-width="2.400"/>`),
    /* ---- la porte de Léa ---- */
    porteLea: o => r(-60, -214, 120, 218, '#fff', 4) + (o.ouverte
      ? r(-50, -204, 100, 206, '#FCE8DA', 2) + r(18, -170, 24, 34, '#F3B65F', 3) + r(-50, -30, 100, 32, '#DDBFA9') : boite(-50, -204, 100, 206, '#C86F62', 3) + boite(-36, -186, 72, 74, '#D98A7E', 3, 2.2) + `<circle cx="-36" cy="-88" r="5.500" fill="#F7D774" stroke="${T}" stroke-width="2.400"/>`) +
      boite(-88, -122, 16, 26, '#F4F1F8', 4, 2.4) + `<circle cx="-80" cy="-109" r="4" fill="#C86F62"/>`,
    battant: () => plein('M0-204L44-186V26L0 2Z', '#C86F62') + plein('M8-182L36-170V-100L8-108Z', '#D98A7E', 2.4),
    /* ---- ce qu'on tient, ce qu'on pose ---- */
    cartons: () => boite(-44, -52, 88, 52, '#D9B38C', 3) + trait('M0-52V-32', 6, '#F1DDBF') + boite(-34, -88, 68, 36, '#E3C29E', 3) + trait('M0-88V-74', 6, '#F1DDBF'),
    pot: o => boite(-21, -46, 42, 46, '#F2B8B0', 8) + boite(-14, -34, 28, 20, '#fff', 3, 2) + `<circle cx="0" cy="-24" r="5" fill="#D9606A"/>` + (o.ouvert ? boite(-18, -52, 36, 8, '#F9D6D0', 3) : boite(-23, -58, 46, 14, '#F0B44F', 4)),
    couvercle: () => boite(-23, -7, 46, 13, '#F0B44F', 4),
    verre: o => `<g transform="rotate(${o.a || 0})">` + plein('M-13-40H13L10 0H-10Z', '#F4FBFE', 2.8) + (o.vide ? '' : `<path d="M-10.500-27H10.500L8.500-3H-8.500Z" fill="#8CCBEA"/>`) + '</g>',
    flaque: () => plein('M-62-3C-70-14-30-16-8-13 20-20 66-14 60-3 54 4-50 6-62-3Z', '#8CCBEA', 2.6),
    gouttes: () => plein('M0-14C8-2 7 7 0 7S-8-2 0-14Z', '#8CCBEA', 2.4) + plein('M14 12C20 22 19 29 14 29S8 22 14 12Z', '#8CCBEA', 2.4),
    chiffon: o => plein('M-22-8C-14-16 14-15 22-8 28 0 18 6 0 5-18 7-28 0-22-8Z', o.f || '#F7D774', 2.8),
    sac: () => sacADos,
    course: () => plein('M-24-44H24L29 14H-29Z', '#F3E3C8') + trait('M-11-44C-11-66 11-66 11-44', 3.2) + `<circle cx="0" cy="-14" r="9" fill="#8DBFA0"/>`,
    carteBancaire: () => boite(-13, -9, 26, 17, '#F0A93C', 3, 2.4) + trait('M-10-3H10', 3),
    gateau: o => { const f = [-22, 0, 22]; return `<ellipse cx="0" cy="0" rx="52" ry="8" fill="#fff" stroke="${T}" stroke-width="2.800"/>` + boite(-40, -36, 80, 35, '#F7D9B5', 6) + plein('M-41-34C-41-46 41-46 41-34V-24C34-14 28-26 20-22S6-12-2-22-18-14-26-22-40-16-41-24Z', '#F3A6B8', 2.8) +
      (o.nu ? '' : f.map(x => boite(x - 3, -62, 6, 21, '#8FC3E8', 2, 2)).join('') + (o.eteint ? f.map(x => trait(`M${x}-68q6-7 0-13t0-12`, 2.6, '#A9A3BC')).join('') : f.map(x => plein(`M${x}-82C${x + 9}-72 ${x + 6}-64 ${x}-64S${x - 9}-72 ${x}-82Z`, '#F9C74F', 2)).join(''))); },
    boiteGateau: () => boite(-46, -44, 92, 46, '#FBE7EE', 4) + trait('M0-44V2M-46-22H46', 5, '#E98E9B') + plein('M0-46C-16-62-26-48 0-46 26-48 16-62 0-46Z', '#E98E9B', 2.4),
    placard: o => boite(-70, -92, 140, 92, '#F0D3B0', 4) + `<rect x="-62" y="-84" width="124" height="76" fill="#B98F68"/>` + (o.plein ? '<g transform="translate(0 -9) scale(.9)">' + OBJETS.boiteGateau() + '</g>' : '') + plein('M-70-92L-98-80V12L-70 0Z', '#F7E2C6') + plein('M70-92L98-80V12L70 0Z', '#F7E2C6'),
    manette: () => plein('M-26-10C-20-18 20-18 26-10 34 4 34 18 25 17 18 16 16 7 9 7H-9C-16 7-18 16-25 17-34 18-34 4-26-10Z', '#4C4668') + trait('M-19-3h10M-14-8v10', 3, '#D9D3E8') + '<circle cx="13" cy="-6" r="2.800" fill="#F3B65F"/><circle cx="19" cy="0" r="2.800" fill="#8FC3E8"/>',
    feuille: () => plein('M-46 6L-34-20H46L40 6Z', '#fff', 2.8) + trait('M-18-4L-10-13 0-6 8-14M18-12a4 4 0 1 0 .1 0', 3, '#E98E9B'),
    crayon: () => '<g transform="rotate(-58)">' + boite(0, -4, 34, 8, '#F0B44F', 2, 2.4) + plein('M0-4L-10 0L0 4Z', '#F6D9B8', 2.2) + '</g>',
    telephone: o => boite(-13, -24, 26, 46, '#3A3552', 5, 2.6) + `<rect x="-9" y="-18" width="18" height="33" rx="2" fill="${o.allume ? '#FDF0B8' : '#7C86A8'}"/>`,
    sonne: () => trait('M-26-30C-32-22-32-10-26-2M-36-38C-46-24-46-8-36 6M26-30C32-22 32-10 26-2M36-38C46-24 46-8 36 6', 3.6, '#8B6FA8'),
    ding: () => trait('M-16-8L-26-14M-18 4H-30M-16 16L-26 22', 3.6, '#D9705E'),
    voiture: () => plein('M-104 0V-32C-104-42-96-46-84-48L-58-78C-54-83-50-85-42-85H26C34-85 40-82 46-76L70-49 98-42C106-40 110-34 110-26V0Z', '#9DB8D6') + plein('M-68-50L-49-73C-47-76-44-77-40-77H-10V-50ZM0-77H25C30-77 34-75 37-72L56-50H0Z', '#DDF0F8', 2.6) +
      [-62, 66].map(x => `<circle cx="${x}" cy="2" r="20" fill="#4A4263" stroke="${T}" stroke-width="3"/><circle cx="${x}" cy="2" r="8" fill="#D9D3E8"/>`).join('') + trait('M-4-36H8', 3),
    autobus: () => plein('M-130 0V-128C-130-142-122-150-108-150H112C124-150 130-144 130-132V0Z', '#58B07F') + [-114, -66, -18].map(x => boite(x, -132, 42, 50, '#DDF0F8', 4, 2.6)).join('') + boite(40, -134, 44, 128, '#DDF0F8', 4, 2.6) + trait('M62-134V-6', 2.6) + boite(94, -132, 30, 56, '#DDF0F8', 4, 2.6) +
      [-84, 104].map(x => `<circle cx="${x}" cy="2" r="19" fill="#4A4263" stroke="${T}" stroke-width="3"/><circle cx="${x}" cy="2" r="8" fill="#D9D3E8"/>`).join('') + trait('M-122-62H30', 5, '#fff')
  };
  Object.assign(OBJETS, {
    /* ---- thème 2 ---- */
    siege: () => boite(-22, 8, 44, 34, '#6B7A94', 3) + boite(-33, -96, 66, 98, '#6FA0B8', 14) + boite(-24, -86, 48, 52, '#8DB9CD', 9, 2) + boite(-36, -8, 72, 22, '#5C8CA5', 9),
    barre: o => boite(-4, 0, 8, o.h || 290, '#F4C24A', 3, 2.4),
    /* Quelqu'un, sans dire qui : dans une vignette, seul mon geste compte. */
    silhouette: o => { const f = '#CFC3DB'; return `<circle cx="4" cy="-190" r="36" fill="${f}"/><path d="M-36 12C-40-60-44-134 2-138 46-134 38-60 36 12Z" fill="${f}"/>` + (o.marche ? trait('M-8 6L-26 58-50 106M14 6L30 54 32 112', 24, f) : o.droit ? trait('M-14 0V108M16 0V108', 25, f) : trait('M8 4L36 8 40 80', 24, f)); },
    larme: () => plein('M0-9C7 1 6 8 0 8S-7 1 0-9Z', '#8CCBEA', 2.2),
    stop: () => plein('M-28-68H28L68-28V28L28 68H-28L-68 28V-28Z', '#7D2590', 4) + trait('M-24-59H24L59-24V24L24 59H-24L-59 24V-24Z', 3, '#fff') + '<text x="0" y="12" font-size="36" font-weight="800" font-family="Segoe UI,system-ui,sans-serif" fill="#fff" text-anchor="middle">STOP</text>',
    /* ---- thème 3 ---- */
    baguette: o => `<g transform="rotate(${o.a || 0})">` + plein('M-34-7C-30-10 30-10 34-7 39-2 39 3 34 7 30 9-30 9-34 7-39 3-39-2-34-7Z', '#E3AE6A', 2.6) + trait('M-20-4l7 7M-6-4l7 7M8-4l7 7M22-4l5 6', 2.2, '#B97F3E') + '</g>',
    baguettes: () => [-14, 2, 18].map((x, i) => `<g transform="translate(${x} ${i % 2 * -3}) rotate(${-78 + i * 8})">` + plein('M0-6C4-9 42-9 46-6 50-2 50 2 46 6 42 8 4 8 0 6Z', '#E3AE6A', 2.4) + trait('M12-3l6 6M26-3l6 6', 2, '#B97F3E') + '</g>').join('') + plein('M-26-2H34L28 14H-20Z', '#C99F7C', 2.6),
    paquet: () => boite(-20, -34, 40, 50, '#F3D9A0', 4) + boite(-13, -22, 26, 18, '#fff', 3, 2),
    lait: () => plein('M-9-44H9V-34L15-22V18C15 23-15 23-15 18V-22L-9-34Z', '#fff', 2.8) + boite(-10, -52, 20, 9, '#6FA8DC', 3, 2.4) + '<path d="M-13.500-8H13.500V9H-13.500Z" fill="#BFDDF3"/>',
    laits: () => [-26, 6, 38].map(x => `<g transform="translate(${x} 0)">${OBJETS.lait()}</g>`).join('') + boite(-52, 22, 110, 9, BOIS2, 3, 2.4),
    panneauLait: o => trait('M-46-60V-34M46-60V-34', 3) + boite(-70, -34, 140, 72, '#FFF8E8', 8) + (o.vide ? trait('M-44-10H20M-44 10H4', 5, '#C9B59E') : '<g transform="translate(-32 8) scale(.9)">' + OBJETS.lait() + '</g>') + trait('M24 2H50M40-9L51 2 40 13', 4.5, '#7D2590'),
    casserole: () => boite(-30, -30, 60, 31, '#7F8AA3', 5) + trait('M30-20H54', 8) + trait('M31-20H53', 4, '#4A4263') + boite(-34, -34, 68, 7, '#A7B0C4', 3, 2.4),
    fumee: () => '<g fill="#8F93A6" opacity=".78"><circle cx="0" cy="-10" r="15"/><circle cx="-14" cy="-32" r="18"/><circle cx="12" cy="-44" r="20"/><circle cx="-8" cy="-68" r="22"/><circle cx="18" cy="-82" r="17"/></g>',
    /* ---- thème 4 ---- */
    train: () => plein('M-36 9V-15H-6V-25H20C28-25 31-18 34-9L38 9Z', '#8B6FD0', 2.8) + boite(-30, -9, 9, 9, '#DDF0F8', 2, 2) + boite(-16, -9, 9, 9, '#DDF0F8', 2, 2) + boite(2, -18, 17, 14, '#DDF0F8', 2, 2) + [-24, 0, 24].map(x => `<circle cx="${x}" cy="12" r="6" fill="#D9D3E8" stroke="${T}" stroke-width="2.6"/>`).join(''),
    bulleTrain: () => BULLE + '<g transform="translate(0 -2)">' + OBJETS.train() + '</g>',
    corde: () => [0, -9, -18].map(y => `<ellipse cx="0" cy="${y}" rx="34" ry="10" fill="none" stroke="${T}" stroke-width="10.500"/><ellipse cx="0" cy="${y}" rx="34" ry="10" fill="none" stroke="#DDB074" stroke-width="5.500"/>`).join('') + trait('M31-6C46 0 40 12 54 10', 10.5) + trait('M31-6C46 0 40 12 54 10', 5.5, '#DDB074'),
    parapluie: () => trait('M0-74V46C0 58 16 58 16 46', 7) + trait('M0-74V46C0 58 16 58 16 46', 2.6, '#C99F7C') + plein('M0-66C-8-40-14-14-13 6L-4 1 0 8 4 1 13 6C14-14 8-40 0-66Z', '#4FA39A', 2.8) + trait('M0-60V6', 2, '#357B74'),
    carton: () => plein('M-42-34H42L36 14H-36Z', '#D9B38C') + plein('M-42-34H42L34-20H-34Z', '#A97F5B', 2.6) + plein('M-42-34L-62-22-52-14-36-22Z', '#E3C29E', 2.6) + plein('M42-34L62-22 52-14 36-22Z', '#E3C29E', 2.6),
    pull: () => plein('M-15-34C-8-27 8-27 15-34L36-26 47 20 32 25 26 4V38H-26V4L-32 25-47 20-36-26Z', '#C9A23C') + trait('M-23-6l7 8 8-8 8 8 8-8 8 8 7-8', 4, '#7A4E8C') + trait('M-23 12l7 8 8-8 8 8 8-8 8 8 7-8', 4, '#D9743F') + trait('M-24 31H24', 4, '#7A4E8C') + trait('M-15-34C-8-25 8-25 15-34', 5, '#D9743F'),
    /* ---- thème 5 ---- */
    telecommande: () => '<g transform="rotate(18)">' + boite(-7, -22, 14, 42, '#4A4568', 4, 2.6) + '<circle cx="0" cy="-14" r="2.600" fill="#F3B65F"/><path d="M-3-5H-2M2-5H3M-3 2H-2M2 2H3M-3 9H-2M2 9H3" stroke="#D9D3E8" stroke-width="2.600" stroke-linecap="round"/></g>',
    bulleJeu: () => BULLE + OBJETS.manette(),
    bulleFilm: () => `<g transform="scale(-1 1)">${BULLE}</g>` + boite(-24, -12, 48, 30, '#4A4568', 3, 2.4) + plein('M-25-13L20-27 23-19-23-6Z', '#fff', 2.4) + trait('M-14-15l5 6M-2-19l5 6M10-23l5 6', 3.4) + '<path d="M-5-3L9 4-5 11Z" fill="#F3B65F"/>',
    bulleAdresse: () => BULLE + '<g transform="translate(-1 -3) scale(1.05)">' + plein('M-24 2L-8-14 8 2V18H-24Z', '#F0B44F', 2.4) + boite(-12, 6, 8, 12, '#fff', 1, 2) + `<text x="26" y="13" font-size="28" font-weight="700" font-family="Segoe UI,system-ui,sans-serif" fill="${T}" text-anchor="middle">?</text></g>`,
    bulleNumero: () => BULLE + '<g transform="translate(-28 0)">' + OBJETS.telephone({ allume: true }) + `</g><text x="19" y="10" font-size="23" font-weight="700" font-family="Segoe UI,system-ui,sans-serif" fill="${T}" text-anchor="middle">N° ?</text>`,
    /* ---- thème 6 ---- */
    ecran: o => {
      const L2 = 198, H = 284, txt = (x, y, t, taille, f, a, g, place) => `<text x="${x}" y="${y}" font-size="${taille}" font-weight="${g || 600}" font-family="Segoe UI,system-ui,sans-serif" fill="${f}" text-anchor="${a}" data-place="${place || 160}">${t}</text>`;
      /* Seule la longueur du vrai prénom sert ici : il est écrit plus tard, par
         theatre.js, comme du texte. */
      const long = t => global.Scenes ? Scenes.nommer(t).length : t.length;
      const ranger = l => l.flatMap(t => long(t) > t.length && long(t) > 14 ? t.split(/ (?=\p{Lu})/u) : [t]);
      let y = -H / 2 + 44, s = boite(-L2 / 2, -H / 2, L2, H, '#3A3552', 20, 3.4) + `<rect x="${-L2 / 2 + 8}" y="${-H / 2 + 12}" width="${L2 - 16}" height="${H - 24}" rx="10" fill="#F6F3FA"/><path d="M${-L2 / 2 + 8} ${-H / 2 + 22}a10 10 0 0 1 10-10h${L2 - 36}a10 10 0 0 1 10 10v18H${-L2 / 2 + 8}Z" fill="#E3D9F0"/>` + txt(0, -H / 2 + 31, o.nom, 16, T, 'middle', 700);
      if (o.heure) { s += txt(0, y + 14, o.heure, 14.5, '#5D5675', 'middle'); y += 24; } else y += 6;
      if (o.photo) return s + '<g transform="translate(0 16) scale(1.6)">' + OBJETS.photoLea() + '</g>';
      if (o.bloque) return s + '<g transform="translate(0 2) scale(1.5)">' + OBJETS.bloque() + '</g>' + txt(0, 74, 'Bloqué', 22, T, 'middle', 700);
      for (const [qui, ...voulues] of o.messages) {
        const lignes = ranger(voulues);
        const mien = qui === 'moi', photo = lignes[0] === '@inconnu';
        const l = photo ? 84 : Math.min(160, 26 + Math.max(...lignes.map(long)) * 9.4), h = photo ? 84 : 14 + lignes.length * 21, x = mien ? L2 / 2 - 14 - l : -L2 / 2 + 14;
        s += boite(x, y, l, h, mien ? '#D8E8FB' : '#fff', 11, 2.2);
        s += photo ? `<rect x="${x + 9}" y="${y + 9}" width="66" height="66" rx="5" fill="#E6E1EE"/><circle cx="${x + 42}" cy="${y + 34}" r="13" fill="#B7ACC8"/><path d="M${x + 19} ${y + 75}c0-30 46-30 46 0Z" fill="#B7ACC8"/>` + txt(x + 42, y + 42, '?', 24, T, 'middle', 700)
          : lignes.map((t, i) => txt(x + l / 2, y + 23 + i * 21, t, 17.5, T, 'middle', 600, l - 14)).join('');
        y += h + 9;
      }
      return s;
    },
    sms: o => { const l = Math.min(118, 24 + Math.max(...o.lignes.map(t => t.length)) * 8), h = 14 + o.lignes.length * 19; return boite(-l / 2, -h / 2, l, h, '#D8E8FB', 11, 2.8) + o.lignes.map((t, i) => `<text x="0" y="${-h / 2 + 21 + i * 19}" font-size="15" font-weight="700" font-family="Segoe UI,system-ui,sans-serif" fill="${T}" text-anchor="middle">${t}</text>`).join(''); },
    bloque: () => trait('M-13-8V-20C-13-38 13-38 13-20V-8', 6.5) + boite(-22, -10, 44, 36, '#F0B44F', 7) + `<circle cx="0" cy="4" r="4.500" fill="${T}"/>` + trait('M0 6V14', 3.6),
    maPhoto: () => boite(-24, -28, 48, 56, '#fff', 4, 2.6) + '<rect x="-18" y="-22" width="36" height="36" fill="#CFE7F4"/><circle cx="0" cy="-8" r="8" fill="#F0C3A2"/><path d="M-14 14C-14-2 14-2 14 14Z" fill="#3D8FE0"/>',
    photoLea: () => boite(-34, -40, 68, 78, '#fff', 4, 2.8) + '<rect x="-27" y="-33" width="54" height="54" fill="#D5EBDD"/>' + plein('M-19 21C-24-6-18-29 0-29S24-6 19 21Z', '#D0632F', 2.2) + plein('M-12-8C-12-20 12-20 12-8 12 8 6 14 0 14S-12 8-12-8Z', '#F6D2B8', 2.2) + trait('M-3 6C-2 8 4 8 6 5', 2.2) + plein('M0 7C0 15 6 15 6 6Z', '#E98E9B', 1.8) + `<circle cx="-5" cy="-6" r="4.500" fill="#fff" stroke="${T}" stroke-width="1.8"/><circle cx="6" cy="-6" r="4.500" fill="#fff" stroke="${T}" stroke-width="1.8"/><circle cx="-3.500" cy="-6" r="1.6" fill="${T}"/><circle cx="4.500" cy="-6" r="1.6" fill="${T}"/>`,
    envoi: () => plein('M-20-13L20 0-20 13-13 0Z', '#8B6FD0', 2.8),
    muet: () => plein('M-24-8H-14L0-20V20L-14 8H-24Z', '#fff', 3) + trait('M8-9q7 9 0 18M16-15q12 15 0 30', 3.4, '#B7ACC8') + trait('M-26 24L26-24', 5, '#7D2590'),
    video: () => boite(-13, -23, 27, 44, '#3A3552', 5, 2.6) + '<rect x="-9" y="-18" width="19" height="33" rx="2" fill="#BFE6F5"/><path d="M-3-8L7-1.500-3 5Z" fill="#7D2590"/>',
    ecouteurs: () => trait('M-27-178C-34-140-10-120 8-92 22-74 30-68 38-64', 5) + trait('M-27-178C-34-140-10-120 8-92 22-74 30-68 38-64', 2.4, '#fff') + `<circle cx="-26" cy="-183" r="7.500" fill="#fff" stroke="${T}" stroke-width="2.8"/>`,
    journal: () => plein('M-34-20L0-14 34-20V20L0 26-34 20Z', '#fff', 2.8) + trait('M0-14V26', 2.4) + trait('M-26-9L-8-6M-26 0L-8 3M-26 9L-8 12M8-6L26-9M8 3L26 0M8 12L26 9', 2.4, '#A79FB8'),
    fauteuilAttente: () => boite(-40, 4, 8, 44, '#8A7F9C', 2) + boite(32, 4, 8, 44, '#8A7F9C', 2) + boite(-42, -92, 84, 92, '#C9B6DF', 12) + boite(-46, -12, 92, 22, '#B39BCF', 8),
    adresse: () => boite(-26, -20, 52, 38, '#fff', 4, 2.6) + plein('M-19 1L-9-9 1 1V11H-19Z', '#F0B44F', 2) + trait('M8-8H19M8 1H19M8 10H15', 2.6, '#8FA6BC')
  });
  const BULLE = plein('M-34-38H36C48-38 54-32 54-20V12C54 24 48 30 36 30H-12L-46 46-34 30C-46 30-52 24-52 12V-20C-52-32-46-38-34-38Z', '#fff', 3);
  const sacADos = plein('M-26 0V-36C-26-58 26-58 26-36V0C26 6-26 6-26 0Z', '#4C78BE') + trait('M-10-52C-10-66 10-66 10-52', 3.4) + boite(-17, -26, 34, 20, '#7FA3DA', 5, 2.4) + trait('M-26-36C-6-30 6-30 26-36', 2.4);

  Theatre.ajouter({
    decors: DECORS, objets: OBJETS,
    /* Une personne ordinaire, ni drôle ni inquiétante : on ne reconnaît pas un
       danger à une tête. */
    gens: {
      /* Des passants, des clients, des voisins de salle d'attente. */
      cliente: { peau: '#C98F66', coupe: 'chignon', teinte: '#3A2A26', tenue: 'pull', habit: '#D98BA0', dessous: '#FBE3E8', bas: '#5A5672' },
      client: { peau: '#EFC4A4', coupe: 'raide', teinte: '#9A7B52', tenue: 'gilet', habit: '#6E9BAE', dessous: '#F4F1E6', bas: '#5B5148' },
      soignante: { peau: '#A8714E', coupe: 'chignon', teinte: '#2E2430', tenue: 'chemise', habit: '#7FC4C1', dessous: '#FFFFFF', bas: '#4F7C86' },
      quelquun: { peau: '#F0CBB0', coupe: 'ras', teinte: '#6B4A34', tenue: 'chemise', habit: '#8C8FA8', dessous: '#E8E8F0', bas: '#4B4663' },
      inconnue: { peau: '#F3CDB2', coupe: 'carre', teinte: '#8A6A50', tenue: 'manteau', habit: '#8E9AAF', dessous: '#D7DEE8', bas: '#565B70' } },
    poses: {
      pres: {
        appel: { m: [-38, -166], coude: -1, dessus: true, angle: -66, tient: 'appel' },
        porte: { m: [44, -52], coude: 1, angle: -20 },
        chut: { m: [12, -150], coude: 1, dessus: true, angle: -86 },
        cache: { m: [-8, -158], coude: -1, dessus: true, angle: -60 },
        ecrit: { m: [44, -64], coude: 1, angle: 30 }
      },
      loin: {
        porte: { m: [66, -56], coude: 1, angle: -20 },
        cache: { m: [26, -156], coude: 1, dessus: true, angle: -120 },
        un: { m: [70, -140], coude: 1, main: 'un', angle: -84 },
        coudes: { m: [30, -76], coude: -1, devant: true, angle: 200 },
        ecrit: { m: [50, -60], coude: -1 }
      }
    }
  });
})(window);
