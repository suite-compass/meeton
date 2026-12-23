/* dessins-histoires-2.js — les images des 14 histoires ajoutées. Les phrases et
   les bulles sont dans histoires.js. Voir dessins-histoires.js. */
(function () {
  'use strict';

  const { moi, lui, pied, pose, avec, carte, assis, TABLE, SALON } = Dessins.outils;
  const petite = (qui, x, y, angle = 0, o) => avec(qui, x, y, angle, { s: .64, ...o });
  const marche = (qui, x, o) => pied(qui, x, { jambes: 'marche', pres: 'marche', ...o });

  /* ---- Acheter du pain ---- */
  const COMPTOIR = [pose('comptoir', 426, 220), pose('baguettes', 400, 208)];
  const vend = o => ({ qui: 'vendeuse', x: 430, y: 244, s: .62, regard: -1, air: 'content', ...o });
  const PAIN = [
    carte('boulangerie', 'Je suis à l’entrée d’une boulangerie. La vendeuse est au comptoir.', [vend(), ...COMPTOIR, marche('moi', 72)]),
    carte('boulangerie', 'Je suis devant le comptoir. Je parle à la vendeuse.', [vend(), ...COMPTOIR, pied('moi', 268, { air: 'content', loin: { m: [70, -84], coude: 1, main: 'ouverte', angle: -30 } })], { moi: { x: 210 } }),
    carte('trottoir', 'Je marche dans la rue. J’ai un pain à la main.', [marche('moi', 240, { air: 'content', loin: { la: [292, 188], coude: 1 } }), pose('baguette', 300, 178, { a: -62, s: 1.1 }), petite('moi', 290, 190, 0)])
  ];

  /* ---- Chez le coiffeur ---- */
  const FAUTEUIL = pose('fauteuilCoiffeur', 186, 268, { s: 1.08 }), CAPE = pose('cape', 186, 340);
  const client = o => ({ qui: 'moi', x: 186, coiffe: true, ...o });
  const COUPE = [
    carte('coiffeur', 'Je suis dans le fauteuil. La coiffeuse attache la cape à mon cou.', [FAUTEUIL, lui('coiffeuse', { x: 334, air: 'content', loin: { la: [236, 222], coude: 1 } }), client({}), CAPE, avec('coiffeuse', 226, 214, 190, { pouce: 1 })]),
    carte('coiffeur', 'La coiffeuse a des ciseaux. Des cheveux tombent sur ma cape.', [FAUTEUIL, lui('coiffeuse', { x: 326, air: 'content', yeux: [2, 0], loin: { la: [276, 142], coude: 1 } }), client({ air: 'content' }), CAPE, pose('ciseaux', 256, 126, { s: 1.1, a: 28 }), avec('coiffeuse', 280, 137, 215, { pouce: 1 }), pose('meches', 220, 272), pose('meches', 158, 296)]),
    carte('coiffeur', 'Je n’ai plus la cape. Je me regarde dans un petit miroir.', [FAUTEUIL, lui('coiffeuse', { x: 372, air: 'content' }), client({ air: 'ravi', loin: { la: [262, 236], coude: 1 } }), pose('miroir', 268, 194, { s: 1.1 }), avec('moi', 258, 238, -10)], { moi: { x: 180 } })
  ];

  /* ---- Le parapluie de Léa ---- */
  const PLUIE = pose('pluie', 0, 0);
  const PARAPLUIE = [
    carte('trottoir', 'Il pleut. Je suis dans la rue, les bras serrés contre moi.', [pied('moi', 236, { air: 'mal', pres: 'croises', loin: 'croises' }), PLUIE]),
    carte('trottoir', 'Il pleut. Léa arrive avec un grand parapluie. Elle me parle.', [PLUIE, pied('moi', 96, { air: 'surpris' }), pied('lea', 278, { regard: -1, jambes: 'marche', air: 'ravi', loin: { la: [240, 186], coude: 1 } }), pose('parapluieOuvert', 256, 106, { s: .92 }), petite('lea', 262, 186, 186, { pouce: 1 })], { lea: { ancre: [310, 132], x: 408, y: 80, cote: true } }),
    carte('trottoir', 'Il pleut. Léa et moi, on marche sous le même parapluie.', [PLUIE, marche('moi', 178, { air: 'content', loin: 'repos' }), marche('lea', 296, { air: 'content', pres: { la: [262, 186], coude: 1 } }), pose('parapluieOuvert', 254, 112, { s: 1.16 }), petite('lea', 258, 190, 0)])
  ];

  /* ---- Les clés du monsieur ---- */
  const CLES = [
    carte('trottoir', 'Un monsieur marche devant moi. Des clés tombent derrière lui.', [marche('monsieur', 338), pied('moi', 96, { air: 'surpris', yeux: [2, 3] }), pose('cles', 256, 288, { s: 1.1 }), pose('sursaut', 244, 246, { s: .8 })]),
    carte('trottoir', 'Je suis tout en bas. J’ai les clés dans la main. Le monsieur est plus loin.', [marche('monsieur', 420, { s: .5, y: 224 }), moi({ x: 150, y: 412, tete: 8, yeux: [2, 3], loin: { la: [236, 296], coude: 1 } }), pose('cles', 256, 306, { s: 1.3 }), avec('moi', 238, 290, 30)]),
    carte('trottoir', 'Je tends les clés au monsieur. Il me parle et sourit.', [lui('monsieur', { air: 'ravi', loin: { m: [76, -80], coude: 1, main: 'tendue' } }), moi({ x: 112, air: 'content', loin: { la: [212, 232], coude: 1 } }), pose('cles', 222, 256, { s: 1.4 }), avec('moi', 204, 232)], { monsieur: { x: 340 } })
  ];

  /* ---- Des amis à la maison ---- */
  const PORTE = pose('porteMaison', 384, 298, { s: 1.14, ouverte: true });
  const AMIS = [
    carte('salon', 'Je pose un gâteau sur la table. Il n’y a personne d’autre.', [moi({ x: 200, air: 'content', loin: { la: [250, 268], coude: 1 } }), TABLE, pose('gateau', 296, 292, { nu: true }), avec('moi', 242, 276, 10)]),
    carte('couloir', 'La porte est ouverte. Samir et Léa sont là. Je leur parle.', [PORTE, pied('lea', 398, { regard: -1, air: 'ravi' }), pied('samir', 312, { regard: -1, air: 'content' }), pied('moi', 130, { air: 'ravi', loin: { m: [76, -90], coude: 1, main: 'ouverte', angle: -30 } })], { moi: { x: 130 } }),
    carte('salon', 'Samir, Léa et moi, on est à table. Chacun a une part de gâteau.', [{ qui: 'samir', x: 74, y: 350, s: .86, air: 'ravi' }, { qui: 'moi', x: 206, y: 350, s: .86, air: 'ravi' }, lui('lea', { x: 398, y: 350, s: .86, air: 'ravi' }), TABLE, pose('part', 110, 292), pose('part', 236, 292), pose('part', 348, 292)]),
    carte('couloir', 'Samir et Léa sont à la porte. Ils partent. Léa me fait un signe.', [PORTE, marche('samir', 410, { air: 'content', y: 236 }), pied('lea', 300, { regard: -1, air: 'content', loin: 'salut' }), pied('moi', 110, { air: 'content', loin: 'salut' })], { lea: { x: 280 } })
  ];

  /* ---- Au café ---- */
  const serveur = o => lui('serveur', { x: 370, air: 'content', ...o });
  const CAFE = [
    carte('cafe', 'Un café. Je suis sur une chaise, devant une table vide.', [pose('chaise', 176, 236), assis('moi', 184, { y: 246, s: .66, air: 'content', pres: 'genoux' }), pose('table', 330, 222, { s: .8, l: 200 })]),
    carte('cafe', 'Je suis à table. Je parle au serveur. Il m’écoute.', [serveur(), moi({ air: 'content' }), TABLE, pose('menu', 196, 268, { s: 1.1 })], { moi: { x: 170, max: 330 } }),
    carte('cafe', 'Le serveur pose une tasse devant moi.', [serveur({ loin: { la: [286, 262], coude: 1 } }), moi({ air: 'content' }), TABLE, pose('tasse', 252, 286, { s: 1.4 }), pose('vapeur', 250, 236), avec('serveur', 288, 266, 184, { pouce: 1 })]),
    carte('cafe', 'Ma tasse est vide. Je donne une carte au serveur.', [serveur({ loin: { m: [70, -76], coude: 1, main: 'tendue' } }), moi({ air: 'content', loin: { la: [214, 232], coude: 1 } }), pose('carteBancaire', 234, 228, { s: 1.7 }), avec('moi', 208, 232), TABLE, pose('tasse', 160, 294, { s: 1.3, vide: true })])
  ];

  /* ---- Chez la dentiste ---- */
  const SIEGES = [pose('fauteuilAttente', 122, 260), pose('fauteuilAttente', 222, 260)];
  const DENTS = [
    carte('attente', 'Une salle d’attente. Je suis dans un fauteuil. La porte est fermée.', [pose('porteMaison', 396, 298, { s: 1.08 }), ...SIEGES, assis('moi', 122, { y: 254, s: .68, pres: 'genoux' })]),
    carte('attente', 'La porte est ouverte. La dentiste me parle et sourit.', [pose('porteMaison', 396, 298, { s: 1.08, ouverte: true, dedans: true }), ...SIEGES, assis('moi', 122, { y: 254, s: .68, pres: 'genoux', air: 'content' }), pied('dentiste', 344, { regard: -1, air: 'content', loin: { m: [72, -86], coude: 1, main: 'tendue' } })], { dentiste: { x: 320 } }),
    carte('dentiste', 'J’ai la bouche ouverte. La dentiste regarde mes dents.', [pose('siegeDentiste', 236, 296, { s: 1.12 }), { qui: 'moi', x: 214, y: 344, penche: -22, air: 'fatigue' }, lui('dentiste', { x: 338, y: 344, air: 'content', yeux: [2, 2], loin: { la: [238, 196], coude: 1 } }), pose('outilDent', 214, 190), avec('dentiste', 240, 196, 190, { pouce: 1 })]),
    carte('dentiste', 'Je suis debout. Je fais un signe à la dentiste. Elle aussi.', [lui('dentiste', { x: 366, air: 'content', loin: 'salut' }), moi({ x: 112, air: 'ravi', loin: 'salut' })], { moi: { x: 140 } })
  ];

  /* ---- Mon arrêt de bus ---- */
  const SORTIE = o => pose('porteBus', 400, 292, { s: 1.06, ...o }), BARRE = pose('barre', 156, 0);
  const ARRET = [
    carte('bus', 'Un bus est à l’arrêt. Je marche vers sa porte.', [pose('autobus', 316, 296, { s: 1.35 }), marche('moi', 86, { air: 'content' })]),
    carte('dansLeBus', 'Dans le bus. Je m’installe sur un siège.', [SORTIE(), BARRE, pose('siege', 236, 246), assis('moi', 232, { y: 254, s: .66, air: 'content', pres: 'genoux' })]),
    carte('dansLeBus', 'Dans le bus. Mon doigt est sur un bouton rouge.', [pose('barre', 300, 0), pose('boutonArret', 304, 176, { s: 1.5 }), moi({ x: 190, air: 'neutre', loin: { la: [272, 196], coude: 1 } }), avec('moi', 268, 192, -8, { forme: 'un' })]),
    carte('dansLeBus', 'La porte du bus est ouverte. Je marche vers la sortie.', [SORTIE({ ouverte: true }), BARRE, marche('moi', 318, { air: 'content' })])
  ];

  /* ---- La boîte à biscuits ---- */
  const BOITE = (o, x = 240) => pose('boiteBiscuits', x, 294, { s: 1.35, ...o });
  const BISCUITS = [
    carte('piece', 'Léa met des crayons dans une boîte. Sur la boîte, il y a des biscuits dessinés.', [{ qui: 'lea', x: 146, air: 'neutre', yeux: [2, 3], loin: { la: [226, 204], coude: 1 } }, TABLE, pose('crayonsMain', 238, 212, { s: 1.2 }), avec('lea', 222, 204), BOITE({ ouverte: true }, 260)]),
    carte('piece', 'La boîte est fermée. Léa a la main dessus.', [{ qui: 'lea', x: 146, air: 'content', yeux: [2, 3], loin: { la: [224, 222], coude: 1 } }, TABLE, BOITE({}, 260), avec('lea', 218, 218, 10)]),
    carte('piece', 'Samir regarde la boîte fermée. Il sourit.', [lui('samir', { x: 366, air: 'ravi', yeux: [2, 3] }), TABLE, BOITE({}, 210)], { samir: { x: 300, max: 260 } }),
    carte('piece', 'La boîte est ouverte. Il y a des crayons dedans. Samir a l’air surpris.', [lui('samir', { x: 366, air: 'surpris', yeux: [2, 3], loin: { la: [286, 270], coude: 1 } }), TABLE, BOITE({ ouverte: true, crayons: true }, 210)]),
    carte('piece', 'Léa tend un biscuit à Samir. Il sourit.', [lui('samir', { x: 372, air: 'ravi', loin: { m: [72, -78], coude: 1, main: 'tendue' } }), { qui: 'lea', x: 116, air: 'content', loin: { la: [212, 236], coude: 1 } }, TABLE, pose('biscuit', 232, 228, { s: 1.3 }), avec('lea', 206, 236), pose('boiteBiscuits', 60, 294, { s: 1.1, ouverte: true, crayons: true })])
  ];

  /* ---- Léa ne répond pas ---- */
  const casque = (x, y, s, r) => ({ objet: 'casque', x, y, s, retourne: r });
  const CASQUE = [
    carte('parc', 'Un parc. Léa est loin et regarde ailleurs. Je lui fais un signe et je lui parle.', [pied('lea', 392, { s: .5, y: 224 }), casque(392, 224, .5), moi({ air: 'ravi', loin: 'salut' })], { moi: { x: 140 } }),
    carte('parc', 'Léa est loin et regarde ailleurs. J’ai l’air triste.', [pied('lea', 392, { s: .5, y: 224 }), casque(392, 224, .5), moi({ air: 'triste' })], { moi: { x: 160 } }),
    carte('parc', 'Je suis près de Léa. Elle a un casque violet sur les oreilles. Elle ferme les yeux.', [{ qui: 'lea', x: 350, air: 'clos' }, casque(350, 340, 1), pose('notes', 424, 112, { s: 1.2 }), pose('notes', 292, 92), moi({ x: 130, air: 'surpris' })]),
    carte('parc', 'Léa a son casque dans la main. Elle me parle et sourit.', [lui('lea', { x: 366, air: 'ravi', loin: { la: [280, 246], coude: 1 } }), pose('casquePose', 262, 250, { s: 1 }), avec('lea', 288, 246, 190, { pouce: 1 }), moi({ x: 106, air: 'content' })], { lea: { x: 340 } }),
    carte('parc', 'Léa et moi, on est sur un banc. On sourit. Il y a de la musique.', [pose('banc', 240, 264, { s: 1.1 }), assis('moi', 172, { y: 252, s: .68, air: 'ravi', pres: 'genoux' }), assis('lea', 304, { y: 252, s: .68, regard: -1, air: 'ravi', pres: 'genoux' }), pose('notes', 228, 84, { s: 1.4 }), pose('notes', 252, 128, { s: .9 })])
  ];

  /* ---- Rendez-vous au parc ---- */
  const RENDEZVOUS = [
    carte('trottoir', 'Dans la rue. Samir me parle. Je souris.', [lui('samir', { air: 'content' }), moi({ x: 112, air: 'content' })], { samir: { x: 300, max: 330 } }),
    carte('parc', 'Je suis sur un banc, au parc. Il n’y a personne d’autre.', [pose('banc', 226, 264, { s: 1.05 }), assis('moi', 210, { y: 252, s: .68, air: 'inquiet', pres: 'genoux' })]),
    carte('parc', 'Au parc, je parle au téléphone. J’ai l’air inquiet.', [moi({ x: 222, air: 'inquiet', pres: 'appel' })], { moi: { x: 240 } }),
    carte('bus', 'Samir est à un arrêt de bus. Il parle au téléphone.', [{ qui: 'samir', x: 200, air: 'parle', pres: 'appel' }], { samir: { x: 220, max: 330 } }),
    carte('parc', 'Au parc, Samir arrive vite. Il lève la main. Je souris.', [marche('samir', 352, { regard: -1, air: 'ravi', loin: 'salut' }), pied('moi', 126, { air: 'ravi', loin: 'salut' })])
  ];

  /* ---- La salade et les pâtes ---- */
  const assiette = (plat, x, y = 294) => pose('assiette', x, y, { plat, s: 1.3 });
  const sert = (plat, alt, air) => carte('cafe', alt, [serveur({ loin: { la: [288, 262], coude: 1 } }), moi({ air, yeux: [2, 2] }), assiette(plat, 246, 266), avec('serveur', 294, 264, 184, { pouce: 1 }), TABLE]);
  const PLAT = [
    carte('cafe', 'Un café. J’ai le menu. Je parle au serveur.', [serveur(), moi({ air: 'content', loin: { la: [196, 262], coude: 1 } }), pose('menu', 212, 254, { s: 1.2 }), avec('moi', 190, 262), TABLE], { moi: { x: 160, max: 330 } }),
    sert('salade', 'Le serveur me donne une salade. J’ai l’air surpris.', 'surpris'),
    carte('cafe', 'La salade est devant moi. Je parle au serveur. Il a l’air surpris.', [serveur({ air: 'surpris' }), moi({}), TABLE, assiette('salade', 206)], { moi: { x: 170, max: 330 } }),
    carte('cafe', 'Le serveur tient la salade. Il me parle, l’air gêné.', [serveur({ air: 'gene', loin: { la: [300, 246], coude: 1 } }), moi({ air: 'neutre' }), TABLE, assiette('salade', 272, 248), avec('serveur', 308, 248, 184, { pouce: 1 })], { serveur: { x: 350 } }),
    carte('cafe', 'Je mange des pâtes. Je souris.', [moi({ x: 200, air: 'ravi', loin: { la: [262, 270], coude: 1 } }), TABLE, assiette('pates', 282)])
  ];

  /* ---- Le chemin de chez Léa ---- */
  const LEA = o => pose('porteLea', 366, 296, { s: 1.2, ...o });
  const CHEMIN = [
    carte('palier', 'Je suis dehors, devant chez moi. Je marche.', [pose('porteMaison', 180, 298, { s: 1.14 }), marche('moi', 330, { air: 'content' })]),
    carte('trottoir', 'Dans une rue, je regarde autour de moi. J’ai l’air inquiet.', [moi({ x: 226, air: 'inquiet', yeux: [2, -1], pres: 'joue' }), pose('question', 306, 108)]),
    carte('devanture', 'Je passe la porte d’un magasin.', [marche('moi', 222, { y: 234, s: .5 })]),
    carte('magasin', 'Dans le magasin. La vendeuse me montre une direction.', [lui('vendeuse', { x: 330, regard: 1, air: 'content', loin: { m: [96, -112], coude: 1, main: 'un', angle: -4 } }), moi({ x: 112, air: 'content' })], { vendeuse: { x: 340 } }),
    carte('palier', 'Je suis devant la porte de Léa. Elle est fermée.', [LEA(), pied('moi', 150, { air: 'content' })]),
    carte('palier', 'La porte est ouverte. Léa me sourit et me parle.', [LEA({ ouverte: true }), pied('lea', 366, { regard: -1, air: 'ravi' }), pied('moi', 170, { air: 'ravi' })], { lea: { x: 340 } })
  ];

  /* ---- Le livre mouillé ---- */
  const LIVRE = [
    carte('salon', 'Samir me tend un livre bleu. Je souris.', [lui('samir', { air: 'content', loin: { la: [276, 236], coude: 1 } }), moi({ air: 'content', loin: { m: [78, -80], coude: 1, main: 'tendue' } }), pose('livreFerme', 254, 224, { s: 1.15 }), avec('samir', 282, 238, 190, { pouce: 1 })]),
    carte('calme', 'Je lis le livre à une table. Un verre plein est juste à côté.', [moi({ x: 176, air: 'content', tete: 6, yeux: [1, 3], loin: { la: [238, 262], coude: 1 } }), TABLE, pose('livre', 232, 284, { s: 1.3 }), pose('verre', 330, 296, { s: 1.3 })]),
    carte('calme', 'Le verre est couché. Il y a de l’eau sur le livre. J’ai l’air surpris.', [moi({ x: 150, air: 'surpris', yeux: [2, 3] }), TABLE, pose('flaque', 268, 298, { s: 1.4 }), pose('livre', 236, 284, { s: 1.3, mouille: true }), pose('verre', 356, 286, { a: -90, s: 1.3, vide: true })]),
    carte('salon', 'Je montre le livre mouillé à Samir. Je lui parle.', [lui('samir', { x: 372, air: 'surpris' }), moi({ air: 'gene', loin: { la: [206, 250], coude: 1 } }), pose('livre', 238, 238, { s: 1.1, mouille: true }), avec('moi', 200, 250)], { moi: { x: 160, max: 330 } }),
    carte('salon', 'Samir a le livre mouillé dans les mains. Il a l’air triste.', [lui('samir', { x: 344, air: 'triste', tete: 8, yeux: [1, 3], loin: { la: [272, 256], coude: 1 } }), pose('livre', 246, 246, { s: 1.1, mouille: true }), avec('samir', 280, 256, 190, { pouce: 1 }), moi({ x: 92, air: 'gene' })]),
    carte('salon', 'Samir passe un sèche-cheveux sur le livre. Je tourne les pages. On sourit.', [lui('samir', { x: 372, air: 'content', loin: { la: [306, 222], coude: 1 } }), moi({ x: 112, air: 'content', loin: { la: [186, 276], coude: 1 } }), TABLE, pose('livre', 220, 284, { s: 1.3 }), pose('sechoir', 304, 206, { s: 1.1 }), avec('samir', 312, 222, 190, { pouce: 1 }), pose('souffle', 262, 218, { s: .7, retourne: true }), avec('moi', 180, 278, 10)])
  ];

  Dessins.ajouterCartes({ pain: PAIN, coupe: COUPE, parapluie: PARAPLUIE, cles: CLES, amis: AMIS, cafe: CAFE, dents: DENTS, arret: ARRET, biscuits: BISCUITS, casque: CASQUE, rendezvous: RENDEZVOUS, plat: PLAT, chemin: CHEMIN, livre: LIVRE });
})();
