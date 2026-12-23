/* dessins-3.js — les images du thème 3 : Demander, attendre. */
(function () {
  'use strict';

  const { moi, lui, geste, avecBulle, pied, pose, avec, image } = Dessins.outils;

  /* ---- 9. À la boulangerie ---- */
  const vendeuse = o => ({ qui: 'vendeuse', x: 430, y: 244, s: .62, regard: -1, air: 'content', ...o });
  const pain = (alt, gens, o, bulles, vend) => image('boulangerie', alt, [vendeuse(vend), pose('comptoir', 426, 220), pose('baguettes', 400, 208), ...gens, o], bulles);
  const FILE = d => [pied('dame', 302, d), pied('client', 232), pied('cliente', 162)];
  const S9 = {
    situation: pain('Une boulangerie. Trois personnes attendent devant le comptoir. Je suis à l’entrée.', FILE(), pied('moi', 50)),
    gestes: {
      A: { plan: [pose('silhouette', 164, 96, { s: .38, droit: true }), pose('silhouette', 112, 96, { s: .38, droit: true }), { qui: 'moi', x: 48, y: 96, s: .38, jambes: 'debout' }] },
      B: avecBulle({ air: 'parle' }, { taille: 21, max: 90 }),
      C: { plan: [{ qui: 'moi', x: 60, y: 98, s: .38, jambes: 'marche', pres: 'marche' }, pose('comptoir', 158, 84, { s: .6 }), pose('baguettes', 146, 78, { s: .7 })] },
      D: { plan: [{ qui: 'moi', x: 52, y: 196, s: .74, air: 'crie', pres: 'crie' }], bulles: { moi: { x: 147, y: 12, cote: true, crie: true, taille: 17, max: 74 } } }
    },
    suites: {
      A: pain('Je suis devant le comptoir. La vendeuse me sourit. Quelqu’un attend derrière moi.', [pied('client', 128)], pied('moi', 286, { air: 'content' }), { vendeuse: { x: 400 } }, { air: 'ravi' }),
      B: pain('Je parle à la dernière personne de la file. Elle tourne la tête vers moi.', [pied('dame', 324), pied('client', 262), pied('cliente', 192, { tourne: true, air: 'content' })], pied('moi', 76, { air: 'content' }), { moi: { x: 110, max: 150 }, cliente: { x: 232 } }),
      C: pain('Je suis au comptoir. Trois personnes sont derrière moi. Une dame me parle, l’air fâché.', [pied('dame', 216, { air: 'fache' }), pied('client', 142), pied('cliente', 70)], pied('moi', 300), { dame: { x: 180 } }, { air: 'gene' }),
      D: pain('Je crie au bout de la file. La vendeuse donne du pain à une dame. Les gens se retournent.', [pied('dame', 302, { loin: { la: [350, 186], coude: 1 } }), pied('client', 232, { tourne: true, air: 'surpris' }), pied('cliente', 162, { tourne: true, air: 'surpris' }), pose('baguette', 356, 184, { a: -50 })], pied('moi', 56, { air: 'crie', pres: 'crie' }), { moi: { crie: true, x: 100 } }, { air: 'surpris' })
    },
    si: {
      gestes: { A: { plan: [{ qui: 'moi', x: 46, y: 98, s: .38, jambes: 'debout' }, pose('comptoir', 164, 84, { s: .6 }), pose('baguettes', 152, 78, { s: .7 })] } },
      situation: pain('La boulangerie est vide. La vendeuse est au comptoir. Je suis à l’entrée.', [], pied('moi', 50)),
      suites: {
        A: pain('Je reste loin du comptoir. Il n’y a personne devant moi.', [], pied('moi', 120)),
        B: pain('Je parle à la vendeuse. Elle me répond et sourit.', [], pied('moi', 150, { air: 'content' }), { moi: { x: 160 }, vendeuse: { x: 400 } }, { air: 'ravi' }),
        C: pain('Je suis au comptoir. La vendeuse me sourit.', [], pied('moi', 286, { air: 'content' }), { moi: { x: 220, max: 230 } }),
        D: pain('Je crie à l’entrée. La vendeuse a l’air surprise.', [], pied('moi', 100, { air: 'crie', pres: 'crie' }), { moi: { crie: true, x: 130 } }, { air: 'surpris' })
      }
    }
  };

  /* ---- 10. Je ne trouve pas le lait ---- */
  const range = o => lui('vendeur', { x: 352, regard: 1, loin: { m: [70, -150], coude: 1 }, ...o });
  const boite = pose('paquet', 432, 188);
  const trio = (alt, m, v, c, bulles) => image('magasin', alt,
    [{ qui: 'vendeur', x: 398, y: 350, s: .84, regard: -1, air: 'parle', ...v }, { qui: 'cliente', x: 268, y: 350, s: .84, air: 'content', ...c }, { qui: 'moi', x: 84, y: 350, s: .84, ...m }], bulles);
  const S10 = {
    situation: image('magasin', 'Un magasin. Un vendeur range des paquets dans un rayon. Je suis derrière lui.', [range(), boite, moi({ x: 116, air: 'inquiet' })]),
    gestes: {
      A: avecBulle({ air: 'parle' }, { taille: 21, max: 100 }),
      B: { plan: [pose('panneauLait', 146, 40, { s: .72, vide: true }), { qui: 'moi', x: 66, y: 196, s: .74, tete: -6, yeux: [2, -2], pres: 'joue' }] },
      C: { plan: [pose('silhouette', 146, 196, { s: .74 }), { qui: 'moi', x: 48, y: 196, s: .74, loin: { la: [112, 130], coude: 1 } }] },
      D: { plan: [pose('silhouette', 146, 196, { s: .74 }), { qui: 'moi', x: 54, y: 196, s: .74 }] }
    },
    suites: {
      A: image('magasin', 'Le vendeur se tourne vers moi et montre des bouteilles de lait.', [pose('laits', 420, 226, { s: 1.2 }), lui('vendeur', { x: 330, air: 'content', pres: { la: [388, 218], coude: 1, main: 'tendue' } }), moi({ x: 100, air: 'content' })], { moi: { x: 118, max: 200 }, vendeur: { x: 350 } }),
      B: image('magasin', 'Je regarde un panneau, en haut du rayon. Il y a une bouteille de lait dessus.', [pose('panneauLait', 330, 84, { s: 1.25 }), moi({ x: 176, air: 'content', tete: -6, yeux: [2, -2] })]),
      C: image('magasin', 'Je tiens la manche du vendeur. Il se retourne, l’air surpris.', [lui('vendeur', { x: 318, air: 'surpris', penche: -5 }), moi({ x: 184, loin: { la: [272, 258], coude: 1 } }), avec('moi', 262, 258), pose('sursaut', 300, 78)]),
      D: image('magasin', 'Je suis à côté du vendeur. Il me tourne le dos et range des paquets.', [range({ x: 338 }), pose('paquet', 418, 188), moi({ x: 190, air: 'inquiet' })])
    },
    si: {
      situation: trio('Le vendeur parle avec une cliente. Je suis à côté.', {}, {}, {}),
      suites: {
        A: trio('Je parle. La cliente et le vendeur se tournent vers moi, l’air surpris.', { air: 'parle' }, { air: 'surpris' }, { air: 'surpris', tourne: true }, { moi: { x: 120 } }),
        B: trio('Je regarde les rayons. Le vendeur parle avec la cliente.', { air: 'neutre', regard: -1, yeux: [1, -2], tete: -5 }, {}, {}),
        C: image('magasin', 'Je tiens la manche du vendeur. La cliente et lui ont l’air surpris.', [lui('cliente', { x: 408, y: 350, s: .84, air: 'surpris' }), { qui: 'vendeur', x: 262, y: 350, s: .84, regard: -1, air: 'surpris' }, { qui: 'moi', x: 136, y: 350, s: .84, loin: { la: [218, 280], coude: 1 } }, avec('moi', 208, 280, 0, { s: .84 })]),
        D: trio('J’attends, un peu plus loin. Le vendeur parle avec la cliente.', { air: 'content' }, {}, {})
      }
    }
  };

  /* ---- 11. Maman est au téléphone ---- */
  const appel = o => lui('proche', { x: 366, air: 'parle', pres: 'appel', ...o });
  const fumee = k => [pose('casserole', 238, 178), pose('fumee', 238, 146, { s: k })];
  const S11 = {
    situation: image('cuisine', '{Maman} parle au téléphone. Je suis devant [elle|lui].', [appel(), moi({ air: 'content' })]),
    gestes: {
      A: geste({}),
      B: geste({ x: 88, air: 'content', loin: { m: [62, -140], coude: 1, main: 'ouverte', angle: -84, pouce: -1 } }),
      C: { plan: [pose('silhouette', 152, 196, { s: .74, retourne: true }), { qui: 'moi', x: 44, y: 196, s: .74, loin: { la: [104, 96], coude: 1 } }, pose('telephone', 114, 92, { s: 1.05 })] },
      D: avecBulle({ x: 44, air: 'parle' }, { x: 148, taille: 20, max: 84 })
    },
    suites: {
      A: image('cuisine', '{Maman} a baissé son téléphone. [Elle|Il] me regarde et sourit.', [lui('proche', { air: 'ravi', loin: { m: [44, -70], coude: -1, devant: true } }), pose('telephone', 300, 262), moi({ air: 'ravi' })], { proche: { x: 330 } }),
      B: image('cuisine', '{Maman} a le téléphone à l’oreille. [Elle|Il] lève un doigt et me sourit.', [appel({ air: 'content', loin: 'un' }), moi({ x: 112, air: 'content', loin: 'salut' })]),
      C: image('cuisine', 'J’ai le téléphone dans la main. {Maman} a l’air fâché.', [lui('proche', { x: 368, air: 'fache', loin: { m: [70, -90], coude: 1, main: 'ouverte', angle: -10 } }), moi({ x: 130, air: 'gene', pres: 'telephone' })]),
      D: image('cuisine', 'Je parle. {Maman} a le téléphone à l’oreille et une main sur l’autre oreille.', [appel({ air: 'mal', loin: 'oreille' }), moi({ air: 'parle', loin: { m: [80, -100], coude: 1, main: 'ouverte', angle: -30 } }), pose('bruit', 268, 160, { retourne: true })], { moi: { x: 140 } })
    },
    si: {
      situation: image('cuisine', 'De la fumée sort d’une casserole. {Maman} parle au téléphone et regarde ailleurs.', [...fumee(1), appel({ x: 392, regard: 1, air: 'parle' }), moi({ x: 100, air: 'surpris' })]),
      suites: {
        A: image('cuisine', 'J’attends. Il y a plus de fumée. {Maman} parle au téléphone.', [...fumee(1.35), appel({ x: 392, regard: 1 }), moi({ x: 100, air: 'inquiet' })]),
        B: image('cuisine', 'Je fais un signe. Il y a plus de fumée. {Maman} me répond d’un signe.', [...fumee(1.35), appel({ x: 392, air: 'content', loin: 'un' }), moi({ x: 88, air: 'inquiet', loin: 'salut' })]),
        C: image('cuisine', 'J’ai le téléphone dans la main. Il y a plus de fumée.', [...fumee(1.35), lui('proche', { x: 392, air: 'fache' }), moi({ x: 100, air: 'inquiet', pres: 'telephone' })]),
        D: image('cuisine', 'Je montre la fumée. {Maman} se tourne vers la casserole.', [...fumee(1), lui('proche', { x: 392, air: 'surpris' }), moi({ x: 96, air: 'parle', loin: 'tendu' })], { moi: { x: 150 } })
      }
    }
  };

  /* ---- 12. Je n'ai pas compris ---- */
  /* Du papier avec un rond à découper, des ciseaux et de la colle. */
  const TABLE12 = pose('table', 240, 296, { l: 560 }), ROND = pose('aDecouper', 238, 266), COLLE = pose('colle', 176, 266, { s: .9 });
  const etabli = [TABLE12, ROND, COLLE, pose('ciseaux', 308, 288)];
  const martin = o => lui('martin', { x: 364, ...o });
  const explique = [martin({ air: 'parle', loin: { la: [292, 262], coude: 1, main: 'tendue' } }), moi({ air: 'inquiet' })];
  const S12 = {
    situation: image('atelier', 'Un atelier d’arts plastiques. Monsieur Martin me parle et montre un papier à découper.', [...explique, ...etabli], { moi: { x: 128, taille: 30 } }),
    gestes: {
      A: avecBulle({ air: 'parle' }, { taille: 21, max: 90 }),
      B: avecBulle({ x: 44, air: 'parle', loin: { m: [60, -80], coude: 1, main: 'tendue' } }, { x: 150, y: 14, taille: 19, max: 84 }),
      C: { plan: [{ qui: 'moi', x: 104, y: 98, s: .39, jambes: 'marche', pres: 'marche', regard: -1 }] },
      D: avecBulle({ air: 'content' }, { taille: 21 })
    },
    suites: {
      A: image('atelier', 'Monsieur Martin me parle, une main ouverte. J’écoute.', [martin({ air: 'content', loin: { m: [76, -96], coude: 1, main: 'ouverte', angle: -30 } }), moi({ x: 112, air: 'content' }), ...etabli], { moi: { x: 122, max: 170 }, martin: { x: 376 } }),
      B: image('atelier', 'Monsieur Martin découpe le papier avec des ciseaux. Je regarde.', [martin({ x: 366, air: 'content', yeux: [2, 2], loin: { la: [288, 256], coude: 1 } }), moi({ x: 112, air: 'content', yeux: [2, 2] }), TABLE12, pose('aDecouper', 206, 266), pose('ciseaux', 262, 256), avec('martin', 286, 256, 184, { pouce: 1 })]),
      C: image('atelier', 'Je m’éloigne. Monsieur Martin est seul devant la table, l’air surpris.', [pied('moi', 58, { s: .56, regard: -1, jambes: 'marche', pres: 'marche' }), martin({ air: 'surpris' }), ...etabli], { martin: { x: 330 } }),
      D: image('atelier', 'Monsieur Martin s’en va. Je suis devant le papier et les ciseaux, l’air inquiet.', [pied('martin', 424, { s: .56, jambes: 'marche', pres: 'marche', air: 'content' }), moi({ x: 122, air: 'inquiet', pres: 'joue' }), ...etabli], { moi: { taille: 30, x: 150 } })
    },
    si: {
      situation: image('atelier', 'Monsieur Martin me parle. Il y a trois bulles à côté de lui.', [...explique, ...etabli, pose('message', 228, 66, { s: .8 }), pose('message', 262, 106, { s: .8 }), pose('message', 228, 146, { s: .8 })], { moi: { x: 118, taille: 30 } })
    }
  };

  Dessins.ajouter({ 9: S9, 10: S10, 11: S11, 12: S12 }, {
    9: { B: 'La queue ?', D: 'Une baguette !' }, '9si': { B: 'C’est à moi ?' }, 10: { A: 'Le lait ?' }, 11: { D: 'Tu sais quoi ?' }, 12: { A: 'Répéter ?', B: 'Me montrer ?', D: 'Oui, oui.' }
  });
})();
