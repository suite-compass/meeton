/* dessins-8.js — les images des thèmes 10, 11 et 12. Voir dessins.js. */
(function () {
  'use strict';

  const { moi, lui, geste, avecBulle, pied, pose, avec, image, duo, mini, entier, TABLE } = Dessins.outils;
  const marche = (x, o) => pied('moi', x, { jambes: 'marche', pres: 'marche', ...o });

  /* ---- 38. La porte de la salle de bain ---- */
  const BAIN = o => pose('porteBain', 366, 298, { s: 1.14, ...o });
  const couloir = (alt, m, plus = [], bulles, ouverte) => image('couloir', alt, [BAIN({ ouverte }), pied('moi', 170, m), ...plus], bulles);
  const VOIX = { proche: { ancre: [340, 116], x: 330, y: 20, max: 230 } };
  const S38 = {
    situation: couloir('Un couloir. Je suis devant la porte fermée de la salle de bain.', {}),
    gestes: {
      A: { plan: [pose('porteBain', 146, 145, { s: .66 }), entier(74, { loin: { la: [111, 62], coude: 1 } }), pose('toc', 122, 62, { s: .7, retourne: true })] },
      B: { plan: [pose('porteBain', 148, 145, { s: .66 }), entier(54)] },
      C: { plan: [pose('porteBain', 132, 145, { s: .66, ouverte: true }), entier(58, { jambes: 'marche' })] },
      D: { plan: [pose('porteBain', 146, 145, { s: .66 }), entier(74, { air: 'fache', loin: { la: [111, 60], coude: 1 } }), pose('toc', 124, 60, { s: 1.1, retourne: true }), pose('bruit', 134, 96, { s: 1.1 })] }
    },
    suites: {
      A: couloir('Je suis devant la porte fermée. Une voix me répond.', { x: 196, air: 'content', loin: { la: [286, 176], coude: 1 } }, [], VOIX),
      B: image('couloir', '{Maman} est sortie de la salle de bain. [Elle|Il] me sourit.', [BAIN({ ouverte: true }), pied('proche', 284, { regard: -1, air: 'content' }), pied('moi', 126, { air: 'content' })]),
      C: image('couloir', 'J’ai ouvert la porte. {Maman} est dans la salle de bain, l’air surpris.', [BAIN({ ouverte: true }), pied('proche', 372, { y: 236, regard: -1, air: 'surpris', loin: 'stop' }), pied('moi', 164, { air: 'gene' })], { proche: { x: 350 } }),
      D: image('couloir', '{Maman} ouvre la porte, l’air inquiet. J’ai la main en l’air.', [BAIN({ ouverte: true }), pied('proche', 360, { y: 238, regard: -1, air: 'inquiet', pres: 'coeur' }), pied('moi', 180, { air: 'surpris', loin: { m: [66, -120], coude: 1 } })], { proche: { x: 330, max: 260 } })
    },
    si: {
      gestes: {
        A: { plan: [pose('porteBain', 132, 145, { s: .66, ouverte: true }), entier(58, { jambes: 'marche', pres: 'marche' })] },
        B: { plan: [pose('porteBain', 148, 145, { s: .66, ouverte: true }), entier(46)] },
        C: { plan: [pose('porteBain', 140, 145, { s: .66, ouverte: true }), entier(70, { yeux: [3, 0], penche: 7 })] },
        D: { plan: [{ qui: 'moi', x: 86, y: 196, s: .74, air: 'crie', pres: 'crie' }, pose('bruit', 136, 52, { s: 1.3 })] }
      },
      situation: couloir('Un couloir. La porte de la salle de bain est ouverte. Il n’y a personne.', {}, [], {}, true),
      suites: {
        A: image('couloir', 'J’entre dans la salle de bain. Il n’y a personne.', [BAIN({ ouverte: true }), marche(330, { y: 236, air: 'content' })]),
        B: couloir('J’attends devant la porte ouverte. Il n’y a personne.', { air: 'fatigue' }, [], {}, true),
        C: couloir('Je regarde dans la salle de bain, par la porte ouverte. Il n’y a personne.', { x: 252, yeux: [3, 0], penche: 7 }, [], {}, true),
        D: image('couloir', 'Je crie. {Maman} arrive derrière moi, l’air inquiet.', [BAIN({ ouverte: true }), pied('proche', 92, { air: 'inquiet' }), pied('moi', 224, { air: 'crie', pres: 'crie' }), pose('bruit', 274, 130, { s: 1.2 })], { proche: { x: 130, max: 260 } })
      }
    }
  };

  /* ---- 39. Je n'aime pas le poisson ---- */
  const repas = qui => {
    const nom = qui === 'lea' ? 'Léa' : '{Maman}', ou = qui === 'lea' ? 'salon' : 'cuisine', elle = qui === 'lea' ? 'Elle' : '[Elle|Il]';
    const t = (alt, l, m, plus, bulles) => duo(ou, alt, { qui, ...l }, m, [TABLE, ...plus], bulles);
    const mien = pose('assiette', 176, 294, { plat: 'poisson', s: 1.2 }), sien = pose('assiette', 306, 294, { plat: 'poisson', s: 1.2 });
    return {
      situation: t(nom + ' et moi, on est à table. Il y a du poisson dans les assiettes.', { air: 'content' }, { air: 'gene', yeux: [1, 3] }, [mien, sien]),
      suites: {
        A: qui === 'lea'
          ? t('Léa me tend du pain. Je souris.', { air: 'content', loin: { la: [280, 238], coude: 1 } }, { air: 'content' }, [sien, pose('baguette', 252, 232, { s: 1.1, a: -12 }), avec('lea', 286, 238, 184, { pouce: 1 })], { lea: { x: 350 } })
          : t('{Maman} pose une assiette de pâtes. Je souris.', { air: 'content', loin: { la: [272, 262], coude: 1 } }, { air: 'content' }, [pose('assiette', 226, 280, { plat: 'pates', s: 1.2 }), avec('proche', 276, 266, 184, { pouce: 1 })], { proche: { x: 350 } }),
        B: t(`Je goûte le poisson. ${nom} mange aussi.`, { air: 'neutre' }, { air: 'mal', loin: { la: [176, 270], coude: 1 } }, [mien, sien]),
        C: image(ou, `L’assiette et le poisson sont par terre. ${nom} a l’air fâché.`, [pied(qui, 366, { regard: -1, air: 'fache' }), pied('moi', 118, { air: 'fache' }), pose('assiette', 244, 316, { plat: 'poisson', s: 1.2 }), pose('sursaut', 234, 270)]),
        D: t(`Je fais la grimace. ${nom} a l’air triste.`, { air: 'triste' }, { air: 'mal', loin: { m: [70, -96], coude: 1, main: 'ouverte', angle: -50 } }, [mien, sien], { moi: { x: 140 } })
      }
    };
  };
  const S39 = {
    ...repas('proche'),
    gestes: {
      A: avecBulle({ air: 'content', x: 46, loin: { m: [62, -96], coude: 1, main: 'ouverte', angle: -70 } }, { taille: 20, max: 80, x: 150, y: 12 }),
      B: mini({ x: 66, air: 'parle', loin: { la: [116, 104], coude: 1 } }, [pose('table', 110, 136, { l: 230 }), pose('assiette', 144, 130, { plat: 'poisson' })]),
      C: mini({ x: 50, air: 'fache', loin: 'tendu' }, [pose('assiette', 160, 92, { plat: 'poisson', s: .9 }), pose('sursaut', 150, 58)]),
      D: avecBulle({ air: 'mal' }, { taille: 25 })
    },
    si: repas('lea')
  };

  /* ---- 40. La tasse cassée ---- */
  const eclats = (x = 236, y = 288, s = 1.3) => pose('tasse', x, y, { cassee: true, s });
  const tasse = (alt, l, m, plus, bulles) => duo('cuisine', alt, { qui: 'proche', ...l }, m, plus, bulles);
  const doigt = (bande) => [avec('moi', 206, 214, -60, { forme: 'un', s: 1.2 }), bande ? pose('pansement', 220, 184, { s: .8 }) : pose('saigne', 224, 186, { s: 1.3 })];
  const soin = tasse('{Maman} met un pansement sur mon doigt.', { x: 340, air: 'content', tete: 5, yeux: [2, 2], loin: { la: [250, 214], coude: 1 } }, { x: 134, air: 'content', loin: { la: [204, 220], coude: 1 } }, [TABLE, eclats(120, 290, 1), ...doigt(true)], { proche: { x: 340 } });
  const S40 = {
    situation: image('cuisine', 'Une tasse est cassée sur la table. {Maman} est loin et me tourne le dos.', [pied('proche', 398, { s: .56, y: 232 }), moi({ x: 150, air: 'inquiet', yeux: [2, 3] }), TABLE, eclats()]),
    gestes: {
      A: avecBulle({ air: 'parle', x: 46 }, { taille: 18, max: 80, x: 148, y: 14 }),
      B: mini({ x: 56, air: 'gene', loin: { la: [106, 106], coude: 1, main: 'un' } }, [eclats(152, 112, .95)]),
      C: avecBulle({ air: 'parle', x: 46, yeux: [0, -3] }, { taille: 20, max: 80, x: 148, y: 16 }),
      D: { plan: [{ qui: 'moi', x: 78, y: 100, s: .39, jambes: 'debout', loin: { la: [118, 84], coude: 1 } }, eclats(150, 118, .8), pose('chiffon', 148, 108, { s: 1.6 })] }
    },
    suites: {
      A: tasse('Je parle à {Maman} devant la tasse cassée. [Elle|Il] me sourit.', { air: 'content', loin: { la: [288, 270], coude: 1 } }, { air: 'gene' }, [TABLE, eclats()], { proche: { x: 340 } }),
      B: tasse('{Maman} regarde les morceaux de la tasse.', { air: 'surpris', yeux: [2, 3], loin: 'stop' }, { air: 'gene', loin: { la: [204, 268], coude: 1, main: 'un' } }, [TABLE, eclats(250)], { proche: { x: 350, max: 230 } }),
      C: tasse('{Maman} me regarde, l’air surpris. La tasse cassée est entre nous.', { air: 'surpris' }, { air: 'gene', yeux: [-1, -2] }, [TABLE, eclats()]),
      D: image('cuisine', '{Maman} regarde partout. Je suis à côté, l’air gêné.', [lui('proche', { x: 350, air: 'inquiet', regard: 1, yeux: [2, 2], pres: 'joue' }), moi({ air: 'gene' }), TABLE, pose('chiffon', 200, 292, { s: 1.5 })], { proche: { x: 340 } })
    },
    si: {
      situation: image('cuisine', 'Une tasse est cassée sur la table. Mon doigt saigne un peu.', [pied('proche', 398, { s: .56, y: 232 }), moi({ x: 134, air: 'mal', loin: { la: [204, 220], coude: 1 } }), TABLE, eclats(290), ...doigt()]),
      suites: {
        A: soin, B: soin,
        C: tasse('Mon doigt saigne. {Maman} me regarde, l’air surpris.', { air: 'surpris' }, { x: 134, air: 'mal', loin: { la: [204, 220], coude: 1 } }, [TABLE, eclats(288), ...doigt()], { proche: { x: 360 } }),
        D: image('cuisine', 'J’ai un morceau de tasse dans la main. Mon doigt saigne.', [moi({ x: 180, air: 'mal', yeux: [2, 2], loin: { la: [250, 220], coude: 1 } }), TABLE, eclats(330), avec('moi', 252, 214, -60, { forme: 'un', s: 1.2 }), pose('saigne', 270, 186, { s: 1.5 }), pose('saigne', 262, 210, { s: 1.2 }), pose('aie', 296, 160, { s: 1.4 })])
      }
    }
  };

  /* ---- 41. La musique de la voisine ---- */
  const MUR = pose('mur', 0, 0), SONO = pose('enceinte', 436, 312, { s: 1.05 });
  const voisines = (alt, m, d, plus = [], bulles, decor = 'calme') => image(decor, alt, [
    pose('jour', 0, 0), SONO, pose('notes', 292, 96, { s: 1.2 }), pose('notes', 428, 126, { s: 1.3 }), lui('diallo', { x: 352, y: 350, s: .9, air: 'content', ...d }),
    ...m, MUR, ...plus], bulles);
  const auLit = o => [pose('lit', 60, 272, { s: .95 }), { qui: 'moi', x: 20, y: 300, s: .62, penche: 0, ...o }, pose('couverture', 60, 278, { s: .95 })];
  const buste = o => [{ qui: 'moi', x: 104, y: 350, s: .9, ...o }];
  const chezElle = (alt, jour, d, bulles) => image('palier', alt, [pose('porteLea', 374, 298, { s: 1.16, ouverte: true }), pied('diallo', 360, { regard: -1, air: 'gene', ...d }), pied('moi', 150, { air: 'neutre' })], bulles);
  const CASQUE = { objet: 'casque', x: 104, y: 350, s: .9 };
  const S41 = {
    situation: voisines('La nuit. Je suis dans ma chambre, les mains sur les oreilles. De l’autre côté du mur, Madame Diallo écoute de la musique.', buste({ air: 'mal', pres: 'oreille', loin: 'oreille' }), { air: 'ravi', pres: 'ouvert' }),
    gestes: {
      A: { plan: [pose('porteLea', 150, 145, { s: .66 }), entier(56, { loin: { la: [94, 74], coude: 1 } })] },
      B: { plan: [{ qui: 'moi', x: 100, y: 196, s: .74, air: 'content' }, { objet: 'casque', x: 100, y: 196, s: .74 }] },
      C: { plan: [{ qui: 'moi', x: 66, y: 196, s: .74, air: 'fache', loin: { la: [132, 88], coude: 1 } }, pose('pan', 150, 0), pose('toc', 146, 76, { s: 1.1 })] },
      D: mini({ x: 60, air: 'fache' }, [pose('enceinte', 146, 138, { s: 1.1 }), pose('notes', 178, 60, { s: 1.4 }), pose('bruit', 116, 42, { s: 1.2 })])
    },
    suites: {
      A: chezElle('Madame Diallo a ouvert sa porte. On se parle.', false, {}, { moi: { x: 130 }, diallo: { x: 350 } }),
      B: voisines('J’ai un casque sur les oreilles. Je souris, les yeux fermés.', buste({ air: 'clos' }), { air: 'ravi', pres: 'ouvert' }, [CASQUE]),
      C: voisines('Je tape dans le mur. Madame Diallo a l’air surprise.', buste({ air: 'fache', loin: { la: [204, 214], coude: 1 } }), { x: 372, air: 'surpris' }, [pose('toc', 268, 196, { retourne: true, s: 1.2 })], { diallo: { x: 372, max: 170 } }),
      D: voisines('Ma musique est très forte aussi. Madame Diallo se bouche les oreilles.', [...buste({ air: 'mal' }), pose('enceinte', 36, 316, { s: 1.05 }), pose('bruit', 166, 96, { s: 1.4 }), pose('bruit', 36, 150, { s: 1.4, retourne: true })], { air: 'mal', pres: 'oreille', loin: 'oreille' }, [pose('bruit', 286, 170, { s: 1.4, retourne: true })])
    },
    si: {
      situation: voisines('L’après-midi. Je suis chez moi. De l’autre côté du mur, Madame Diallo écoute de la musique.', buste({}), { air: 'ravi', pres: 'ouvert' }, [], {}, 'salon'),
      suites: {
        B: voisines('L’après-midi. J’ai un casque sur les oreilles. Je souris.', buste({ air: 'content' }), { air: 'ravi', pres: 'ouvert' }, [CASQUE], {}, 'salon'),
        C: voisines('L’après-midi. Je tape dans le mur. Madame Diallo a l’air surprise.', buste({ air: 'fache', loin: { la: [204, 214], coude: 1 } }), { x: 372, air: 'surpris' }, [pose('toc', 268, 196, { retourne: true, s: 1.2 })], { diallo: { x: 372, max: 170 } }, 'salon'),
        D: voisines('L’après-midi. Ma musique est très forte. Madame Diallo se bouche les oreilles.', [...buste({ air: 'mal' }), pose('enceinte', 36, 316, { s: 1.05 }), pose('bruit', 166, 96, { s: 1.4 })], { air: 'mal', pres: 'oreille', loin: 'oreille' }, [pose('bruit', 286, 170, { s: 1.4, retourne: true })], {}, 'salon')
      }
    }
  };

  /* ---- 42. Le bus est en retard ---- */
  const arret = (alt, m, plus = [], bulles) => image('bus', alt, [pied('dame', 356, { regard: -1 }), pied('moi', 150, m), ...plus], bulles);
  const TELE = { pres: 'appel' };
  const BUS = (x, s = 1.2) => pose('autobus', x, 294, { s });
  const S42 = {
    situation: arret('Un arrêt de bus. Une dame et moi, on attend. Je regarde ma montre.', { air: 'inquiet', tete: 8, yeux: [1, 3], pres: 'montre' }),
    gestes: {
      A: { plan: [{ qui: 'moi', x: 100, y: 100, s: .39, jambes: 'debout' }] },
      B: geste({ x: 100, air: 'parle', pres: 'appel' }),
      C: { plan: [pose('silhouette', 156, 196, { s: .72, retourne: true }), { qui: 'moi', x: 52, y: 196, s: .74, air: 'crie', penche: 6 }, pose('bruit', 106, 60, { s: 1.2 })] },
      D: { plan: [pose('porteBus', 146, 142, { s: .59, ouverte: true }), entier(66, { jambes: 'marche', pres: 'marche' })] }
    },
    suites: {
      A: image('bus', 'Le bus est là. Je souris.', [BUS(330), pied('moi', 120, { air: 'content' })]),
      B: arret('Je parle au téléphone. La dame attend.', { x: 160, air: 'parle', ...TELE }, [], { moi: { x: 170, max: 250 } }),
      C: image('bus', 'Je crie, penché vers la dame. Elle recule, une main levée.', [lui('dame', { x: 378, air: 'surpris', penche: -8, loin: 'stop' }), moi({ air: 'crie', penche: 6 })], { moi: { crie: true, x: 150 } }),
      D: image('dansLeBus', 'Je suis dans un bus. Je regarde dehors, l’air inquiet.', [pose('siege', 300, 236, { s: 1.1 }), moi({ x: 210, air: 'inquiet', yeux: [2, -2], pres: 'joue' })], { moi: { x: 220, max: 260 } })
    },
    si: {
      situation: image('bus', 'Un arrêt de bus. Sur un panneau : « Pas de bus. » Une dame et moi, on le regarde.', [pose('panneauBus', 246, 132), pied('dame', 372, { regard: -1, air: 'inquiet' }), pied('moi', 120, { air: 'surpris', tete: -5, yeux: [2, -2] })]),
      suites: {
        A: image('bus', 'J’attends. Le panneau dit : « Pas de bus. » J’ai l’air fatigué.', [pose('panneauBus', 246, 132), pied('moi', 120, { air: 'fatigue' })]),
        B: image('trottoir', '{Maman} arrive en voiture. Je souris.', [pose('voiture', 358, 292, { s: .95 }), pied('proche', 236, { regard: -1, air: 'ravi', loin: 'salut' }), pied('moi', 90, { air: 'ravi' })], { proche: { x: 250 } }),
        C: image('bus', 'Je crie, penché vers la dame. Elle recule. Le panneau dit : « Pas de bus. »', [pose('panneauBus', 246, 106, { s: .9 }), lui('dame', { x: 378, air: 'surpris', penche: -8, loin: 'stop' }), moi({ air: 'crie', penche: 6 })], { moi: { crie: true, x: 130, y: 6 } })
      }
    }
  };

  /* ---- 43. Je ne trouve plus mon chemin ---- */
  const seul = (alt, m, plus = [], bulles) => image('trottoir', alt, [moi({ x: 220, ...m }), ...plus], bulles);
  const tientNoir = { loin: { la: [274, 242], coude: 1 } }, NOIR = [pose('telephoneNoir', 296, 230, { s: 1.6 }), avec('moi', 274, 242, -20)];
  const DOUTE = [pose('question', 296, 110), pose('question', 140, 104, { s: .8 })];
  const S43 = {
    situation: seul('Une rue. Je regarde autour de moi, une main sur la joue.', { air: 'inquiet', yeux: [2, -1], pres: 'joue' }, DOUTE),
    gestes: {
      A: geste({ x: 100, air: 'parle', pres: 'appel' }),
      B: { plan: [pose('comptoir', 142, 92, { s: .5 }), pose('silhouette', 160, 96, { s: .38, retourne: true, droit: true }), pose('comptoir', 146, 92, { s: .5 }), { qui: 'moi', x: 54, y: 100, s: .39, jambes: 'debout', air: 'parle', loin: { m: [70, -90], coude: 1, main: 'ouverte', angle: -30 } }] },
      C: { plan: [{ qui: 'moi', x: 84, y: 100, s: .39, jambes: 'marche', penche: 10, pres: 'marche', loin: 'marche' }, pose('fleche', 160, 76, { s: 1.1 })] },
      D: { plan: [{ qui: 'moi', x: 44, y: 100, s: .39, jambes: 'marche' }, pose('voiture', 138, 128, { s: .62 })] }
    },
    suites: {
      A: seul('Je parle au téléphone. Je regarde la rue.', { air: 'content', pres: 'appel' }, [], { moi: { x: 240 } }),
      B: image('magasin', 'La vendeuse me montre une direction. Je l’écoute.', [lui('vendeuse', { x: 330, regard: 1, air: 'content', loin: { m: [96, -112], coude: 1, main: 'un', angle: -4 } }), moi({ x: 112, air: 'content' })], { vendeuse: { x: 340 } }),
      C: image('parc', 'Je suis dans un parc. J’ai l’air inquiet.', [moi({ x: 230, air: 'inquiet', pres: 'joue' }), ...DOUTE]),
      D: image('trottoir', 'Un panneau « Stop ». Une personne me parle devant une voiture. Je recule.', [pose('voiture', 372, 288, { s: .9 }), pied('inconnue', 290, { y: 232, regard: -1, air: 'content', loin: { m: [70, -90], coude: 1, main: 'tendue' } }), pied('moi', 140, { y: 232, air: 'inquiet', penche: -5, loin: 'stop' }), pose('stop', 52, 74, { s: .62 })], { inconnue: { x: 300 } })
    },
    si: {
      gestes: { A: mini({ x: 58, tete: 6, yeux: [2, 3], loin: { la: [118, 112], coude: 1 } }, [pose('telephoneNoir', 134, 100, { s: 1.3 }), avec('moi', 116, 112, -10, { s: .74 })]) },
      situation: seul('Une rue. L’écran de mon téléphone est tout noir.', { x: 204, air: 'surpris', tete: 6, yeux: [2, 2], ...tientNoir }, NOIR),
      suites: { A: seul('J’appuie sur mon téléphone. L’écran reste noir.', { x: 204, air: 'triste', tete: 6, yeux: [2, 2], ...tientNoir }, NOIR) }
    }
  };

  /* ---- 44. Je bouscule un monsieur ---- */
  const rue = (alt, l, m, plus = [], bulles) => duo('trottoir', alt, { qui: 'monsieur', ...l }, m, plus, bulles);
  const S44 = {
    situation: image('trottoir', 'Dans la rue. Je marche et mon épaule touche un monsieur. Il a l’air surpris.', [pied('monsieur', 288, { s: .7, y: 236, regard: -1, air: 'surpris', penche: -8 }), pied('moi', 220, { s: .7, y: 236, air: 'surpris', jambes: 'marche', penche: 6 }), pose('sursaut', 246, 60, { s: 1.2 })]),
    gestes: {
      A: avecBulle({ air: 'gene' }, { taille: 23 }),
      B: avecBulle({ air: 'inquiet' }, { taille: 25 }),
      C: { plan: [pose('silhouette', 156, 196, { s: .74 }), { qui: 'moi', x: 54, y: 196, s: .74, air: 'fache', penche: 5, loin: { la: [120, 110], coude: 1, main: 'ouverte', angle: 0 } }] },
      D: { plan: [{ qui: 'moi', x: 104, y: 100, s: .39, jambes: 'marche', pres: 'marche', regard: -1 }] }
    },
    suites: {
      A: rue('Je parle au monsieur. Il me sourit.', { air: 'content' }, { air: 'gene', pres: 'coeur' }, [], { moi: { x: 110 }, monsieur: { x: 370 } }),
      B: rue('Le monsieur me répond et sourit.', { air: 'content', loin: 'stop' }, { air: 'inquiet' }, [], { moi: { x: 110 }, monsieur: { x: 370 } }),
      C: rue('Je pousse le monsieur. Il a l’air fâché.', { x: 342, air: 'fache', penche: -10 }, { x: 170, air: 'fache', penche: 6, loin: { la: [286, 232], coude: 1 } }, [pose('sursaut', 296, 90)], { monsieur: { x: 360 } }),
      D: image('trottoir', 'Je m’éloigne. Le monsieur me regarde, l’air triste.', [pied('moi', 90, { regard: -1, jambes: 'marche', pres: 'marche' }), lui('monsieur', { x: 344, air: 'triste' })], { monsieur: { x: 340 } })
    },
    si: {
      situation: image('trottoir', 'Dans la rue. Un monsieur me bouscule et me parle, l’air gêné.', [pied('moi', 200, { s: .7, y: 236, air: 'surpris', penche: -8 }), pied('monsieur', 272, { s: .7, y: 236, regard: -1, air: 'gene', jambes: 'marche', penche: 6 })], { monsieur: { x: 330 } }),
      suites: {
        A: rue('Le monsieur et moi, on se parle. On sourit.', { air: 'content', pres: 'coeur' }, { air: 'content' }, [], { moi: { x: 110 } }),
        D: image('trottoir', 'Je continue mon chemin. Le monsieur part de l’autre côté.', [pied('moi', 330, { jambes: 'marche', pres: 'marche', air: 'content' }), pied('monsieur', 130, { regard: -1, jambes: 'marche', pres: 'marche' })])
      }
    }
  };

  /* ---- 45. Je veux descendre du bus ---- */
  const SORTIE = o => pose('porteBus', 400, 292, { s: 1.06, ...o }), BARRE = pose('barre', 156, 0);
  const bus = (alt, m, d, c, plus = [], bulles, ouverte = true) => image('dansLeBus', alt,
    [SORTIE({ ouverte }), BARRE, pied('client', 372, { y: 236, regard: -1, ...c }), pied('dame', 286, { y: 238, regard: -1, ...d }), pied('moi', 110, { y: 240, ...m }), ...plus], bulles);
  const S45 = {
    situation: bus('Dans le bus. La porte est ouverte. Une dame et un monsieur sont devant.', { air: 'inquiet' }, { tourne: true }, {}),
    gestes: {
      A: avecBulle({ air: 'parle', x: 46 }, { taille: 18, max: 84, x: 148, y: 16 }),
      B: mini({ x: 56, loin: { la: [110, 104], coude: 1, main: 'un' } }, [pose('porteBus', 162, 136, { s: .46, ouverte: true })]),
      C: { plan: [pose('silhouette', 158, 196, { s: .74 }), { qui: 'moi', x: 54, y: 196, s: .74, air: 'fache', penche: 5, loin: { la: [120, 110], coude: 1, main: 'ouverte', angle: 0 } }] },
      D: geste({ air: 'inquiet' })
    },
    suites: {
      A: image('dansLeBus', 'La dame et le monsieur sont sur le côté. Je marche vers la porte ouverte.', [SORTIE({ ouverte: true }), BARRE, pied('client', 52, { y: 236, air: 'content' }), pied('dame', 134, { y: 238, air: 'content' }), marche(296, { y: 240, air: 'content' })], { moi: { x: 280 } }),
      B: bus('Je montre la porte. La dame et le monsieur me laissent passer.', { x: 190, air: 'content', loin: { m: [92, -110], coude: 1, main: 'un', angle: -4 } }, { x: 52, regard: 1, air: 'content' }, { x: 112, y: 234, regard: 1, air: 'content' }),
      C: bus('Je pousse la dame. Elle a mal au bras. Le monsieur a l’air surpris.', { x: 196, air: 'fache', penche: 7, loin: { la: [262, 184], coude: 1 } }, { x: 290, air: 'mal', penche: -8, pres: 'epaule' }, { air: 'surpris' }, [], { dame: { x: 270 } }),
      D: bus('La porte du bus est fermée. Je la regarde, l’air inquiet.', { air: 'surpris', loin: 'stop' }, { tourne: true }, {}, [], { moi: { x: 130 } }, false)
    },
    si: {
      situation: bus('Dans le bus. La porte est fermée. J’ai l’air inquiet.', { air: 'inquiet' }, { tourne: true }, {}, [], {}, false),
      suites: {
        A: bus('Je parle. La porte est fermée. Les gens me regardent.', { air: 'parle' }, { air: 'surpris' }, { air: 'surpris' }, [], { moi: { x: 150 } }, false),
        B: bus('Je montre la porte. Elle est fermée.', { air: 'inquiet', loin: { m: [92, -110], coude: 1, main: 'un', angle: -4 } }, { air: 'surpris' }, { air: 'surpris' }, [], {}, false),
        C: bus('Je pousse la dame. Elle a mal au bras. La porte est fermée.', { x: 196, air: 'fache', penche: 7, loin: { la: [262, 184], coude: 1 } }, { x: 290, air: 'mal', penche: -8, pres: 'epaule' }, { air: 'surpris' }, [], { dame: { x: 270 } }, false),
        D: image('bus', 'Je suis à un arrêt de bus. Le bus est derrière moi. Je souris.', [BUS(150, 1.15), pied('moi', 372, { air: 'content' })])
      }
    }
  };

  /* ---- 46. Ma peinture est finie ---- */
  const ETABLI = pose('table', 240, 296, { l: 560 }), PEINTURE = x => pose('peinture', x, 296, { s: 1.05 });
  const POTS = x => pose('couleurs', x, 296);
  const atelier = (alt, l, m, plus = [], bulles) => duo('atelier', alt, { qui: 'martin', ...l }, m, [ETABLI, ...plus], bulles);
  const loinMartin = o => pied('martin', 392, { s: .56, y: 226, ...o });
  const S46 = {
    situation: image('atelier', 'Un atelier d’arts plastiques. Ma peinture est finie. Plus loin, Monsieur Martin me tourne le dos.', [loinMartin(), moi({ x: 116, air: 'content' }), ETABLI, PEINTURE(262)]),
    gestes: {
      A: { plan: [pose('silhouette', 160, 100, { s: .39, droit: true, retourne: true }), { qui: 'moi', x: 66, y: 100, s: .39, jambes: 'marche', pres: 'marche' }] },
      B: mini({ x: 60, y: 188, air: 'content', loin: { la: [114, 124], coude: 1 } }, [pose('table', 110, 136, { l: 230 }), pose('chiffon', 134, 132, { s: 1.4 }), avec('moi', 112, 122, 30, { s: .74 })]),
      C: { plan: [pose('porte', 50, 129, { s: 1.32 }), entier(132, { jambes: 'marche', pres: 'marche', regard: -1 })] },
      D: geste({ yeux: [0, -3] })
    },
    suites: {
      A: atelier('Monsieur Martin me donne une feuille blanche. Je souris.', { air: 'content', loin: { la: [290, 236], coude: 1 } }, { air: 'content' }, [pose('papier', 246, 232, { l: 40, h: 30, f: '#fff' }), avec('martin', 290, 238, 184, { pouce: 1 })], { moi: { x: 122 } }),
      B: atelier('Je passe un chiffon sur la table. Monsieur Martin arrive et sourit.', { air: 'content' }, { air: 'content', loin: { la: [196, 284], coude: 1 } }, [pose('chiffon', 208, 296, { s: 1.4 }), avec('moi', 190, 282, 20)]),
      C: image('atelier', 'Monsieur Martin regarde autour de lui. Je ne suis pas là. Ma peinture est sur la table.', [lui('martin', { x: 330, air: 'inquiet', pres: 'joue' }), ETABLI, PEINTURE(150)], { martin: { x: 320, max: 240 } }),
      D: image('atelier', 'Je suis devant ma peinture. Plus loin, Monsieur Martin travaille.', [loinMartin({ regard: -1 }), moi({ x: 116, air: 'fatigue' }), ETABLI, PEINTURE(262)])
    },
    si: {
      situation: image('atelier', 'Un atelier d’arts plastiques. L’horloge montre l’heure de partir. Ma peinture est finie.', [pose('horloge', 404, 66, { tard: true }), moi({ x: 126, air: 'content', yeux: [2, -2] }), ETABLI, PEINTURE(290)]),
      suites: {
        A: atelier('Monsieur Martin me fait un signe de la main.', { air: 'content', loin: 'salut' }, { x: 112, air: 'content' }, [], { moi: { x: 110 }, martin: { x: 380 } }),
        B: atelier('La table est propre. Monsieur Martin sourit.', { air: 'content' }, { air: 'content' }, []),
        C: image('atelier', 'Je pars. Monsieur Martin me fait un signe de la main.', [marche(80, { regard: -1, air: 'content' }), lui('martin', { x: 344, air: 'content', loin: 'salut' })], { martin: { x: 380 } }),
        D: atelier('Monsieur Martin me parle et montre la sortie.', { air: 'content', pres: { m: [-84, -100], coude: -1, main: 'ouverte', angle: 190, pouce: 1 } }, { air: 'surpris' }, [], { martin: { x: 350 } })
      }
    }
  };

  /* ---- 47. Le papier est trop petit ---- */
  /* Le papier est dans le cadre, mais il reste du blanc autour. */
  const PETIT = x => [pose('grandCadre', x, 296), pose('papier', x - 18, 250, { l: 38, h: 26 })];
  const S47 = {
    situation: image('atelier', 'Mon papier est trop petit. Il reste du blanc autour, dans le cadre.', [moi({ x: 112, air: 'surpris', yeux: [2, 2] }), ETABLI, ...PETIT(302), pose('ciseaux', 414, 288)]),
    gestes: {
      A: { plan: [pose('silhouette', 164, 196, { s: .72, retourne: true }), { qui: 'moi', x: 46, y: 196, s: .74, loin: { la: [94, 116], coude: 1 } }, pose('papier', 110, 108, { l: 18, h: 15 }), avec('moi', 92, 114, 0, { s: .74 })] },
      B: mini({ x: 50, y: 188, yeux: [2, 2], loin: { la: [106, 110], coude: 1 } }, [pose('table', 110, 136, { l: 230 }), pose('papier', 158, 106, { l: 28, h: 24 }), pose('ciseaux', 128, 108, { s: .85, retourne: true }), avec('moi', 110, 110, 10, { s: .74 })]),
      C: mini({ x: 52, air: 'fache', loin: { la: [112, 112], coude: 1 } }, [pose('papierDechire', 148, 106, { s: .72 }), pose('sursaut', 144, 68), avec('moi', 108, 110, 10, { s: .74 })]),
      D: { plan: [{ qui: 'moi', x: 76, y: 100, s: .39, jambes: 'debout', air: 'gene' }, pose('papier', 146, 92, { l: 19, h: 16 }), pose('carton', 146, 128)] }
    },
    suites: {
      A: atelier('Monsieur Martin pose une règle sur le papier. Je regarde.', { x: 366, air: 'content', yeux: [2, 2], loin: { la: [290, 262], coude: 1 } }, { air: 'content', yeux: [2, 2] }, [pose('papier', 232, 262, { l: 48, h: 30 }), pose('metre', 238, 262), avec('martin', 292, 263, 190, { pouce: 1 })], { moi: { x: 128 } }),
      B: image('atelier', 'Le nouveau papier remplit tout le cadre. Je souris.', [moi({ x: 112, air: 'ravi' }), ETABLI, pose('grandCadre', 302, 296), pose('papier', 302, 242, { l: 66, h: 42 }), pose('ciseaux', 414, 288)]),
      C: atelier('Il y a des morceaux de papier sur la table. Monsieur Martin a l’air surpris.', { air: 'surpris' }, { air: 'fache' }, [pose('papierDechire', 236, 270), pose('sursaut', 232, 222)]),
      D: atelier('Monsieur Martin regarde partout. J’ai l’air gêné.', { regard: 1, tourne: false, air: 'inquiet', yeux: [2, 2], pres: 'joue' }, { air: 'gene' }, [], { martin: { x: 330 } })
    },
    si: {
      gestes: { B: mini({ x: 60, tete: 6, yeux: [2, 4], loin: { la: [126, 122], coude: 1 } }, [pose('carton', 144, 146)]) },
      situation: image('atelier', 'Mon papier est trop petit. À côté, le carton de papiers est vide.', [moi({ x: 106, air: 'inquiet', yeux: [2, 2] }), ETABLI, ...PETIT(266), pose('carton', 412, 282, { s: 1.1 })]),
      suites: {
        A: atelier('Monsieur Martin me parle et montre la porte.', { air: 'content', pres: { m: [-84, -100], coude: -1, main: 'ouverte', angle: 190, pouce: 1 } }, { air: 'content' }, [pose('papier', 232, 270, { l: 38, h: 26 })], { martin: { x: 350 } }),
        B: image('atelier', 'Je regarde dans le carton. Il est vide.', [moi({ x: 180, air: 'inquiet', tete: 8, yeux: [2, 3] }), ETABLI, pose('carton', 306, 284, { s: 1.4 })])
      }
    }
  };

  /* ---- 48. Samir prend ma colle ---- */
  const FEUILLES = pose('papier', 182, 290, { l: 34, h: 8, f: '#CFE7F4' });
  const collage = (alt, s, m, plus = [], bulles) => duo('atelier', alt, { qui: 'samir', ...s }, m, [ETABLI, ...plus], bulles);
  const colleDe = (x, y, a = 0) => [pose('colle', x, y, { a }), avec('samir', x + 12, y + 10, 184, { pouce: 1 })];
  const prend = { loin: { la: [290, 230], coude: 1 } };
  const S48 = {
    situation: collage('Un atelier d’arts plastiques. Samir a ma colle dans la main. Je le regarde.', { air: 'neutre', ...prend }, { air: 'surpris' }, [FEUILLES, ...colleDe(278, 220)]),
    gestes: {
      A: avecBulle({ air: 'parle', loin: { m: [60, -80], coude: 1, main: 'tendue' }, x: 44 }, { taille: 19, max: 84, x: 150, y: 14 }),
      B: geste({ air: 'content', pres: 'croises', loin: 'croises' }),
      C: { plan: [pose('silhouette', 156, 196, { s: .74 }), { qui: 'moi', x: 54, y: 196, s: .74, air: 'fache', loin: { la: [118, 100], coude: 1 } }, pose('sursaut', 118, 66)] },
      D: avecBulle({ x: 46, air: 'crie', pres: 'crie' }, { taille: 20, max: 100, x: 144, y: 18, crie: true })
    },
    suites: {
      A: collage('Samir me tend la colle et sourit.', { air: 'content', loin: { la: [268, 238], coude: 1 } }, { air: 'content', loin: { m: [80, -84], coude: 1, main: 'tendue' } }, colleDe(256, 228), { samir: { x: 360 } }),
      B: collage('Samir a fini son collage. Il me rend la colle.', { x: 384, air: 'content', loin: { la: [272, 222], coude: 1 } }, { x: 112, air: 'content', loin: { m: [80, -84], coude: 1, main: 'tendue' } }, [pose('collage', 348, 295, { s: .76 }), ...colleDe(258, 212)]),
      C: collage('Je tape le bras de Samir. Il a mal.', { x: 344, air: 'mal', penche: -8 }, { x: 160, air: 'fache', penche: 4, loin: { la: [270, 232], coude: 1 } }, [pose('sursaut', 292, 160)], { samir: { x: 360 } }),
      D: collage('Je crie. Samir a l’air triste. Il a la colle dans la main.', { air: 'triste', ...prend }, { air: 'crie', pres: 'crie' }, colleDe(278, 220), { moi: { crie: true, x: 130 } })
    },
    si: {
      situation: collage('Un atelier d’arts plastiques. Samir a sa colle dans la main. Il sourit.', { air: 'content', ...prend }, {}, [FEUILLES, ...colleDe(278, 220)]),
      suites: { A: collage('Samir me parle, sa colle dans la main. Je souris.', { air: 'content', ...prend }, { air: 'content' }, colleDe(278, 220), { samir: { x: 350, max: 210 } }) }
    }
  };

  /* ---- 49. Léa me demande : « Ça va ? » ---- */
  const TASSES = [pose('tasse', 190, 292, { s: 1.1 }), pose('tasse', 304, 292, { s: 1.1, retourne: true })];
  const pause = (alt, l, m, plus = [], bulles) => duo('cafe', alt, { qui: 'lea', ...l }, m, [TABLE, ...TASSES, ...plus], bulles);
  const verre = pause('Léa me tend un verre d’eau.', { air: 'inquiet', loin: { la: [276, 244], coude: 1 } }, { air: 'mal', pres: 'joue' }, [pose('verre', 262, 252, { s: 1.3 }), avec('lea', 282, 240, 184, { pouce: 1 })], { lea: { x: 350 } });
  const S49 = {
    situation: pause('La pause. Léa me parle et sourit. Il y a deux tasses sur la table.', { air: 'content' }, {}),
    gestes: {
      A: avecBulle({ air: 'content' }, { taille: 21, max: 90 }),
      B: avecBulle({ air: 'triste' }, { taille: 21, max: 90 }),
      C: { plan: [pose('silhouette', 156, 196, { s: .74, retourne: true }), { qui: 'moi', x: 56, y: 196, s: .74, regard: -1 }] },
      D: { plan: [{ qui: 'moi', x: 52, y: 196, s: .74, air: 'parle' }, ...[[118, 40], [160, 58], [122, 84], [164, 102], [122, 128]].map(([x, y]) => pose('message', x, y, { s: .72 }))] }
    },
    suites: {
      A: pause('Léa et moi, on se parle et on sourit.', { air: 'ravi' }, { air: 'content' }, [], { moi: { x: 116 }, lea: { x: 368 } }),
      B: pause('Léa me parle doucement. J’ai l’air triste.', { air: 'inquiet', loin: { m: [76, -80], coude: 1, main: 'ouverte', angle: -20 } }, { air: 'triste' }, [], { moi: { x: 112, max: 150 }, lea: { x: 366, max: 170 } }),
      C: pause('Je tourne le dos à Léa. Elle a l’air inquiète.', { air: 'inquiet' }, { x: 112, regard: -1 }, [], { lea: { x: 340 } }),
      D: pause('Je parle beaucoup. Léa ferme les yeux, fatiguée.', { air: 'fatigue', pres: 'joue' }, { air: 'ravi', loin: { m: [80, -110], coude: 1, main: 'ouverte', angle: -40 } }, [[196, 40], [240, 70], [196, 96], [250, 122]].map(([x, y]) => pose('message', x, y, { s: .85 })))
    },
    si: {
      situation: pause('La pause. Léa me parle. J’ai une main sur la tête, les yeux serrés.', { air: 'content' }, { air: 'mal', pres: 'joue' }),
      suites: {
        A: pause('Je réponds à Léa. J’ai mal. Elle sourit.', { air: 'ravi' }, { air: 'mal' }, [], { moi: { x: 120 } }),
        B: verre,
        D: pause('Je parle, une main sur la tête. Léa a l’air inquiète.', { air: 'inquiet' }, { air: 'mal', pres: 'joue' }, [[206, 44], [246, 76], [206, 104]].map(([x, y]) => pose('message', x, y, { s: .85 })))
      }
    }
  };

  /* ---- 50. Samir gagne aux cartes ---- */
  const jeu = (alt, s, m, plus = [], bulles) => duo('salon', alt, { qui: 'samir', ...s }, m, [TABLE, ...plus], bulles);
  const MIENNES = [pose('cartes', 206, 258, { s: 1.1 }), avec('moi', 196, 270, -10)], SIENNES = [pose('cartes', 278, 258, { s: 1.1 }), avec('samir', 290, 270, 190, { pouce: 1 })];
  const tiens = { loin: { la: [200, 270], coude: 1 } }, tient = { loin: { la: [286, 270], coude: 1 } }, TAS = pose('tas', 242, 294);
  const S50 = {
    situation: jeu('Samir et moi, on joue aux cartes. Samir lève un bras et sourit.', { air: 'ravi', pres: 'ouvert', ...tient }, { air: 'triste', ...tiens }, [TAS, ...MIENNES, ...SIENNES, pose('etoile', 440, 118, { s: 1.2 }), pose('etoile', 300, 96)]),
    gestes: {
      A: avecBulle({ air: 'content' }, { taille: 22, max: 90 }),
      B: avecBulle({ air: 'content', loin: { m: [58, -70], coude: 1, main: 'tendue' }, x: 46 }, { taille: 22, max: 90, x: 148 }),
      C: mini({ x: 46, air: 'fache', loin: 'tendu' }, [pose('cartesVolent', 146, 88, { s: .78 })]),
      D: avecBulle({ air: 'fache', loin: { m: [72, -96], coude: 1, main: 'un' }, x: 44 }, { taille: 20, max: 90, x: 150, y: 14 })
    },
    suites: {
      A: jeu('Je parle à Samir. On sourit tous les deux.', { air: 'ravi' }, { air: 'content' }, [TAS], { moi: { x: 116 }, samir: { x: 368 } }),
      B: jeu('Samir mélange les cartes. On sourit.', { air: 'content', ...tient }, { air: 'content' }, [TAS, ...SIENNES], { moi: { x: 116 }, samir: { x: 368 } }),
      C: jeu('Les cartes volent. Samir a l’air triste.', { air: 'triste' }, { air: 'fache', loin: 'tendu' }, [pose('cartesVolent', 238, 204, { s: .8 })]),
      D: jeu('Je montre Samir du doigt. Il a l’air triste.', { air: 'triste', ...tient }, { air: 'fache', loin: { m: [90, -100], coude: 1, main: 'un' } }, [TAS, ...SIENNES], { moi: { x: 130 } })
    },
    si: {
      situation: jeu('Samir et moi, on joue aux cartes. Je lève un bras et je souris.', { air: 'neutre', ...tient }, { air: 'ravi', pres: 'ouvert', ...tiens }, [TAS, ...MIENNES, ...SIENNES, pose('etoile', 40, 118, { s: 1.2 }), pose('etoile', 180, 96)]),
      gestes: {
        C: mini({ x: 46, air: 'ravi', loin: 'tendu' }, [pose('cartesVolent', 146, 88, { s: .78 })]),
        D: avecBulle({ air: 'ravi', loin: { m: [72, -96], coude: 1, main: 'un' }, x: 44 }, { taille: 20, max: 90, x: 150, y: 14 })
      },
      suites: {
        C: jeu('Je lance les cartes en riant. Samir a l’air triste.', { air: 'triste' }, { air: 'ravi', loin: 'tendu' }, [pose('cartesVolent', 238, 204, { s: .8 })]),
        D: jeu('Je montre Samir du doigt en riant. Il a l’air triste.', { air: 'triste', ...tient }, { air: 'ravi', loin: { m: [90, -100], coude: 1, main: 'un' } }, [TAS, ...SIENNES], { moi: { x: 130 } })
      }
    }
  };

  Dessins.ajouter({ 38: S38, 39: S39, 40: S40, 41: S41, 42: S42, 43: S43, 44: S44, 45: S45, 46: S46, 47: S47, 48: S48, 49: S49, 50: S50 }, {
    39: { A: 'Non merci.', D: 'Beurk !' }, 40: { A: 'J’ai cassé ta tasse.', C: 'C’est le chat.' }, 44: { A: 'Pardon.', B: 'Ça va ?' }, 45: { A: 'Je descends.' },
    48: { A: 'J’en ai besoin.', D: 'Voleur !' }, 49: { A: 'Oui, et toi ?', B: 'Pas trop.' }, 50: { A: 'Bien joué !', B: 'On rejoue ?', D: 'Tu as triché.' }, '50si': { D: 'Tu es nul.' }
  });
})();
