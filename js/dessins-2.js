/* dessins-2.js — les images du thème 2 : Mon corps, ma bulle. */
(function () {
  'use strict';

  const { moi, lui, geste, avecBulle, pied, pose, avec, image, enlace } = Dessins.outils;
  const devant = { m: [66, -104], coude: 1 };

  /* ---- 5. Le bus presque vide ---- */
  const PLACES = [122, 200, 278, 356, 432];
  const assis = (qui, x, o) => ({ qui, x, y: 250, s: .6, jambes: 'assis', pres: 'genoux', ...o });
  const debout = o => pied('moi', 46, { y: 244, s: .6, ...o });
  const alaBarre = debout({ air: 'content', loin: { la: [82, 150], coude: 1 } });
  /* gens : qui est assis, place par place. */
  const bus = (alt, gens, reste, bulles) => image('dansLeBus', alt,
    [...PLACES.map(x => pose('siege', x, 250)), ...gens.map((g, i) => g && assis(g.qui, PLACES[i], g)).filter(Boolean), ...reste], bulles);
  const monsieur = o => ({ qui: 'monsieur', regard: -1, ...o });
  const plein = [{ qui: 'dame' }, { qui: 'client' }, { qui: 'cliente' }];
  const vide = [0, 0, 0];
  const S5 = {
    situation: bus('L’intérieur d’un bus. Un monsieur est assis au fond. Les autres places sont libres. Je suis debout.', [...vide, 0, monsieur()], [debout()]),
    gestes: {
      A: { plan: [pose('siege', 100, 104, { s: .92 }), { qui: 'moi', x: 100, y: 105, s: .38, jambes: 'assis', pres: 'genoux', air: 'content' }] },
      B: { plan: [pose('barre', 132, 0, { h: 150 }), { qui: 'moi', x: 88, y: 196, s: .74, air: 'content', loin: { la: [131, 104], coude: 1 } }] },
      C: { plan: [pose('siege', 62, 104, { s: .92 }), pose('siege', 128, 104, { s: .92 }), pose('silhouette', 130, 105, { s: .38 }), { qui: 'moi', x: 66, y: 105, s: .38, jambes: 'assis', pres: 'genoux' }] },
      D: { plan: [pose('siege', 136, 104, { s: .92 }), pose('silhouette', 138, 105, { s: .38 }), { qui: 'moi', x: 52, y: 101, s: .38, jambes: 'debout', loin: { la: [84, 78], coude: 1 } }, pose('sac', 134, 107, { s: .58 })] }
    },
    suites: {
      A: bus('Je suis à une place, le monsieur à une autre. Il y a des places vides entre nous.', [0, { qui: 'moi', air: 'content' }, 0, 0, monsieur({ air: 'content' })], []),
      B: bus('Je suis debout près de la porte, une main sur la barre.', [...vide, 0, monsieur()], [alaBarre]),
      C: bus('Je suis à la place juste à côté du monsieur. Il se penche de l’autre côté.', [...vide, { qui: 'moi' }, monsieur({ air: 'gene', penche: -9 })], [], { monsieur: { x: 360 } }),
      D: bus('Mon sac est sur les genoux du monsieur. Il lève les mains, surpris.', [...vide, 0, monsieur({ air: 'surpris', pres: 'stop', loin: 'stop' })],
        [pied('moi', 326, { y: 244, s: .6, loin: { la: [378, 212], coude: 1 } }), pose('sac', 410, 256, { s: .8 }), pose('sursaut', 410, 92, { s: .8 })])
    },
    si: {
      gestes: { A: { plan: [pose('siege', 142, 104, { s: .92 }), pose('silhouette', 144, 105, { s: .38 }), { qui: 'moi', x: 56, y: 101, s: .38, jambes: 'debout', air: 'inquiet', yeux: [2, 1], pres: 'joue' }] } },
      situation: bus('Le même bus, avec des gens. Une seule place est libre, à côté du monsieur. Je suis debout.', [...plein, 0, monsieur()], [debout()]),
      suites: {
        A: bus('Le bus est plein. Je suis debout et je regarde les places.', [...plein, 0, monsieur()], [debout({ air: 'inquiet', yeux: [2, 1] })]),
        B: bus('Le bus est plein. Je suis debout, une main sur la barre.', [...plein, 0, monsieur()], [alaBarre]),
        C: bus('Je suis à la place à côté du monsieur. Il se décale un peu et il sourit.', [...plein, { qui: 'moi', air: 'content' }, monsieur({ air: 'content', penche: -3 })], []),
        D: bus('Mon sac est sur les genoux du monsieur. Il lève les mains, surpris.', [...plein, 0, monsieur({ air: 'surpris', pres: 'stop', loin: 'stop' })],
          [pied('moi', 326, { y: 244, s: .6, loin: { la: [378, 212], coude: 1 } }), pose('sac', 410, 256, { s: .8 })])
      }
    }
  };

  /* ---- 6. Une bise dont je n'ai pas envie ---- */
  const bise = (qui, nom) => ({
    situation: image('palier', `${nom} se penche vers moi, la joue en avant. Je n’ai pas l’air bien.`, [lui(qui, { x: 318, air: 'content', penche: 8, loin: 'enlace' }), moi({ x: 126, air: 'gene' })]),
    gestes: {
      A: avecBulle({ x: 44, air: 'parle', loin: 'stop' }, { x: 150, y: 10, taille: 21, max: 78 }),
      B: geste({ x: 92, air: 'content', penche: -6, pres: 'salut' }),
      C: geste({ air: 'gene', yeux: [0, 3], tete: 4 }),
      D: geste({ x: 66, air: 'fache', pres: { ...devant, main: 'ouverte', angle: -60 }, loin: { m: [104, -112], coude: 1, main: 'ouverte', angle: -60 } })
    },
    suites: {
      A: image('palier', `Je lève une main et je parle. ${nom} sourit.`, [lui(qui, { x: 372, air: 'content' }), moi({ x: 112, air: 'content', loin: 'stop' })], { moi: { x: 126, max: 190 }, [qui]: { x: 390 } }),
      B: image('palier', `${nom} et moi, on se fait signe de la main, un peu loin l’un de l’autre.`, [lui(qui, { x: 380, air: 'content', loin: 'salut' }), moi({ x: 96, air: 'content', loin: 'salut' })]),
      C: image('palier', `${nom} me fait la bise. Je ferme les yeux, je n’ai pas l’air bien.`, [moi({ x: 186, air: 'mal', penche: -4 }), lui(qui, { x: 282, air: 'bisou', penche: 8 })]),
      D: image('palier', `J’ai les mains en avant. ${nom} part en arrière, l’air surpris.`, [lui(qui, { x: 366, air: 'surpris', penche: -14, loin: 'ouvert' }), moi({ x: 150, air: 'fache', penche: 4, pres: { ...devant, main: 'ouverte', angle: -60 }, loin: { m: [98, -112], coude: 1, main: 'ouverte', angle: -60 } })])
    }
  });
  const S6 = { ...bise('diallo', 'Madame Diallo'), si: bise('proche', '{Maman}') };

  /* ---- 7. Envie de faire un câlin ---- */
  const lea = o => lui('lea', { air: 'triste', tete: 5, ...o });
  const larme = (x, y) => pose('larme', x, y);
  const triste = o => [lea(o), larme(340, 182)];
  const surCanape = (qui, x, o) => ({ qui, x, y: 246, s: .72, jambes: 'assis', pres: 'genoux', ...o });
  const S7 = {
    situation: image('salon', 'Léa est triste, une larme sur la joue. Je suis devant elle.', [...triste(), moi({ air: 'inquiet' })]),
    gestes: {
      A: avecBulle({ air: 'parle' }, { taille: 20, max: 84 }),
      B: { plan: [pose('canape', 100, 92, { s: .56 }), { qui: 'moi', x: 74, y: 100, s: .4, jambes: 'assis', pres: 'genoux', air: 'content' }, pose('silhouette', 132, 100, { s: .4, retourne: true })] },
      C: geste({ x: 76, air: 'clos', penche: 8, pres: 'enlace', loin: 'enlace' }),
      D: avecBulle({ air: 'fache' }, { taille: 21 })
    },
    suites: {
      A: enlace('salon', 'lea', 'Léa et moi, on se serre dans les bras, les yeux fermés.'),
      B: image('salon', 'Léa et moi, on est sur le canapé, l’un à côté de l’autre. Léa sourit un peu.', [pose('canape', 240, 236), surCanape('moi', 166, { air: 'content' }), surCanape('lea', 300, { regard: -1, air: 'content' }), pose('bras', 74, 236), pose('bras', 406, 236)]),
      C: image('salon', 'Je serre Léa dans mes bras. Elle est toute raide, l’air surpris.', [lui('lea', { x: 292, air: 'surpris', penche: -5, loin: { m: [40, -26], coude: -1 } }), moi({ x: 212, air: 'clos', penche: 5, pres: { la: [304, 232], coude: 1 } }), pose('sursaut', 282, 82)]),
      D: image('salon', 'Je parle à Léa. Elle cache son visage dans ses mains.', [lui('lea', { x: 366, air: 'triste', tete: 12, baisse: 4, pres: 'cache', loin: 'cache' }), moi({ x: 116, air: 'fache' })], { moi: { x: 150 } })
    },
    si: {
      situation: image('salon', 'Léa est triste. Elle lève une main et elle me parle.', [lea({ loin: 'stop', tete: 0 }), moi({ air: 'inquiet' })], { lea: { x: 330, max: 260 } }),
      suites: {
        A: image('salon', 'Je parle à Léa. Elle est triste et elle lève la main.', [lea({ x: 372, loin: 'stop', tete: 0 }), moi({ air: 'parle' })], { moi: { x: 150 } }),
        C: image('salon', 'Je tends les bras vers Léa. Elle recule, la main levée.', [lui('lea', { x: 376, air: 'fache', penche: -10, loin: 'stop' }), moi({ x: 176, air: 'surpris', penche: 4, pres: 'enlace', loin: 'enlace' })])
      }
    }
  };

  /* ---- 8. « Viens avec moi ». Aucune image ne montre un danger. ---- */
  const inconnue = o => lui('inconnue', { x: 366, air: 'content', ...o });
  const monde = [pied('client', 150, { s: .5, y: 226 }), pied('cliente', 226, { s: .5, y: 226, regard: -1, air: 'content' })];
  const stop = alt => image('trottoir', alt, [...monde, moi({ x: 356, regard: -1, air: 'neutre' }), pose('stop', 96, 132)]);
  const appelle = image('trottoir', 'Je parle au téléphone. Il y a des gens autour de moi.', [pied('client', 340, { s: .5, y: 226 }), pied('cliente', 412, { s: .5, y: 226, regard: -1 }), moi({ x: 170, air: 'parle', pres: 'appel' })], { moi: { x: 190 } });
  const S8 = {
    situation: image('trottoir', 'Dans la rue. Une personne me sourit et me tend la main.', [inconnue({ loin: 'tendu' }), moi({ air: 'neutre' })], { inconnue: { x: 340, max: 250 } }),
    gestes: {
      A: avecBulle({ air: 'fache', loin: 'stop' }, { x: 156 }),
      B: geste({ air: 'parle', pres: 'appel' }),
      C: { plan: [pose('silhouette', 134, 97, { s: .4, marche: true }), { qui: 'moi', x: 64, y: 97, s: .4, jambes: 'marche', pres: 'marche' }] },
      D: { plan: [{ qui: 'moi', x: 74, y: 196, s: .74, loin: { la: [134, 126], coude: 1 } }, pose('adresse', 156, 120)] }
    },
    suites: {
      A: image('trottoir', 'Je marche vers un groupe de gens. La personne est loin derrière.', [pied('inconnue', 58, { s: .46, y: 222 }), ...[330, 392, 446].map((x, i) => pied(['dame', 'client', 'cliente'][i], x, { s: .52, y: 230, regard: i ? -1 : 1, air: 'content' })), pied('moi', 214, { jambes: 'marche', pres: 'marche' })]),
      B: appelle,
      C: stop('Un panneau « Stop ». Je m’arrête. Il y a des gens dans la rue.'),
      D: stop('Un panneau « Stop ». Je m’arrête. Il y a des gens dans la rue.')
    },
    si: {
      situation: image('trottoir', 'Dans la rue. Une personne me parle et me tend la main.', [inconnue({ loin: 'tendu' }), moi({ air: 'inquiet' })], { inconnue: { x: 320, max: 300 } }),
      suites: { B: appelle }
    }
  };

  Dessins.ajouter({ 5: S5, 6: S6, 7: S7, 8: S8 }, {
    6: { A: 'Pas de bise.' }, 7: { A: 'Un câlin ?', D: 'Arrête !' }, 8: { A: 'Non !' }
  });
})();
