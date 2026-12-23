/* dessins-histoires.js — les images des cartes. Les phrases et les bulles sont
   dans histoires.js. « alt » décrit l'image, sans dire sa place dans l'ordre.
   Voir theatre.js pour la façon de décrire un personnage. */
(function (global) {
  'use strict';

  /* En buste, puis en pied. */
  const moi = o => ({ qui: 'moi', x: 122, ...o });
  const lui = (qui, o) => ({ qui, x: 358, regard: -1, ...o });
  const pied = (qui, x, o) => ({ qui, x, y: 240, s: .62, jambes: 'debout', ...o });
  const pose = (objet, x, y, o) => ({ objet, x, y, ...o });
  const carte = (decor, alt, plan, bulles) => ({ decor, alt, plan, bulles, style: { taille: 27, max: 250 } });

  /* Une main posée par-dessus un objet qu'on tient. */
  const main = (qui, x, y, angle = 0, o) => ({ objet: 'main', qui, x, y, angle, s: .66, ...o });

  /* ---- La porte ---- */
  const charge = x => [pied('monsieur', x, { air: 'neutre', loin: { la: [x + 50, 204], coude: 1 }, pres: { la: [x + 12, 210], coude: 1 } }), pose('cartons', x + 40, 221, { s: .82 }), main('monsieur', x + 10, 210, 8)];
  const PORTE = [
    carte('hall', 'Un hall d’immeuble. Je suis devant la porte fermée. Un monsieur porte deux cartons.',
      [pose('porteHall', 386, 296, { s: 1.22 }), ...charge(92), pied('moi', 284, { tourne: true, loin: { la: [338, 226], coude: 1 } })]),
    carte('hall', 'La porte est ouverte. Je la tiens. Le monsieur s’approche avec ses cartons.',
      [pose('porteHall', 300, 300, { s: 1.22, ouverte: true }), ...charge(118), pied('moi', 436, { regard: -1, air: 'content', loin: { la: [396, 196], coude: 1 } })]),
    carte('hall', 'Le monsieur passe la porte avec ses cartons. Il me sourit.',
      [pose('porteHall', 270, 300, { s: 1.22, ouverte: true }), ...charge(256).map((p, i) => i ? p : { ...p, air: 'content' }), pied('moi', 426, { regard: -1, air: 'content', loin: { la: [376, 178], coude: 1 } })], { monsieur: { x: 210 } })
  ];

  /* ---- Un coup de main ---- */
  const TABLE = pose('table', 240, 296, { l: 560 });
  const POT = [
    carte('cuisine', 'Dans la cuisine. Je tiens un pot fermé et je serre les dents.',
      [moi({ x: 220, air: 'mal', loin: { la: [286, 268], coude: 1 }, pres: { la: [256, 228], coude: 1 } }), pose('pot', 262, 292, { s: 1.2 }), TABLE, pose('main', 252, 226, { qui: 'moi', angle: 8 })]),
    carte('cuisine', 'Je tends le pot fermé à {Maman}. [Elle|Il] me regarde.',
      [lui('proche', { x: 372, air: 'neutre' }), moi({ x: 122, air: 'parle', loin: { la: [212, 252], coude: 1 } }), pose('pot', 226, 270, { s: 1.2 }), pose('main', 206, 252, { qui: 'moi' }), TABLE], { moi: { x: 170 } }),
    carte('cuisine', '{Maman} tient le pot ouvert et le couvercle. Je souris.',
      [lui('proche', { x: 362, air: 'content', loin: { la: [268, 216], coude: 1 }, pres: { la: [340, 268], coude: 1 } }), moi({ x: 112, air: 'ravi' }), pose('couvercle', 256, 210, { s: 1.15 }), pose('pot', 312, 292, { s: 1.2, ouvert: true }), pose('main', 344, 268, { qui: 'proche', angle: 184, pouce: 1 }), TABLE])
  ];


  /* ---- Le verre renversé ---- */
  const VERRE = [
    carte('cuisine', 'Samir et moi, on est à table. Mon coude pousse un verre, qui penche.',
      [lui('samir', { air: 'content' }), moi({ x: 126, air: 'parle', loin: { m: [14, -70], coude: -1, devant: true, angle: 200 } }), pose('verre', 208, 297, { a: 20, s: 1.25 }), pose('sursaut', 176, 226, { s: .8 }), TABLE]),
    carte('cuisine', 'Le verre est couché. Il y a de l’eau sur la table. Samir et moi, on a l’air surpris.',
      [lui('samir', { air: 'surpris', loin: 'stop' }), moi({ x: 116, air: 'surpris' }), TABLE, pose('flaque', 260, 300, { s: 1.35 }), pose('verre', 190, 286, { a: 90, s: 1.25, vide: true }), pose('gouttes', 318, 324)]),
    carte('cuisine', 'Samir et moi, on passe un chiffon sur la table mouillée.',
      [lui('samir', { x: 372, air: 'content', loin: { la: [300, 286], coude: 1 } }), moi({ x: 112, air: 'gene', loin: { la: [184, 286], coude: 1 } }), TABLE, pose('flaque', 242, 300, { s: .8 }), pose('chiffon', 196, 298, { s: 1.3 }), pose('chiffon', 290, 298, { s: 1.3, f: '#9BCBA5' }), pose('main', 178, 284, { qui: 'moi', angle: 18 }), pose('main', 308, 284, { qui: 'samir', angle: 162, pouce: 1 })])
  ];

  /* ---- Chez Léa ---- */
  const CANAPE = pose('canape', 240, 236), BRAS = [pose('bras', 74, 236), pose('bras', 406, 236)];
  const assis = (qui, x, o) => ({ qui, x, y: 246, s: .72, jambes: 'assis', ...o });
  const CHEZLEA = [
    carte('palier', 'Une porte fermée. J’appuie sur la sonnette.',
      [pose('porteLea', 350, 294, { s: 1.2 }), pied('moi', 170, { air: 'content', loin: { la: [246, 164], coude: 1 } }), pose('ding', 250, 146, { s: .9, retourne: false })]),
    carte('palier', 'La porte est ouverte. Léa est à l’intérieur. Elle me sourit.',
      [pose('porteLea', 350, 294, { s: 1.2, ouverte: true }), pied('lea', 352, { regard: -1, air: 'ravi', loin: { la: [306, 172], coude: 1, main: 'ouverte' } }), pose('battant', 410, 294, { s: 1.2 }), pied('moi', 170, { air: 'content' })], { lea: { x: 330 } }),
    carte('salon', 'Un salon. Léa et moi, on est sur le canapé.',
      [CANAPE, assis('moi', 158, { air: 'content', pres: 'genoux' }), assis('lea', 322, { regard: -1, air: 'content', pres: 'genoux' }), ...BRAS])
  ];

  /* ---- À la caisse ---- */
  const vendeuse = o => ({ qui: 'vendeuse', x: 424, y: 244, s: .62, regard: -1, air: 'content', ...o });
  const COMPTOIR = [pose('comptoir', 420, 216), pose('caisse', 452, 206)];
  const CAISSE = [
    carte('magasin', 'Un magasin. Une dame et un monsieur attendent à la caisse. Je suis derrière eux.',
      [vendeuse(), ...COMPTOIR, pied('dame', 266), pied('monsieur', 166), pied('moi', 62)]),
    carte('magasin', 'Un monsieur est à la caisse. Je suis juste derrière lui.',
      [vendeuse(), ...COMPTOIR, pied('monsieur', 270, { air: 'content' }), pied('moi', 156)]),
    carte('magasin', 'Je suis devant la caisse. Je tends ma carte à la vendeuse. Mon sac est sur le comptoir.',
      [vendeuse(), ...COMPTOIR, pose('course', 382, 194, { s: 1.05 }), pied('moi', 250, { air: 'content', loin: { la: [310, 180], coude: 1 } }), pose('carteBancaire', 326, 176, { s: 1.1 })], { moi: { x: 200 } }),
    carte('magasin', 'Je m’éloigne de la caisse, mon sac à la main. La vendeuse me fait un signe.',
      [vendeuse({ loin: 'salut' }), ...COMPTOIR, pied('moi', 190, { regard: -1, tourne: true, jambes: 'marche', air: 'content', loin: { m: [46, -30], coude: -1 } }), pose('course', 161, 284, { s: 1.05 })])
  ];

  /* ---- Il a l'air triste ---- */
  const BANC = pose('banc', 336, 260, { s: .82 });
  const samirAssis = o => ({ qui: 'samir', x: 344, y: 254, s: .67, regard: -1, jambes: 'assis', pres: 'genoux', air: 'triste', tete: 8, baisse: 3, ...o });
  const TRISTE = [
    carte('parc', 'Un parc. Samir est seul sur un banc, la tête baissée. Je suis plus loin.',
      [BANC, samirAssis({ tete: 14, baisse: 6 }), pied('moi', 62, { s: .54, air: 'neutre' })]),
    carte('parc', 'Je suis près du banc. Je parle à Samir. Il a l’air triste.',
      [BANC, samirAssis({}), pied('moi', 176, { air: 'parle', loin: { m: [70, -74], coude: 1, main: 'ouverte', angle: -30 } })], { moi: { x: 170 } }),
    carte('parc', 'Samir me parle, les mains ouvertes. Il a l’air triste.',
      [BANC, samirAssis({ tete: 0, baisse: 0, loin: { m: [70, -70], coude: 1, main: 'ouverte', angle: -10 } }), pied('moi', 160, { air: 'inquiet' })], { samir: { x: 330 } }),
    carte('parc', 'Je montre un sac bleu à Samir. Il sourit, les bras levés.',
      [pose('banc', 408, 262, { s: .7 }), pied('samir', 330, { regard: -1, air: 'ravi', pres: 'ouvert', loin: 'ouvert' }), pied('moi', 134, { air: 'ravi', loin: { la: [188, 178], coude: 1 } }), pose('sac', 198, 230, { s: .95 }), main('moi', 186, 180, 0)], { moi: { x: 150 } })
  ];

  /* ---- Pas aujourd'hui ---- */
  const CALIN = [
    carte('parc', 'Léa marche vers moi. Je la regarde et je souris.',
      [pied('lea', 366, { regard: -1, jambes: 'marche', air: 'content', pres: 'marche' }), moi({ air: 'ravi' })], { moi: { x: 150 } }),
    carte('parc', 'Léa est devant moi. Je lui parle, une main ouverte.',
      [lui('lea', { air: 'neutre' }), moi({ air: 'parle', loin: { m: [84, -96], coude: 1, main: 'ouverte', angle: -24 } })], { moi: { x: 160 } }),
    carte('parc', 'Léa lève doucement la main. Elle me parle.',
      [lui('lea', { air: 'parle', loin: 'stop' }), moi({ x: 112, air: 'neutre' })], { lea: { x: 330 } }),
    carte('parc', 'Je lève la main pour saluer Léa. Elle sourit et lève la main aussi.',
      [lui('lea', { x: 366, air: 'ravi', loin: 'salut' }), moi({ x: 112, air: 'content', loin: 'salut' })])
  ];

  /* ---- Trop de bruit ---- */
  const BRUITS = [pose('notes', 176, 128), pose('notes', 292, 116, { s: .9 }), pose('bruit', 292, 178), pose('bruit', 196, 182, { retourne: true })];
  const BRUIT = [
    carte('fete', 'Une fête, avec de la musique et du monde. Je me bouche les oreilles, les yeux serrés.',
      [...BRUITS, pose('bruit', 330, 90, { s: 1.4 }), pose('notes', 392, 176, { s: 1.2 }), pose('bruit', 66, 88, { s: 1.4, retourne: true }), moi({ x: 236, air: 'mal', pres: 'oreille', loin: 'oreille' })]),
    carte('fete', 'Je parle à Léa et je montre la sortie. Elle m’écoute.',
      [...BRUITS.slice(1, 3), lui('lea', { x: 378, air: 'neutre' }), moi({ x: 126, air: 'inquiet', pres: { m: [-84, -100], coude: -1, main: 'ouverte', angle: 190, pouce: 1 } })], { moi: { x: 170 } }),
    carte('calme', 'Une pièce calme. Je me repose dans un fauteuil, les yeux fermés.',
      [pose('fauteuil', 240, 226), { qui: 'moi', x: 236, y: 252, s: .86, air: 'clos', jambes: 'assis', pres: 'genoux' }, pose('accoudoir', 184, 230)]),
    carte('fete', 'Je suis de nouveau à la fête. Je souris. Léa me fait un signe.',
      [pose('notes', 236, 120), lui('lea', { x: 372, air: 'ravi', loin: 'salut' }), moi({ x: 116, air: 'content' })])
  ];

  /* ---- Le sac a changé de place ---- */
  const chaise = plein => [pose('chaise', 60, 246, { s: .95 })].concat(plein ? [pose('sac', 62, 240, { s: .92 })] : []);
  const ARMOIRE = pose('armoire', 390, 296, { s: 1.08 }), OUVERTE = pose('armoire', 380, 296, { s: 1.08, ouverte: true, sac: true });
  const SAC = [
    carte('piece', 'Une pièce, avec une chaise et une armoire fermée. Samir pose un sac bleu sur la chaise.',
      [ARMOIRE, ...chaise(true), pied('samir', 152, { regard: -1, air: 'content', penche: 4, loin: { la: [76, 184], coude: 1 } })]),
    carte('piece', 'Samir passe la porte de la pièce. Le sac bleu est sur la chaise.',
      [ARMOIRE, pied('samir', 170, { s: .56, y: 206, regard: -1, jambes: 'marche', air: 'neutre', pres: 'marche' }), ...chaise(true)]),
    carte('piece', 'Léa met le sac bleu dans l’armoire. La chaise est vide. Samir n’est pas là.',
      [OUVERTE, ...chaise(false), pied('lea', 232, { air: 'neutre', loin: { la: [288, 184], coude: 1 } })]),
    carte('piece', 'Samir regarde la chaise vide. L’armoire est fermée.',
      [ARMOIRE, ...chaise(false), pied('samir', 156, { y: 250, s: .58, regard: -1, air: 'surpris', penche: 5, tete: 6, yeux: [1, 2], loin: { la: [92, 226], coude: 1 } })], { samir: { x: 190 } }),
    carte('piece', 'L’armoire est ouverte. Léa montre le sac bleu à Samir. Il sourit.',
      [OUVERTE, ...chaise(false), pied('samir', 134, { air: 'ravi' }), pied('lea', 236, { tourne: true, air: 'content', loin: { la: [296, 178], coude: 1, main: 'tendue' } })])
  ];

  /* ---- La surprise ---- */
  const vendeur = { qui: 'vendeur', x: 424, y: 244, s: .62, regard: -1, air: 'content' };
  const SURPRISE = [
    carte('magasin', 'Dans un magasin. Samir et moi, on est devant la caisse. Il y a un gâteau sur le comptoir.',
      [vendeur, ...COMPTOIR, pose('gateau', 376, 196, { s: .8, nu: true }), pied('samir', 128, { air: 'ravi' }), pied('moi', 238, { air: 'content', loin: { la: [300, 182], coude: 1 } }), pose('carteBancaire', 314, 178, { s: 1.1 })]),
    carte('cuisine', 'Dans la cuisine. Samir et moi, on met une boîte dans un placard.',
      [pose('placard', 240, 272, { s: 1.35, plein: true }), pied('samir', 92, { y: 236, air: 'content', loin: { m: [30, -150], coude: 1, dessus: true, angle: -86 } }), pied('moi', 400, { y: 236, regard: -1, air: 'ravi', loin: { la: [330, 212], coude: 1 } })]),
    carte('salon', 'Léa nous parle. Samir et moi, on sourit. Samir a un doigt sur la bouche.',
      [{ qui: 'samir', x: 74, y: 350, s: .86, air: 'content', loin: { m: [28, -150], coude: 1, dessus: true, angle: -96 } }, { qui: 'moi', x: 186, y: 350, s: .86, air: 'content' }, lui('lea', { x: 392, y: 350, s: .86, air: 'surpris' })],
      { moi: { x: 116, y: 10, max: 210, ax: 8 }, lea: { x: 372, y: 10, max: 170 } }),
    carte('salon', 'Samir et moi, on apporte un gâteau à Léa. Les bougies sont allumées. Elle a l’air surprise.',
      [{ qui: 'samir', x: 70, air: 'ravi' }, moi({ x: 166, air: 'ravi', loin: { la: [240, 262], coude: 1 } }), lui('lea', { x: 400, air: 'surpris' }), pose('gateau', 266, 266), pose('main', 214, 264, { qui: 'moi', angle: 10 })]),
    carte('salon', 'Léa souffle sur le gâteau. Les bougies sont éteintes. Samir et moi, on sourit.',
      [{ qui: 'samir', x: 70, air: 'ravi' }, moi({ x: 170, air: 'ravi' }), lui('lea', { x: 392, air: 'bisou', penche: 6 }), pose('gateau', 270, 290, { eteint: true }), TABLE])
  ];

  /* ---- Il regarde sa montre ---- */
  const MONTRE = [
    carte('trottoir', 'Dans la rue. Je parle à Samir avec les mains. Il me regarde et sourit.',
      [lui('samir', { air: 'content' }), moi({ air: 'ravi', pres: 'ouvert', loin: { m: [84, -110], coude: 1, main: 'ouverte', angle: -40 } })], { moi: { x: 160 } }),
    carte('trottoir', 'Samir baisse la tête vers sa montre. Je suis devant lui.',
      [lui('samir', { air: 'inquiet', tete: 10, yeux: [1, 3], pres: 'montre' }), moi({ air: 'neutre' })]),
    carte('trottoir', 'Je parle à Samir. Il me regarde. Il a une montre au poignet.',
      [lui('samir', { air: 'neutre', pres: { ...Theatre.POSES.pres.montre, m: [26, -58] } }), moi({ air: 'parle' })], { moi: { x: 160 } }),
    carte('trottoir', 'Samir me parle et lève la main pour me saluer.',
      [lui('samir', { air: 'parle', loin: 'salut' }), moi({ x: 112, air: 'content' })], { samir: { x: 300, max: 380 } }),
    carte('trottoir', 'Samir court vers un bus vert. Je lui fais un signe de la main.',
      [pose('autobus', 384, 286, { s: 1.15 }), pied('samir', 190, { s: .6, y: 232, jambes: 'marche', penche: 8, air: 'content', pres: 'marche', loin: 'tendu' }), pied('moi', 58, { s: .6, y: 238, air: 'content', loin: 'salut' })])
  ];

  /* ---- Pas de réponse ---- */
  const tel = o => ({ qui: 'moi', x: 226, tete: 7, yeux: [1, 3], pres: 'telephone', ...o });
  const DUTEL = { telephone: { ancre: [300, 222], x: 372, y: 130, max: 180, cote: true } };
  const MESSAGE = [
    carte('calme', 'J’écris sur mon téléphone. Je souris.', [tel({ air: 'content' })], DUTEL),
    carte('calme', 'Je regarde mon téléphone. Je n’ai pas l’air bien.', [tel({ air: 'triste' })], { moi: { x: 250 } }),
    carte('calme', 'Je dessine à une table. Le téléphone est posé à côté.',
      [moi({ x: 200, air: 'neutre', tete: 8, yeux: [1, 3], loin: { la: [272, 280], coude: 1 } }), TABLE, pose('feuille', 262, 306, { s: 1.35 }), pose('crayon', 276, 290, { s: 1.2 }), pose('main', 268, 280, { qui: 'moi', angle: 20 }), pose('telephone', 392, 296, { s: 1.35 })]),
    carte('calme', 'Le téléphone est allumé sur la table. Je tourne les yeux vers lui.',
      [moi({ x: 150, air: 'surpris' }), TABLE, pose('feuille', 208, 306, { s: 1.35 }), pose('telephone', 340, 290, { s: 1.6, allume: true }), pose('sonne', 340, 296, { s: 1.1 })], { telephone: { ancre: [340, 240], x: 336, y: 84, max: 210 } }),
    carte('calme', 'J’écris sur mon téléphone. La feuille avec mon dessin est à côté.',
      [tel({ x: 170, air: 'ravi' }), TABLE, pose('feuille', 360, 306, { s: 1.35 })], { telephone: { ancre: [240, 222], x: 330, y: 122, max: 200, cote: true } })
  ];

  /* ---- On se fâche, on se parle ---- */
  const MANETTE = [
    carte('salon', 'Samir et moi, on tire sur la même manette, chacun de son côté.',
      [lui('samir', { x: 366, air: 'fache', loin: { la: [272, 236], coude: 1 } }), moi({ x: 114, air: 'fache', loin: { la: [208, 236], coude: 1 } }), pose('manette', 240, 238, { s: 1.35 }), pose('main', 200, 238, { qui: 'moi' }), pose('main', 280, 238, { qui: 'samir', angle: 180, pouce: 1 })]),
    carte('salon', 'Samir et moi, on crie, face à face.',
      [lui('samir', { air: 'crie', penche: 5 }), moi({ air: 'crie', penche: 5 }), pose('bruit', 222, 116, { s: 1.3 }), pose('bruit', 262, 150, { s: 1.3, retourne: true }), pose('manette', 240, 318, { s: 1.2 })]),
    carte('calme', 'Je suis dans une autre pièce. Je ferme les yeux, une main sur le cœur.',
      [moi({ x: 236, air: 'clos', pres: { m: [20, -84], coude: 1, angle: -16 } })]),
    carte('salon', 'Je parle à Samir, une main ouverte. Il a l’air triste.',
      [lui('samir', { x: 372, air: 'triste' }), moi({ x: 122, air: 'gene', loin: { m: [80, -86], coude: 1, main: 'ouverte', angle: -20 } })], { moi: { x: 180, max: 330 } }),
    carte('salon', 'Samir me parle, une main sur le cœur.',
      [lui('samir', { x: 362, air: 'content', pres: { m: [20, -84], coude: 1, angle: -16 } }), moi({ x: 112, air: 'content' })], { samir: { x: 300, max: 330 } }),
    carte('salon', 'Samir et moi, on est sur le canapé. Samir tient la manette. Je regarde.',
      [CANAPE, assis('moi', 150, { air: 'ravi', pres: 'genoux' }), assis('samir', 330, { regard: -1, air: 'content', loin: { la: [288, 214], coude: 1 } }), pose('manette', 280, 212, { s: .95 }), main('samir', 300, 214, 184, { pouce: 1 }), ...BRAS])
  ];

  /* ---- Quelqu'un insiste ---- */
  const INSISTE = [
    carte('trottoir', 'Dans la rue. Une personne me sourit et me parle.',
      [lui('inconnue', { air: 'content' }), moi({ air: 'neutre' })]),
    carte('trottoir', 'La personne me montre une voiture.',
      [pose('voiture', 366, 276, { s: .95 }), pied('inconnue', 250, { y: 232, regard: -1, air: 'content', pres: { la: [306, 196], coude: 1, main: 'tendue' } }), pied('moi', 96, { y: 232, air: 'inquiet' })], { inconnue: { x: 300, max: 300 } }),
    carte('trottoir', 'Je recule, une main levée devant moi. La personne est surprise.',
      [pose('voiture', 420, 276, { s: .8 }), pied('inconnue', 330, { y: 232, regard: -1, air: 'surpris' }), pied('moi', 120, { y: 232, air: 'fache', penche: -7, jambes: 'marche', loin: 'stop' })]),
    carte('devanture', 'Je passe la porte d’un magasin.',
      [pied('moi', 222, { y: 234, s: .5, jambes: 'marche', pres: 'marche', air: 'inquiet' })]),
    carte('magasin', 'Dans le magasin. Je parle à la vendeuse. Elle m’écoute.',
      [{ ...vendeuse({ air: 'inquiet' }) }, ...COMPTOIR, pied('moi', 236, { air: 'inquiet', loin: { m: [80, -80], coude: 1, main: 'ouverte', angle: -30 } })], { moi: { x: 236, max: 380 } }),
    carte('magasin', 'Je parle au téléphone. La vendeuse est à côté de moi.',
      [lui('vendeuse', { x: 366, air: 'content' }), moi({ x: 150, air: 'parle', pres: 'appel' })], { moi: { x: 190, max: 330 } })
  ];

  const CARTES = { porte: PORTE, pot: POT, verre: VERRE, chezlea: CHEZLEA, caisse: CAISSE, triste: TRISTE, calin: CALIN, bruit: BRUIT, sac: SAC, surprise: SURPRISE, montre: MONTRE, message: MESSAGE, manette: MANETTE, insiste: INSISTE };

  /* La suite est dans dessins-histoires-2.js. */
  Dessins.ajouterCartes = o => Object.assign(CARTES, o);
  Object.assign(Dessins.outils, { carte, assis, SALON: { CANAPE, BRAS } });

  /* h : ce que rend Histoires.histoire. */
  Dessins.carte = (h, i, muet) => { const mienne = h.cartes[i].image; if (mienne) return Images.carte(mienne); const o = CARTES[h.cle][i]; return Theatre.dessiner(o, muet ? {} : h.cartes[i], Scenes.dire(o.alt)); };
})(window);
