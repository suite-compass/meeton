/* dessins-5.js — les images du thème 5 : Quand ça se passe mal. */
(function () {
  'use strict';

  const { moi, lui, geste, avecBulle, pied, pose, avec, image } = Dessins.outils;
  const samir = o => lui('samir', o);

  /* ---- 17. Le verre renversé ---- */
  const table = pose('table', 240, 290, { l: 330 });
  const couche = [table, pose('flaque', 268, 292), pose('verre', 226, 288, { a: -82, vide: true })];
  const essuie = [table, pose('flaque', 268, 292, { s: .7 }), pose('verre', 330, 288, { vide: true })];
  const maMain = { la: [212, 276], coude: 1 };
  const S17 = {
    situation: image('cuisine', 'Un verre est couché sur la table. Il y a de l’eau. Samir et moi, on a l’air surpris.', [samir({ air: 'surpris' }), moi({ air: 'surpris', loin: { la: [196, 254], coude: 1 } }), ...couche]),
    gestes: {
      A: { plan: [{ qui: 'moi', x: 66, y: 184, s: .7, air: 'parle', loin: { la: [128, 126], coude: 1 } }, pose('chiffon', 142, 132, { s: 1.1 }), avec('moi', 126, 124, 30, { s: .7 })], bulles: { moi: { x: 146, y: 12, cote: true, taille: 18 } } },
      B: avecBulle({ x: 44, air: 'parle' }, { x: 149, taille: 20, max: 84 }),
      C: avecBulle({ x: 44, air: 'gene', loin: { m: [92, -92], coude: 1, main: 'tendue' } }, { x: 148, y: 12, taille: 19 }),
      D: geste({ regard: -1, yeux: [1, -3], air: 'neutre' })
    },
    suites: {
      A: image('cuisine', 'J’essuie la table avec un chiffon. Samir sourit.', [samir({ air: 'content' }), moi({ x: 120, air: 'content', loin: maMain }), ...essuie, pose('chiffon', 230, 284), avec('moi', 212, 276, 30)], { moi: { x: 118 }, samir: { x: 360, max: 200 } }),
      B: image('cuisine', 'Samir et moi, on essuie la table, chacun avec un chiffon.', [samir({ air: 'content', loin: { la: [304, 276], coude: 1 } }), moi({ x: 120, air: 'content', loin: maMain }), table, pose('flaque', 262, 292, { s: .5 }), pose('chiffon', 230, 284), avec('moi', 212, 276, 30), pose('chiffon', 288, 284, { f: '#BFD9F2' }), avec('samir', 304, 276, 150, { pouce: 1 })], { moi: { x: 140, max: 230 } }),
      C: image('cuisine', 'Je montre Léa. Léa a l’air fâché. Samir la regarde.', [{ qui: 'samir', x: 252, y: 350, s: .84, air: 'surpris' }, { qui: 'lea', x: 402, y: 350, s: .84, regard: -1, air: 'fache' }, { qui: 'moi', x: 92, y: 350, s: .84, air: 'gene', loin: 'tendu' }, pose('table', 170, 306, { l: 260 }), pose('flaque', 190, 308, { s: .8 }), pose('verre', 156, 304, { a: -82, vide: true, s: .9 })], { moi: { x: 108 }, lea: { x: 384, max: 170 } }),
      D: image('cuisine', 'Je regarde ailleurs. L’eau coule de la table sur Samir. Il a l’air surpris.', [moi({ regard: -1, air: 'neutre', yeux: [1, -3] }), samir({ x: 372, air: 'surpris', baisse: 3, yeux: [2, 4], loin: 'ouvert' }), pose('table', 200, 280, { l: 260 }), pose('flaque', 268, 282), pose('verre', 214, 278, { a: -82, vide: true }), pose('gouttes', 336, 302, { s: 1.2 })])
    },
    si: {
      situation: image('cuisine', 'Un verre est couché sur la table. Il y a de l’eau. Samir regarde ailleurs.', [samir({ x: 366, regard: 1, air: 'neutre' }), moi({ air: 'surpris', loin: { la: [196, 254], coude: 1 } }), ...couche])
    }
  };

  /* ---- 18. Samir ne parle pas ---- */
  const morose = o => samir({ air: 'triste', tete: 6, baisse: 2, ...o });
  const boude = o => samir({ x: 372, regard: 1, air: 'triste', pres: 'croises', loin: 'croises', ...o });
  const banc = (a, b, alt) => image('parc', alt, [pose('banc', 240, 218), ...[a, b].map((p, i) => ({ y: 246, s: .72, x: i ? 292 : 186, jambes: 'assis', pres: 'genoux', ...p }))]);
  const S18 = {
    situation: image('parc', 'Samir ne parle pas. Il a la tête baissée. Je suis devant lui.', [morose(), moji()]),
    gestes: {
      A: avecBulle({ air: 'parle' }, {}),
      B: { plan: [pose('banc', 100, 84, { s: .6 }), { qui: 'moi', x: 74, y: 98, s: .4, jambes: 'assis', pres: 'genoux' }, pose('silhouette', 134, 98, { s: .4, retourne: true })] },
      C: avecBulle({ x: 44, air: 'ravi', loin: { m: [92, -92], coude: 1, main: 'tendue' } }, { x: 148, y: 12, taille: 19, max: 84 }),
      D: { plan: [{ qui: 'moi', x: 100, y: 98, s: .39, jambes: 'marche', pres: 'marche', regard: -1 }] }
    },
    suites: {
      A: image('parc', 'Samir me parle. Je l’écoute.', [samir({ air: 'triste' }), moi({ air: 'neutre' })], { moi: { x: 130 }, samir: { x: 360 } }),
      B: banc({ qui: 'moi' }, { qui: 'samir', regard: -1, air: 'neutre', tete: 5 }, 'Samir et moi, on est sur un banc, l’un à côté de l’autre.'),
      C: image('parc', 'Je montre Samir et je ris. Il se tourne de l’autre côté.', [morose({ x: 376, regard: 1 }), moi({ air: 'ravi', loin: 'tendu' })], { moi: { x: 140 } }),
      D: image('parc', 'Je m’éloigne. Samir est tout seul.', [pied('moi', 60, { s: .5, y: 230, regard: -1, jambes: 'marche', pres: 'marche' }), morose()], { samir: { x: 330 } })
    },
    si: {
      situation: image('parc', 'Samir a les bras croisés. Il me parle sans me regarder.', [boude(), moji()], { samir: { x: 340, max: 260 } }),
      suites: {
        A: image('parc', 'Je parle à Samir. Il a les bras croisés et regarde ailleurs.', [boude(), moi({ air: 'parle' })], { moi: { x: 140 } }),
        B: banc({ qui: 'moi' }, { qui: 'samir', regard: 1, air: 'triste', pres: 'croises', loin: 'croises' }, 'On est sur un banc. Samir a les bras croisés et regarde ailleurs.'),
        D: image('parc', 'Je m’éloigne. Samir est assis sur un banc, au calme.', [pied('moi', 60, { s: .5, y: 230, regard: -1, jambes: 'marche', pres: 'marche' }), pose('banc', 318, 218), { qui: 'samir', x: 318, y: 246, s: .72, regard: -1, jambes: 'assis', pres: 'genoux', air: 'neutre' }])
      }
    }
  };
  function moji() { return moi({ air: 'inquiet' }); }

  /* ---- 19. On se moque de moi ---- */
  const frappe = qui => image('trottoir', 'J’ai l’air fâché. L’autre personne se tient le bras.', [lui(qui, { x: 372, air: 'mal', pres: { m: [30, -78], coude: 1, dessus: true, angle: -20 }, loin: { m: [44, -40], coude: -1 } }), moi({ x: 112, air: 'triste' })]);
  const rit = (qui, nom) => image('trottoir', `${nom} me montre et rit. J’ai l’air triste.`, [lui(qui, { air: 'ravi', loin: 'tendu' }), moi({ air: 'triste' })], { [qui]: { x: 344 } });
  const S19 = {
    situation: rit('quelquun', 'Quelqu’un'),
    gestes: {
      A: avecBulle({ x: 48, air: 'fache', loin: 'stop' }, { x: 152, y: 14, taille: 20 }),
      B: { plan: [pose('silhouette', 160, 196, { s: .72, retourne: true }), { qui: 'moi', x: 44, y: 196, s: .74, air: 'parle' }, pose('message', 104, 30, { s: .85 })] },
      C: geste({ x: 74, air: 'fache', loin: { m: [106, -112], coude: 1 } }),
      D: geste({ air: 'triste', pres: 'chut' })
    },
    suites: {
      A: image('trottoir', 'Je m’éloigne. La personne ne rit plus.', [pied('moi', 90, { regard: -1, jambes: 'marche', pres: 'marche' }), lui('quelquun', { x: 376, air: 'gene' })], { moi: { x: 110 } }),
      B: image('salon', 'Je parle à {Maman}. [Elle|Il] m’écoute.', [lui('proche', { air: 'neutre', tete: 4 }), moi({ air: 'parle' }), pose('message', 196, 78)]),
      C: frappe('quelquun'),
      D: image('piece', 'Il n’y a personne avec moi. J’ai l’air triste.', [{ qui: 'moi', x: 330, regard: -1, air: 'triste', tete: 6 }])
    },
    si: {
      situation: rit('samir', 'Samir'),
      suites: {
        A: image('trottoir', 'Samir ne rit plus. Il a l’air gêné.', [samir({ air: 'gene', loin: 'coeur' }), moi({ air: 'neutre', loin: 'stop' })], { moi: { x: 120 }, samir: { x: 360 } }),
        B: image('salon', '{Maman} est à côté de moi. Samir me parle, l’air gêné.', [{ qui: 'proche', x: 74, y: 350, s: .84, air: 'content' }, { qui: 'moi', x: 206, y: 350, s: .84, air: 'neutre' }, { qui: 'samir', x: 392, y: 350, s: .84, regard: -1, air: 'gene' }], { samir: { x: 376 } }),
        C: frappe('samir')
      }
    }
  };

  /* ---- 20. On n'est pas d'accord ---- */
  const chez = decor => {
    const sur = (o, p) => [pose('canape', 240, 236), { qui: 'moi', x: 168, y: 246, s: .72, jambes: 'assis', pres: 'genoux', ...o }, { qui: 'samir', x: 300, y: 246, s: .72, regard: 1, jambes: 'assis', pres: 'genoux', ...p }, pose('bras', 74, 236), pose('bras', 406, 236)];
    return {
      situation: image(decor, 'Il y a un film dans la bulle de Samir et un jeu dans la mienne.', [samir({ air: 'content' }), moi({ air: 'content' }), pose('bulleJeu', 184, 66), pose('bulleFilm', 300, 66)]),
      suites: {
        A: image(decor, 'Samir et moi, on se sourit.', [samir({ air: 'ravi' }), moi({ air: 'content' })], { moi: { x: 128, max: 190 }, samir: { x: 372 } }),
        B: image(decor, 'On est sur le canapé. J’ai une manette, Samir a la télécommande. On sourit.', [...sur({ regard: -1, air: 'content', pres: { la: [150, 226], coude: 1 } }, { air: 'content', pres: { la: [326, 214], coude: 1 } }), pose('manette', 138, 222, { s: .8 }), avec('moi', 152, 226, 180, { s: .72 }), pose('telecommande', 336, 206), avec('samir', 330, 212, 0, { s: .72 })]),
        C: image(decor, 'J’ai la télécommande. Samir s’éloigne.', [moi({ x: 130, air: 'neutre', loin: { la: [208, 246], coude: 1 } }), pose('telecommande', 212, 236, { s: 1.3 }), avec('moi', 206, 246), pied('samir', 392, { regard: 1, jambes: 'marche', pres: 'marche', air: 'fache' })]),
        D: image(decor, 'Je parle, les sourcils froncés. Samir a l’air triste.', [samir({ x: 366, air: 'triste', tete: 6 }), moi({ air: 'fache' })], { moi: { x: 148, max: 260 } })
      }
    };
  };
  const S20 = {
    ...chez('salon'),
    gestes: {
      A: avecBulle({ x: 44, air: 'content' }, { x: 149, y: 14, taille: 19, max: 84 }),
      B: { plan: [{ qui: 'moi', x: 66, y: 98, s: .4, jambes: 'assis', pres: { la: [92, 78], coude: 1 }, air: 'content' }, pose('manette', 100, 76, { s: .7 }), pose('silhouette', 146, 98, { s: .4 })] },
      C: { plan: [pose('silhouette', 154, 196, { s: .74, retourne: true }), { qui: 'moi', x: 44, y: 196, s: .74, loin: { la: [104, 110], coude: 1 } }, pose('telecommande', 110, 98, { s: 1.4 }), avec('moi', 102, 110, 0, { s: .74 })] },
      D: avecBulle({ x: 44, air: 'fache' }, { x: 149, y: 14, taille: 19, max: 84 })
    },
    si: chez('piece')
  };

  Dessins.ajouter({ 17: S17, 18: S18, 19: S19, 20: S20 }, {
    17: { A: 'Pardon.', B: 'Tu peux m’aider ?', C: 'C’est Léa.' }, 18: { A: 'Ça va ?', C: 'Quelle tête !' }, 19: { A: 'Arrête.' }, 20: { A: 'Un film, puis un jeu ?', D: 'Plus mon ami.' }
  });
})();
