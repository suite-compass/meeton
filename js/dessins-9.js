/* dessins-9.js — les images des scènes de base (51 à 63).
   Voir dessins.js pour la façon de faire. Trois réponses : A, C et D. */
(function () {
  'use strict';

  const { moi, lui, geste, avecBulle, pied, pose, avec, image, mini, TABLE } = Dessins.outils;
  const marche = (x, o) => pied('moi', x, { jambes: 'marche', pres: 'marche', ...o });
  /* Je m'en vais, dans une vignette. */
  const PARTIR = { plan: [{ qui: 'moi', x: 104, y: 100, s: .39, jambes: 'marche', pres: 'marche', regard: -1 }] };
  const ombre = (x, o) => pose('silhouette', x, 196, { s: .74, retourne: true, ...o });
  const debout = (x, o) => pose('silhouette', x, 100, { s: .39, droit: true, retourne: true, ...o });
  const enPied = (x, o) => ({ qui: 'moi', x, y: 100, s: .39, jambes: 'debout', ...o });
  const crier = { air: 'crie', pres: 'crie' };

  /* ---- 51. Samir est trop loin ---- */
  const auBout = o => pied('samir', 300, { y: 180, s: .28, regard: -1, ...o });
  const S51 = {
    situation: image('longCouloir', 'Un long couloir. Samir est tout au bout. Il est petit, car il est loin.', [auBout(), moi({ x: 112 })]),
    gestes: {
      A: { plan: [debout(160), enPied(66, { jambes: 'marche', pres: 'marche' })] },
      C: { plan: [pose('silhouette', 172, 120, { s: .2, droit: true, retourne: true }), { qui: 'moi', x: 50, y: 196, s: .74, air: 'parle' }], bulles: { moi: { x: 136, y: 12, cote: true, taille: 20 } } },
      D: { plan: [{ qui: 'moi', x: 86, y: 196, s: .74, ...crier }, pose('bruit', 136, 52, { s: 1.3 })] }
    },
    suites: {
      A: image('longCouloir', 'Samir et moi, on est l’un en face de l’autre. On se parle.', [lui('samir', { air: 'content' }), moi({ air: 'content' })]),
      C: image('longCouloir', 'Je parle. Samir est tout au bout du couloir. Il ne comprend pas.', [auBout(), moi({ x: 112, air: 'parle' })], { samir: { x: 340, y: 14 } }),
      D: image('longCouloir', 'Je crie. Une dame se bouche les oreilles. Samir est au bout du couloir.', [auBout({ air: 'surpris' }), { qui: 'dame', x: 410, y: 350, s: .84, regard: -1, air: 'mal', pres: 'oreille', loin: 'oreille' }, moi({ x: 112, ...crier }), pose('bruit', 178, 130, { s: 1.4 })], { moi: { crie: true, x: 126 } })
    }
  };

  /* ---- 52. Ils parlent d'un film ---- */
  const trois = (alt, m, s, l, reste = [], bulles) => image('parc', alt,
    [{ qui: 'samir', x: 268, y: 350, s: .84, ...s }, { qui: 'lea', x: 404, y: 350, s: .84, regard: -1, ...l }, { qui: 'moi', x: 84, y: 350, s: .84, ...m }, ...reste], bulles);
  const FILM = pose('bulleFilm', 352, 72), TRAIN = pose('bulleTrain', 138, 72);
  const S52 = {
    situation: trois('Léa et Samir parlent d’un film. Je suis à côté. Je pense à un train.', {}, { air: 'content' }, { air: 'parle' }, [FILM, TRAIN]),
    gestes: {
      A: { plan: [enPied(44), pose('silhouette', 118, 100, { s: .37, droit: true }), pose('silhouette', 172, 100, { s: .37, droit: true, retourne: true })] },
      C: { plan: [{ qui: 'moi', x: 56, y: 196, s: .74, air: 'parle' }, pose('bulleTrain', 142, 48)] },
      D: { plan: [{ qui: 'moi', x: 56, y: 196, s: .74, air: 'crie' }, pose('bulleTrain', 142, 48), pose('bruit', 118, 106, { s: 1.1 })] }
    },
    suites: {
      A: trois('Je parle des trains. Léa et Samir se tournent vers moi et sourient.', { air: 'parle' }, { regard: -1, air: 'content' }, { air: 'content' }, [TRAIN]),
      C: trois('Je parle des trains. Léa et Samir ont l’air surpris.', { air: 'parle' }, { regard: -1, air: 'surpris' }, { air: 'gene' }, [TRAIN], { lea: { x: 384, max: 140 } }),
      D: trois('Je parle très fort. Léa et Samir parlent aussi. Il y a du bruit.', { air: 'crie' }, { air: 'mal', pres: 'oreille' }, { air: 'parle' }, [FILM, TRAIN, pose('bruit', 156, 150, { s: 1.3 }), pose('bruit', 320, 156, { s: 1.2 })])
    }
  };

  /* ---- 53. Chacun son tour ---- */
  const MOTS = pose('message', 284, 92, { s: 1.2, retourne: true }), MESMOTS = pose('message', 196, 92, { s: 1.2 });
  const S53 = {
    situation: image('salon', 'Samir me parle. Je suis devant lui.', [lui('samir', { air: 'parle', loin: { m: [72, -96], coude: 1, main: 'ouverte', angle: -30 } }), moi({}), MOTS]),
    gestes: {
      A: { plan: [ombre(158), { qui: 'moi', x: 46, y: 196, s: .74, air: 'content' }, pose('message', 106, 38, { s: .75, retourne: true })] },
      C: { plan: [ombre(158), { qui: 'moi', x: 46, y: 196, s: .74, air: 'parle' }, pose('message', 108, 28, { s: .7, retourne: true }), pose('message', 100, 66, { s: .7 })] },
      D: PARTIR
    },
    suites: {
      A: image('salon', 'Samir se tait et me regarde. Il sourit.', [lui('samir', { air: 'content', loin: { m: [72, -96], coude: 1, main: 'ouverte', angle: -30 } }), moi({ air: 'content' })]),
      C: image('salon', 'Samir et moi, on parle en même temps. Il y a du bruit.', [lui('samir', { air: 'parle' }), moi({ air: 'parle' }), MOTS, MESMOTS, pose('bruit', 226, 168, { s: 1.4 })]),
      D: image('salon', 'Je m’éloigne. Samir est seul. Il a l’air triste.', [marche(70, { regard: -1 }), lui('samir', { air: 'triste' })])
    }
  };

  /* ---- 54. Trop près ---- */
  const S54 = {
    situation: image('parc', 'Je parle avec Léa. Nos visages sont tout près. Elle a l’air gênée.', [lui('lea', { x: 298, air: 'gene' }), moi({ x: 208, air: 'parle' })]),
    gestes: {
      A: { plan: [debout(168), enPied(52, { jambes: 'marche' }), pose('fleche', 108, 44, { s: .8, retourne: true })] },
      C: { plan: [debout(148), enPied(104, { jambes: 'marche' }), pose('fleche', 52, 60, { s: .8 })] },
      D: { plan: [ombre(154), { qui: 'moi', x: 58, y: 196, s: .74, loin: { la: [122, 66], coude: 1 } }] }
    },
    suites: {
      A: image('parc', 'Il y a de la place entre Léa et moi. Elle sourit.', [lui('lea', { x: 364, air: 'content' }), moi({ x: 116, air: 'content' })]),
      C: image('parc', 'Je suis presque contre Léa. Elle se penche en arrière.', [lui('lea', { x: 336, air: 'surpris', penche: -9, loin: 'stop' }), moi({ x: 206, penche: 7, air: 'parle' })], { lea: { x: 370 } }),
      D: image('parc', 'J’ai la main dans les cheveux de Léa. Elle est fâchée.', [lui('lea', { x: 330, air: 'fache', penche: -5 }), moi({ x: 214, loin: { la: [300, 150], coude: 1 } })], { lea: { x: 380 } })
    }
  };

  /* ---- 55. Samir a son casque ---- */
  const CASQUE = pose('casque', 358, 340, { retourne: true }), AIRS = [pose('notes', 432, 112, { s: 1.2 }), pose('notes', 286, 96)];
  const sousCasque = o => [lui('samir', { air: 'clos', ...o }), CASQUE, ...AIRS];
  const S55 = {
    situation: image('parc', 'Samir a un casque sur les oreilles. Il ferme les yeux. Je suis devant lui.', [...sousCasque(), moi({})]),
    gestes: {
      A: geste({ air: 'content', loin: 'salut', x: 88 }),
      C: avecBulle({ air: 'parle' }, { taille: 21 }),
      D: { plan: [ombre(156), pose('casque', 156, 196, { s: .74, retourne: true }), { qui: 'moi', x: 58, y: 196, s: .74, loin: { la: [126, 66], coude: 1 } }] }
    },
    suites: {
      A: image('parc', 'Samir a son casque dans la main. Il me regarde et sourit.', [lui('samir', { x: 366, air: 'content', loin: { la: [282, 246], coude: 1 } }), pose('casquePose', 262, 250), avec('samir', 288, 246, 190, { pouce: 1 }), moi({ x: 106, air: 'content' })]),
      C: image('parc', 'Je parle. Samir a son casque. Il ferme les yeux.', [...sousCasque(), moi({ air: 'parle' })]),
      D: image('parc', 'J’ai le casque de Samir dans la main. Il est fâché.', [lui('samir', { x: 372, air: 'fache', loin: { m: [70, -90], coude: 1, main: 'ouverte', angle: -10 } }), moi({ x: 112, air: 'gene', loin: { la: [190, 244], coude: 1 } }), pose('casquePose', 210, 248), avec('moi', 186, 244, 0)])
    }
  };

  /* ---- 56. La bouteille est loin ---- */
  const BOUTEILLE = pose('bouteille', 296, 298, { s: 1.1 }), SONVERRE = pose('verre', 428, 297, { s: 1.15 });
  const table = (alt, l, m, plus = [BOUTEILLE, SONVERRE], bulles) => image('cuisine', alt, [lui('lea', { x: 364, ...l }), moi({ x: 100, ...m }), TABLE, ...plus], bulles);
  const S56 = {
    situation: table('Une table. La bouteille d’eau est près de Léa, loin de moi.', { air: 'neutre' }, { yeux: [2, 3] }),
    gestes: {
      A: avecBulle({ air: 'content' }, { taille: 19, max: 84, y: 14 }),
      C: mini({ x: 62, air: 'clos', loin: { la: [104, 92], coude: 1 } }, [pose('verre', 112, 106, { a: -22 }), avec('moi', 102, 94, -20, { s: .74 })]),
      D: avecBulle({ x: 46, ...crier }, { taille: 19, max: 90, x: 142, y: 16, crie: true })
    },
    suites: {
      A: table('Léa me tend la bouteille et sourit.', { air: 'content', loin: { la: [272, 238], coude: 1 } }, { x: 112, air: 'content', loin: { m: [80, -84], coude: 1, main: 'tendue' } }, [SONVERRE, pose('bouteille', 256, 266, { s: 1.1 }), avec('lea', 276, 238, 184, { pouce: 1 })]),
      C: table('Je bois dans le verre de Léa. Elle est fâchée.', { air: 'fache' }, { x: 112, air: 'gene', loin: { la: [176, 206], coude: 1 } }, [BOUTEILLE, pose('verre', 190, 226, { s: 1.2 }), avec('moi', 174, 208, 0)]),
      D: table('Je crie. Léa sursaute.', { x: 372, air: 'surpris', penche: -6, loin: 'stop' }, crier, [BOUTEILLE, SONVERRE], { moi: { crie: true, x: 126 } })
    }
  };

  /* ---- 57. Samir s'est cogné ---- */
  const cogne = o => lui('samir', { air: 'mal', pres: { m: [-28, -198], coude: -1, dessus: true, angle: -40 }, ...o }), CHOC = pose('sursaut', 408, 98, { s: 1.2 });
  const S57 = {
    situation: image('salon', 'Samir a une main sur la tête. Il a mal. Je suis devant lui.', [cogne(), CHOC, moi({ air: 'surpris' })]),
    gestes: {
      A: avecBulle({ air: 'inquiet' }, { taille: 21 }),
      C: geste({ air: 'ravi', tete: -5 }),
      D: PARTIR
    },
    suites: {
      A: image('salon', 'Je parle à Samir. Il me répond, une main sur la tête.', [cogne({ x: 350, air: 'triste' }), moi({ x: 136, air: 'inquiet' })]),
      C: image('salon', 'Je ris. Samir a une main sur la tête. Il a l’air triste.', [cogne({ air: 'triste' }), moi({ air: 'ravi', tete: -5 })]),
      D: image('salon', 'Je m’éloigne. Samir est seul, une main sur la tête.', [marche(70, { regard: -1 }), cogne()])
    }
  };

  /* ---- 58. Mon dessin est déchiré ---- */
  const DESSIN = pose('dessinDechire', 236, 266);
  const S58 = {
    situation: image('atelier', 'Mon dessin est en deux morceaux sur la table. J’ai l’air fâché. Léa est à côté.', [lui('lea', { air: 'surpris' }), moi({ x: 112, air: 'fache' }), TABLE, DESSIN]),
    gestes: {
      A: { plan: [pose('fauteuil', 100, 92, { s: .58 }), { qui: 'moi', x: 98, y: 107, s: .4, air: 'clos', jambes: 'assis', pres: 'genoux' }, pose('accoudoir', 67, 95, { s: .5 })] },
      C: mini({ x: 60, y: 188, air: 'fache', loin: { la: [118, 122], coude: 1 } }, [pose('table', 110, 136, { l: 230 }), avec('moi', 116, 122, 20, { s: .74 }), pose('sursaut', 132, 100)]),
      D: avecBulle({ x: 46, ...crier }, { taille: 19, max: 90, x: 142, y: 16, crie: true })
    },
    suites: {
      A: image('calme', 'Une pièce calme. Je me repose dans un fauteuil, les yeux fermés.', [pose('fauteuil', 240, 226), { qui: 'moi', x: 236, y: 252, s: .86, air: 'clos', jambes: 'assis', pres: 'genoux' }, pose('accoudoir', 184, 230)]),
      C: image('atelier', 'Je tiens ma main. J’ai mal.', [lui('lea', { air: 'inquiet' }), moi({ x: 112, air: 'mal', loin: { la: [176, 236], coude: 1 } }), TABLE, DESSIN, pose('sursaut', 196, 206)]),
      D: image('atelier', 'Je crie. Léa a peur.', [lui('lea', { x: 376, air: 'inquiet', penche: -6, loin: 'stop' }), moi({ x: 112, ...crier }), TABLE, DESSIN], { moi: { crie: true, x: 134 } })
    }
  };

  /* ---- 59. Mon téléphone sonne ---- */
  /* Un mur : on est chacun chez soi. */
  const ligne = (alt, p, m, plus = [], bulles) => image('salon', alt, [pose('mur', 0, 0), lui('proche', { x: 368, pres: 'appel', ...p }), moi({ x: 112, pres: 'appel', ...m }), ...plus], bulles);
  const S59 = {
    situation: image('salon', 'Mon téléphone sonne sur la table. Je le regarde.', [moi({ x: 150, air: 'surpris', yeux: [2, 3] }), TABLE, pose('telephone', 300, 268, { allume: true, s: 1.4 }), pose('sonne', 300, 288, { s: 1.3 })]),
    gestes: {
      A: avecBulle({ air: 'content', pres: 'appel' }, { taille: 21 }),
      C: geste({ pres: 'appel' }),
      D: { plan: [{ qui: 'moi', x: 86, y: 196, s: .74, air: 'crie', pres: 'appel' }, pose('bruit', 136, 52, { s: 1.3 })] }
    },
    suites: {
      A: ligne('{Maman} et moi, on se parle au téléphone. On sourit.', { air: 'ravi' }, { air: 'content' }),
      C: ligne('J’ai le téléphone à l’oreille. Je me tais. {Maman} a l’air inquiet.', { air: 'inquiet' }, {}, [], { proche: { x: 366, max: 170 } }),
      D: ligne('Je crie dans le téléphone. {Maman} a mal aux oreilles.', { air: 'mal', loin: 'oreille' }, { air: 'crie' }, [pose('bruit', 292, 160, { s: 1.4, retourne: true })], { moi: { crie: true, x: 116 } })
    }
  };

  /* ---- 60. Samir me parle ---- */
  const ECRAN = { pres: 'telephone', tete: 7, yeux: [1, 4] };
  const S60 = {
    situation: image('salon', 'Samir me parle. Je regarde mon téléphone.', [lui('samir', { air: 'parle' }), moi(ECRAN), MOTS]),
    gestes: {
      A: mini({ x: 60, y: 188, air: 'content', loin: { la: [112, 122], coude: 1 } }, [pose('table', 110, 136, { l: 230 }), pose('telephone', 136, 120, { s: .9 }), avec('moi', 112, 120, 10, { s: .74 })]),
      C: geste({ ...ECRAN, x: 92 }),
      D: { plan: [{ qui: 'moi', x: 78, y: 196, s: .74, air: 'ravi', ...ECRAN }, pose('notes', 142, 58, { s: 1.1 }), pose('notes', 168, 92, { s: .9 })] }
    },
    suites: {
      A: image('salon', 'Mon téléphone est sur la table. Je regarde Samir. On sourit.', [lui('samir', { air: 'ravi' }), moi({ air: 'content' }), TABLE, pose('telephone', 236, 276, { s: 1.2 })]),
      C: image('salon', 'Je regarde mon téléphone. Samir a l’air triste.', [lui('samir', { air: 'triste' }), moi(ECRAN)]),
      D: image('salon', 'Des notes de musique sortent de mon téléphone. Samir se tait.', [lui('samir', { air: 'triste' }), moi({ ...ECRAN, air: 'ravi' }), pose('notes', 206, 150, { s: 1.3 }), pose('notes', 244, 110, { s: 1.3 })])
    }
  };

  /* ---- 61. La vendeuse me dit bonjour ---- */
  const caisse = (alt, v, m, plus = [], bulles) => image('magasin', alt,
    [pied('vendeuse', 420, { y: 244, regard: -1, air: 'content', ...v }), pose('comptoir', 416, 220), pose('caisse', 452, 210), m, ...plus], bulles);
  const COURSES = pose('course', 352, 198);
  const S61 = {
    situation: caisse('À la caisse. La vendeuse me regarde et sourit.', {}, pied('moi', 232), [COURSES], { vendeuse: { x: 400 } }),
    gestes: {
      A: avecBulle({ air: 'content' }, { taille: 21 }),
      C: geste({ yeux: [0, 4], tete: 6 }),
      D: { plan: [{ qui: 'moi', x: 88, y: 100, s: .39, jambes: 'marche', pres: { m: [-62, -8], coude: 1 }, regard: -1 }, pose('course', 112, 126, { s: .5 })] }
    },
    suites: {
      A: caisse('Je parle à la vendeuse. Elle sourit.', { air: 'ravi' }, pied('moi', 232, { air: 'content', loin: 'salut' }), [COURSES]),
      C: caisse('Je baisse la tête. La vendeuse attend.', { air: 'inquiet' }, pied('moi', 232, { yeux: [0, 4], tete: 6 }), [COURSES], { vendeuse: { x: 400 } }),
      D: caisse('Je pars avec mes courses. La vendeuse m’appelle.', { air: 'surpris', loin: { m: [70, -120], coude: 1, main: 'ouverte', angle: -40 } }, marche(130, { regard: -1, pres: { m: [-62, -8], coude: 1 } }), [pose('course', 168, 278, { s: .75 })], { vendeuse: { x: 392 } })
    }
  };

  /* ---- 62. Samir rentre chez lui ---- */
  const PORTE = o => pose('porteMaison', 372, 298, { s: 1.14, ...o });
  const S62 = {
    situation: image('couloir', 'Chez moi. La porte est ouverte. Samir est devant la porte.', [PORTE({ ouverte: true }), pied('samir', 330, { regard: -1, air: 'content' }), pied('moi', 136)]),
    gestes: {
      A: avecBulle({ air: 'content' }, { taille: 20, max: 90 }),
      C: { plan: [pose('porteMaison', 100, 145, { s: .66 }), { qui: 'moi', x: 100, y: 105, s: .35, jambes: 'debout', regard: -1, air: 'fache', pres: 'ouvert', loin: 'ouvert' }] },
      D: { plan: [{ qui: 'moi', x: 128, y: 100, s: .39, jambes: 'marche', pres: 'marche', regard: -1 }, pose('manette', 48, 96, { s: 1.1 })] }
    },
    suites: {
      A: image('couloir', 'Samir me fait un signe de la main. Moi aussi.', [PORTE({ ouverte: true }), pied('samir', 330, { regard: -1, air: 'content', loin: 'salut' }), pied('moi', 126, { air: 'content', loin: 'salut' })]),
      C: image('couloir', 'Je suis devant la porte fermée, les bras ouverts. Samir a l’air inquiet.', [PORTE(), pied('moi', 372, { regard: -1, air: 'fache', pres: 'ouvert', loin: 'ouvert' }), pied('samir', 176, { air: 'inquiet' })], { samir: { x: 180 } }),
      D: image('couloir', 'Je tourne le dos. Samir est devant la porte ouverte. Il a l’air triste.', [PORTE({ ouverte: true }), pied('samir', 346, { regard: -1, air: 'triste' }), marche(110, { regard: -1 })])
    }
  };

  /* ---- 63. {Maman} dort ---- */
  const dort = o => [pose('fauteuil', 352, 232, { s: .9, retourne: true }), { qui: 'proche', x: 356, y: 255, s: .77, regard: -1, air: 'clos', tete: 6, jambes: 'assis', pres: 'genoux', ...o }, pose('accoudoir', 402, 236, { s: .9, retourne: true })];
  const REVE = pose('zzz', 404, 84);
  const S63 = {
    situation: image('salon', '{Maman} dort dans un fauteuil. Je suis à côté.', [...dort(), REVE, moi({ x: 108 })]),
    gestes: {
      A: { plan: [{ qui: 'moi', x: 100, y: 196, s: .74, air: 'content' }, pose('casque', 100, 196, { s: .74 })] },
      C: mini({ x: 60, air: 'ravi' }, [pose('enceinte', 146, 138, { s: 1.1 }), pose('notes', 110, 56, { s: 1.2 }), pose('notes', 164, 36, { s: 1.1 })]),
      D: { plan: [ombre(152), { qui: 'moi', x: 58, y: 196, s: .74, air: 'parle', loin: { la: [120, 104], coude: 1 } }] }
    },
    suites: {
      A: image('salon', 'J’ai un casque sur les oreilles. {Maman} dort.', [...dort(), REVE, moi({ x: 108, air: 'ravi' }), pose('casque', 108, 340), pose('notes', 178, 104, { s: 1.1 })]),
      C: image('salon', 'La musique est très forte. {Maman} se réveille.', [...dort({ air: 'mal', tete: 0, pres: 'oreille', loin: 'oreille' }), moi({ x: 100, air: 'surpris' }), pose('enceinte', 214, 312, { s: 1.05 }), pose('notes', 206, 190, { s: 1.4 }), pose('bruit', 246, 150, { s: 1.5 })]),
      D: image('salon', 'J’ai une main sur l’épaule de {Maman}. [Elle|Il] bâille.', [...dort({ air: 'fatigue', tete: 0 }), moi({ x: 212, loin: { la: [306, 206], coude: 1 } })])
    }
  };

  Dessins.ajouter({ 51: S51, 52: S52, 53: S53, 54: S54, 55: S55, 56: S56, 57: S57, 58: S58, 59: S59, 60: S60, 61: S61, 62: S62, 63: S63 }, {
    51: { C: 'Ça va ?' }, 55: { C: 'Ça va ?' }, 56: { A: 'L’eau, s’il te plaît.', D: 'De l’eau !' }, 57: { A: 'Ça va ?' },
    58: { D: 'C’est toi !' }, 59: { A: 'Allô ?' }, 61: { A: 'Bonjour !' }, 62: { A: 'Au revoir !' }
  });
})();
