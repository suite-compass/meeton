/* dessins-4.js — les images du thème 4 : Parler ensemble. */
(function () {
  'use strict';

  const { moi, lui, geste, avecBulle, pied, pose, avec, image } = Dessins.outils;

  /* ---- 13. Je parle des trains ---- */
  const samir = o => lui('samir', o);
  const train = (x, y, s = 1) => pose('bulleTrain', x, y, { s });
  const curieux = o => samir({ air: 'ravi', penche: 4, ...o });
  const S13 = {
    situation: image('parc', 'Je parle à Samir. Il y a un train dans ma bulle. Samir regarde sa montre, la bouche ouverte.', [samir({ air: 'fatigue', pres: 'montre' }), moi({ air: 'parle' }), train(196, 70)]),
    gestes: {
      A: avecBulle({ air: 'parle' }, { taille: 22 }),
      B: avecBulle({ air: 'parle' }, { taille: 21 }),
      C: { plan: [{ qui: 'moi', x: 56, y: 196, s: .74, air: 'crie', pres: 'crie' }, train(148, 48, .92)] },
      D: { plan: [{ qui: 'moi', x: 50, y: 196, s: .74, air: 'parle' }, train(122, 46, .52), train(166, 74, .52), train(126, 106, .52)] }
    },
    suites: {
      A: image('parc', 'Samir me parle et sourit. Je l’écoute.', [samir({ air: 'content', loin: { m: [76, -96], coude: 1, main: 'ouverte', angle: -30 } }), moi({ air: 'content' })], { moi: { x: 118, max: 170 }, samir: { x: 372 } }),
      B: image('parc', 'Je parle à Samir. Il me répond et il sourit, les yeux un peu fermés.', [samir({ air: 'content' }), moi({ air: 'content' })], { moi: { x: 118, max: 170 }, samir: { x: 372, max: 160 } }),
      C: image('parc', 'Je parle très fort. Samir se penche en arrière, une main sur l’oreille.', [samir({ x: 372, air: 'mal', penche: -9, loin: 'oreille' }), moi({ x: 128, air: 'crie', pres: 'crie' })], { moi: { x: 170, crie: true } }),
      D: image('parc', 'Je parle encore. Il y a trois trains dans mes bulles. Samir regarde ailleurs.', [samir({ x: 380, regard: 1, air: 'fatigue' }), moi({ x: 100, air: 'parle' }), train(176, 54, .62), train(258, 82, .62), train(214, 134, .62)])
    },
    si: {
      situation: image('parc', 'Je parle des trains à Samir. Il se penche vers moi avec un grand sourire.', [curieux(), moi({ air: 'content' })], { samir: { x: 310, max: 240 } }),
      suites: {
        A: image('parc', 'Samir me parle avec un grand sourire.', [curieux({ x: 366 }), moi({ air: 'content' })], { moi: { x: 118, max: 170 }, samir: { x: 372, max: 170 } }),
        B: image('parc', 'Samir me répond avec un grand sourire.', [curieux({ x: 366 }), moi({ air: 'content' })], { moi: { x: 118, max: 170 }, samir: { x: 372, max: 170 } }),
        D: image('parc', 'Je parle des trains. Samir se penche vers moi avec un grand sourire.', [curieux({ x: 374 }), moi({ x: 100, air: 'parle' }), train(176, 54, .62), train(258, 82, .62), train(214, 134, .62)])
      }
    }
  };

  /* ---- 14. « Il pleut des cordes » ---- */
  const corde = [pose('table', 236, 292, { l: 170 }), pose('corde', 236, 288)];
  const parapluie = o => moi({ air: 'content', loin: { la: [200, 226], coude: 1 }, ...o });
  const S14 = {
    situation: image('fenetrePluie', 'Il pleut beaucoup derrière la fenêtre. Samir montre la pluie et me parle.', [samir({ air: 'parle', loin: { m: [66, -150], coude: 1, main: 'tendue' } }), moi({})], { samir: { x: 330, max: 260 } }),
    gestes: {
      A: { plan: [{ qui: 'moi', x: 78, y: 196, s: .74, air: 'content', loin: { la: [146, 108], coude: 1 } }, pose('parapluie', 146, 108), avec('moi', 143, 108, 0, { s: .74 })] },
      B: avecBulle({ x: 44, air: 'parle' }, { x: 149, y: 14, taille: 19, max: 84 }),
      C: avecBulle({ x: 44, air: 'fache' }, { x: 148, taille: 20 }),
      D: { plan: [{ qui: 'moi', x: 66, y: 196, s: .74, baisse: 4, yeux: [2, 4], loin: { la: [132, 128], coude: 1 } }, pose('carton', 146, 146)] }
    },
    suites: {
      A: image('fenetrePluie', 'Il pleut derrière la fenêtre. J’ai un parapluie à la main. Samir sourit.', [samir({ air: 'content' }), parapluie(), pose('parapluie', 202, 226), avec('moi', 198, 226)]),
      B: image('fenetrePluie', 'Je parle à Samir. Il me répond et montre la pluie.', [samir({ air: 'content', loin: { m: [66, -150], coude: 1, main: 'tendue' } }), moi({ air: 'content' })], { moi: { x: 118, max: 160 }, samir: { x: 372, max: 170 } }),
      C: image('fenetrePluie', 'Je parle, les sourcils froncés. Samir a l’air surpris.', [samir({ air: 'surpris', penche: -4 }), moi({ air: 'fache' })], { moi: { x: 140 } }),
      D: image('fenetrePluie', 'Je cherche dans un carton vide. Samir me parle.', [samir({ x: 378, air: 'content', loin: { m: [70, -100], coude: 1, main: 'ouverte', angle: -30 } }), moi({ x: 116, baisse: 4, yeux: [2, 4], loin: { la: [204, 272], coude: 1 } }), pose('carton', 224, 302, { s: 1.35 })], { samir: { x: 350 } })
    },
    si: {
      gestes: {
        C: avecBulle({ x: 44, air: 'parle' }, { x: 149, y: 14, taille: 19, max: 84 }),
        D: { plan: [{ qui: 'moi', x: 58, y: 196, s: .74, air: 'content', loin: { la: [120, 104], coude: 1 } }, pose('corde', 146, 112), avec('moi', 118, 104, 0, { s: .74 })] }
      },
      situation: image('fenetreSoleil', 'Il fait beau. Il y a une corde sur la table. Samir me parle et tend la main.', [samir({ x: 384, air: 'parle', loin: 'tendu' }), moi({ x: 106 }), ...corde], { samir: { x: 340, max: 260 } }),
      suites: {
        A: image('fenetreSoleil', 'J’ai un parapluie à la main. La corde est sur la table. Samir a l’air surpris.', [samir({ x: 390, air: 'surpris' }), moi({ x: 92, loin: { la: [158, 210], coude: 1 } }), ...corde, pose('parapluie', 160, 210, { s: .9 }), avec('moi', 156, 210)]),
        B: image('fenetreSoleil', 'Je parle à Samir. Il montre la corde sur la table.', [samir({ x: 384, air: 'content', loin: { la: [292, 238], coude: 1, main: 'tendue' } }), moi({ x: 106, air: 'content' }), ...corde], { moi: { x: 116, max: 160 }, samir: { x: 372 } }),
        C: image('fenetreSoleil', 'Je parle, les sourcils froncés. Samir a l’air surpris. La corde est sur la table.', [samir({ x: 390, air: 'surpris', penche: -4 }), moi({ x: 106, air: 'fache' }), ...corde], { moi: { x: 130 } }),
        D: image('fenetreSoleil', 'Je donne la corde à Samir. Il sourit.', [samir({ x: 372, air: 'ravi', loin: { la: [274, 226], coude: 1 } }), moi({ x: 112, air: 'content', loin: { la: [212, 226], coude: 1 } }), pose('corde', 243, 236), avec('moi', 210, 226), avec('samir', 276, 226, 180, { pouce: 1 })], { samir: { x: 350 } })
      }
    }
  };

  /* ---- 15. Un cadeau que je n'aime pas ---- */
  const tient = (x, y) => [pose('pull', x, y)];
  const offre = o => [lui('diallo', { x: 366, air: 'content', loin: { la: [284, 236], coude: 1 }, ...o }), pose('pull', 252, 236), avec('diallo', 286, 238, 180, { pouce: 1 })];
  const recois = (o, d) => [lui('diallo', { x: 372, ...d }), moi({ x: 116, pres: { la: [150, 250], coude: 1 }, loin: { la: [188, 246], coude: 1 }, ...o }), ...tient(186, 244), avec('moi', 152, 252), avec('moi', 220, 246, 180, { pouce: 1 })];
  const S15 = {
    situation: image('palier', 'Madame Diallo me tend un pull et sourit. J’ai l’air gêné.', [...offre(), moi({ x: 112, air: 'gene' })]),
    gestes: {
      A: avecBulle({ air: 'content' }, { taille: 21 }),
      B: avecBulle({ air: 'content' }, { taille: 20, max: 92, x: 142, y: 14 }),
      C: avecBulle({ air: 'fache' }, { taille: 21, max: 90 }),
      D: { plan: [{ qui: 'moi', x: 62, y: 98, s: .39, jambes: 'marche', pres: 'marche', regard: -1 }, pose('pull', 148, 84, { s: .9 })] }
    },
    suites: {
      A: image('palier', 'J’ai le pull dans les mains. Madame Diallo a un grand sourire.', recois({ air: 'content' }, { air: 'ravi' }), { moi: { x: 130, max: 190 } }),
      B: image('palier', 'J’ai le pull dans les mains. Madame Diallo et moi, on se sourit.', recois({ air: 'content' }, { air: 'content' }), { moi: { x: 128, max: 215 }, diallo: { x: 388, max: 150 } }),
      C: image('palier', 'Je parle. Madame Diallo a le pull dans les mains. Elle a l’air triste.', [...offre({ air: 'triste' }), moi({ x: 106, air: 'fache' })], { moi: { x: 130 } }),
      D: image('palier', 'Je m’éloigne. Madame Diallo a le pull dans les mains. Elle a l’air triste.', [pied('moi', 72, { regard: -1, jambes: 'marche', pres: 'marche' }), ...offre({ air: 'triste' })])
    },
    si: {
      situation: image('palier', 'Madame Diallo me tend un pull et me pose une question.', [...offre({ air: 'parle' }), moi({ x: 112, air: 'gene' })], { diallo: { x: 330, max: 260 } }),
      suites: {
        A: image('palier', 'J’ai le pull dans les mains. Madame Diallo pense à un autre pull.', recois({ air: 'gene' }, { air: 'ravi' }), { diallo: { x: 340, max: 230 } })
      }
    }
  };

  /* ---- 16. Ils parlent déjà ---- */
  const trois = (alt, m, s, l, reste = [], bulles) => image('parc', alt,
    [{ qui: 'samir', x: 268, y: 350, s: .84, ...s }, { qui: 'lea', x: 404, y: 350, s: .84, regard: -1, ...l }, ...(m ? [{ qui: 'moi', x: 84, y: 350, s: .84, ...m }] : []), ...reste], bulles);
  const parlent = [pose('message', 356, 84, { s: 1.1 })];
  const bas = [{ air: 'neutre', penche: 7, tete: 4 }, { x: 384, air: 'parle', penche: 7, tete: 4 }];
  const ecoutent = [{ regard: -1, air: 'content' }, { air: 'content' }];
  const S16 = {
    situation: trois('Léa et Samir se parlent. Je suis à côté.', {}, { air: 'content' }, { air: 'parle' }, parlent),
    gestes: {
      A: { plan: [{ qui: 'moi', x: 56, y: 98, s: .39, jambes: 'debout' }, pose('silhouette', 124, 98, { s: .36, droit: true }), pose('silhouette', 172, 98, { s: .36, droit: true, retourne: true })] },
      B: avecBulle({ air: 'parle' }, { taille: 20, max: 92 }),
      C: { plan: [pose('silhouette', 36, 98, { s: .36, droit: true }), pose('silhouette', 168, 98, { s: .36, droit: true, retourne: true }), { qui: 'moi', x: 100, y: 98, s: .39, jambes: 'debout', air: 'parle' }] },
      D: { plan: [pose('silhouette', 142, 72, { s: .24, droit: true }), pose('silhouette', 176, 72, { s: .24, droit: true, retourne: true }), { qui: 'moi', x: 42, y: 98, s: .39, jambes: 'debout' }] }
    },
    suites: {
      A: trois('Je parle. Léa et Samir se tournent vers moi et sourient.', { air: 'parle' }, ...ecoutent, [], { moi: { x: 120 } }),
      B: trois('Léa et Samir se tournent vers moi et sourient.', { air: 'content' }, { regard: -1, air: 'content', loin: { m: [78, -100], coude: 1, main: 'ouverte', angle: -30 } }, { air: 'content' }, [], { moi: { x: 104, max: 160 }, samir: { x: 292 } }),
      C: image('parc', 'Je suis entre Samir et Léa et je parle. Léa a l’air gênée.', [{ qui: 'samir', x: 92, y: 350, s: .84, air: 'surpris' }, { qui: 'lea', x: 404, y: 350, s: .84, regard: -1, air: 'gene' }, { qui: 'moi', x: 240, y: 350, s: .84, regard: -1, air: 'parle' }], { moi: { x: 200 }, lea: { x: 390, max: 150 } }),
      D: image('parc', 'Je suis loin, au fond. Léa et Samir se tournent vers moi, l’air surpris.', [pied('moi', 70, { s: .46, y: 226 }), { qui: 'samir', x: 262, regard: -1, air: 'surpris' }, { qui: 'lea', x: 400, regard: -1, air: 'surpris' }], { samir: { x: 262 } })
    },
    si: {
      situation: trois('Léa et Samir sont penchés l’un vers l’autre. Ils parlent tout bas. Je suis à côté.', {}, ...bas, [pose('message', 330, 100, { s: .6 })]),
      suites: {
        A: trois('Léa me répond et sourit.', { air: 'content' }, ...ecoutent, [], { lea: { x: 372 } }),
        B: trois('Léa me répond et sourit.', { air: 'content' }, ...ecoutent, [], { moi: { x: 104, max: 160 }, lea: { x: 380 } })
      }
    }
  };

  /* ---- 25. Parler avec une personne inconnue ---- */
  const parler = (qui, nom) => {
    const a2 = (alt, o, m, b) => image('hopital', alt, [lui(qui, { x: 366, ...o }), moi({ x: 116, ...m })], b);
    const deux = (l, d) => ({ moi: { x: 128, max: l }, [qui]: { x: 376, max: d } });
    const amie = qui === 'lea';
    const prive = amie ? { air: 'content', pres: 'telephone' } : { air: 'gene', penche: -4 };
    const vu = amie ? `Je parle à ${nom}. Elle sourit.` : `Je parle à ${nom}. Elle a l’air gênée.`;
    return {
      situation: a2(`Le couloir d’un hôpital. Je suis devant ${nom}.`, { air: 'content' }, { air: 'content' }),
      suites: {
        A: a2(`Je parle à ${nom}. Elle me répond et sourit.`, { air: 'ravi' }, { air: 'content' }, deux(215, 150)),
        B: a2(`Je parle à ${nom}. Elle me répond et sourit.`, { air: 'ravi', loin: { m: [76, -96], coude: 1, main: 'ouverte', angle: -30 } }, { air: 'content' }, deux(190, 160)),
        C: a2(vu, prive, { air: 'parle' }, deux(190, 160)),
        D: a2(vu, prive, { air: 'parle' }, deux(190, 160))
      }
    };
  };
  const S25 = {
    ...parler('soignante', 'une personne en blouse'),
    gestes: {
      A: avecBulle({ x: 44, air: 'parle' }, { x: 149, y: 14, taille: 19, max: 84 }),
      B: avecBulle({ x: 44, air: 'content' }, { x: 149, y: 14, taille: 19, max: 84 }),
      C: { plan: [{ qui: 'moi', x: 50, y: 196, s: .74, air: 'parle' }, pose('bulleAdresse', 140, 56, { s: 1.05 })] },
      D: { plan: [{ qui: 'moi', x: 50, y: 196, s: .74, air: 'parle' }, pose('bulleNumero', 140, 56, { s: 1.05 })] }
    },
    si: parler('lea', 'Léa')
  };

  Dessins.ajouter({ 13: S13, 14: S14, 15: S15, 16: S16, 25: S25 }, {
    25: { A: 'Depuis quand ?', B: 'C’est bien, ici ?' },
    13: { A: 'Et toi ?', B: 'J’arrête ?' }, 14: { B: 'Ça veut dire quoi ?', C: 'Tu mens !' }, '14si': { C: 'Il ne pleut pas.' }, 15: { A: 'Merci !', B: 'Merci. Moi, c’est le bleu.', C: 'Il est moche.' }, 16: { B: 'Je peux venir ?' }
  });
})();
