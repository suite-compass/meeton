/* dessins-7.js — les images des thèmes 7, 8 et 9. Voir dessins.js. */
(function () {
  'use strict';

  const { moi, lui, geste, avecBulle, pied, pose, avec, image, duo, mini, entier, TABLE } = Dessins.outils;

  /* ---- 26. Plus de croissants ---- */
  const VIDE = pose('plateauVide', 240, 292, { s: 1.5 });
  const boul = (alt, v, m, plus = [VIDE], bulles) => duo('boulangerie', alt, { qui: 'vendeuse', x: 372, ...v }, m, [TABLE, ...plus], bulles);
  const autrePain = boul('La vendeuse me tend un pain au chocolat. Je souris.', { air: 'content', loin: { la: [286, 236], coude: 1 } }, { air: 'content' }, [pose('viennoiserie', 268, 232, { s: 1.2 }), avec('vendeuse', 292, 236, 184, { pouce: 1 }), VIDE], { moi: { x: 128, max: 220 } });
  const S26 = {
    situation: boul('Une boulangerie. La vendeuse montre un plateau vide. Il reste des miettes.', { air: 'inquiet', loin: { la: [286, 268], coude: 1, main: 'tendue' } }, { air: 'surpris' }),
    gestes: {
      A: mini({ air: 'content', loin: { la: [112, 104], coude: 1, main: 'un' } }, [pose('viennoiserie', 154, 96, { s: 1.5 })]),
      B: avecBulle({ pres: 'salut', air: 'content', x: 58 }, { x: 150, taille: 17 }),
      C: geste({ x: 100, air: 'crie', pres: 'crie' }),
      D: geste({})
    },
    suites: {
      A: autrePain,
      B: boul('Je fais un signe de la main. La vendeuse aussi.', { air: 'content', loin: 'salut' }, { x: 112, air: 'content', loin: 'salut' }, [VIDE], { moi: { x: 110, max: 150 }, vendeuse: { x: 380 } }),
      C: boul('Je crie. La vendeuse se recule. Le plateau est toujours vide.', { x: 384, air: 'surpris', penche: -7, loin: 'stop' }, { air: 'crie', pres: 'crie' }, [VIDE], { moi: { crie: true, x: 140 } }),
      D: boul('Je suis devant la vendeuse. Elle me regarde.', { air: 'inquiet' }, {})
    },
    si: {
      situation: boul('La vendeuse me parle et montre le four derrière elle. Le plateau est vide.', { air: 'content', pres: { m: [-70, -120], coude: -1, main: 'ouverte', angle: 200, pouce: 1 } }, {}),
      suites: {
        A: autrePain,
        D: boul('Le plateau est plein de croissants. Je souris.', { air: 'ravi' }, { air: 'ravi' }, [VIDE, pose('croissant', 212, 282), pose('croissant', 250, 280), pose('croissant', 232, 266), pose('vapeur', 234, 240)])
      }
    }
  };

  /* ---- 27. Je cherche mon argent ---- */
  const file = (alt, m, v, plus = [], bulles, gens = [{}, {}]) => image('magasin', alt,
    [pied('vendeuse', 430, { y: 244, regard: -1, air: 'content', ...v }), pose('comptoir', 426, 220), pose('caisse', 456, 210), pose('course', 368, 198), pied('client', 70, gens[0]), pied('cliente', 148, gens[1]), pied('moi', 262, m), ...plus], bulles);
  const bourse = [pose('porteMonnaie', 310, 196, { s: .85 }), avec('moi', 298, 200, 0, { s: .62 })];
  const cherche = { yeux: [2, 3], tete: 6, loin: { la: [302, 200], coude: 1 } };
  const S27 = {
    situation: file('La caisse d’un magasin. Je regarde dans mon porte-monnaie. Deux personnes sont derrière moi.', { ...cherche, air: 'inquiet' }, { air: 'neutre' }, bourse),
    gestes: {
      A: avecBulle({ air: 'parle' }, { taille: 20, max: 86 }),
      B: avecBulle({ air: 'parle', loin: { m: [60, -80], coude: 1, main: 'tendue' }, x: 44 }, { taille: 19, max: 84, x: 148, y: 14 }),
      C: { plan: [{ qui: 'moi', x: 110, y: 98, s: .39, jambes: 'marche', pres: 'marche', regard: -1 }, pose('course', 84, 124, { s: .75 })] },
      D: mini({ air: 'fache', loin: 'tendu' }, [pose('pieces', 162, 60, { s: 1.2 }), pose('pieces', 168, 112, { s: 1.1 })])
    },
    suites: {
      A: file('Je donne des pièces à la vendeuse. Elle sourit.', { air: 'content', loin: { la: [322, 186], coude: 1 } }, { air: 'content' }, [pose('pieces', 338, 184, { s: .8 })], { moi: { x: 246 } }),
      B: duo('magasin', 'La vendeuse et moi, on regarde les pièces posées devant nous.', { qui: 'vendeuse', air: 'content', tete: 6, yeux: [2, 3], loin: { la: [282, 276], coude: 1, main: 'un' } }, { air: 'content', tete: 6, yeux: [2, 3] }, [TABLE, pose('pieces', 224, 286, { s: 1.4 }), pose('porteMonnaie', 160, 288, { s: 1.1 })], { moi: { x: 128 } }),
      C: file('Je m’éloigne avec mon sac. La vendeuse me parle, la main levée.', { x: 210, regard: -1, jambes: 'marche' }, { air: 'inquiet', loin: 'stop' }, [pose('course', 176, 282, { s: .9 })], { vendeuse: { x: 400 } }, [{ x: 44 }, { x: 108, air: 'surpris' }]),
      D: file('Des pièces tombent par terre. La vendeuse a l’air fâchée.', { air: 'fache', loin: 'tendu' }, { air: 'fache' }, [pose('pieces', 330, 238), pose('pieces', 300, 306), pose('pieces', 214, 312)], {}, [{ air: 'surpris' }, { air: 'surpris' }])
    },
    si: {
      situation: file('La caisse d’un magasin. Mon porte-monnaie est presque vide. Deux personnes sont derrière moi.', { ...cherche, air: 'triste' }, { air: 'neutre' }, bourse),
      suites: {
        A: file('Je regarde encore dans mon porte-monnaie. La vendeuse attend.', { ...cherche, air: 'inquiet' }, { air: 'neutre' }, bourse, { moi: { x: 230 } }),
        B: duo('magasin', 'La vendeuse tient une bouteille de lait à côté du sac. Je souris.', { qui: 'vendeuse', air: 'content', loin: { la: [288, 246], coude: 1 } }, { air: 'content' }, [TABLE, pose('course', 196, 280, { s: 1.3 }), pose('lait', 276, 250, { s: 1.2 }), avec('vendeuse', 294, 250, 184, { pouce: 1 })])
      }
    }
  };

  /* ---- 28. Ce n'est pas mon plat ---- */
  const plat = (p, x = 208, y = 294) => pose('assiette', x, y, { plat: p, s: 1.25 });
  const cafe = (alt, s, m, plus, bulles) => duo('cafe', alt, { qui: 'serveur', x: 368, ...s }, m, plus, bulles);
  const apporte = (p, alt) => cafe(alt, { air: 'content', loin: { la: [288, 262], coude: 1 } }, { air: 'surpris', yeux: [2, 2] }, [plat(p, 246, 268), avec('serveur', 292, 266, 184, { pouce: 1 }), TABLE]);
  const S28 = {
    situation: apporte('salade', 'Un café. Le serveur pose une salade devant moi. J’ai l’air surpris.'),
    gestes: {
      A: avecBulle({ air: 'parle', x: 46 }, { taille: 19, max: 84, x: 148, y: 16 }),
      B: mini({ x: 70, air: 'content', loin: { la: [118, 112], coude: 1 } }, [pose('table', 110, 136, { l: 230 }), pose('assiette', 142, 132, { plat: 'salade' })]),
      C: mini({ x: 50, air: 'fache', loin: 'tendu' }, [pose('assiette', 162, 92, { plat: 'salade', s: .9 }), pose('sursaut', 150, 60)]),
      D: mini({ x: 70, pres: 'croises', loin: 'croises' }, [pose('table', 110, 136, { l: 230 }), pose('assiette', 152, 132, { plat: 'salade' })])
    },
    suites: {
      A: cafe('Le serveur pose une assiette de pâtes. Je souris.', { air: 'content', loin: { la: [288, 262], coude: 1 } }, { air: 'ravi' }, [plat('pates', 246, 268), avec('serveur', 292, 266, 184, { pouce: 1 }), TABLE], { serveur: { x: 340 } }),
      B: cafe('Je mange la salade. Le serveur s’en va.', { x: 420, y: 250, s: .62, regard: 1, jambes: 'marche', pres: 'marche' }, { x: 150, air: 'content', loin: { la: [214, 270], coude: 1 } }, [TABLE, plat('salade', 236)]),
      C: cafe('L’assiette est par terre, avec la salade. Le serveur a l’air fâché.', { x: 372, y: 240, s: .62, air: 'fache', jambes: 'debout' }, { x: 120, y: 240, s: .62, air: 'fache', jambes: 'debout' }, [pose('assiette', 244, 318, { plat: 'salade', s: 1.1 }), pose('sursaut', 236, 270)]),
      D: cafe('La salade est devant moi. Je ne mange pas. Le serveur me regarde.', { air: 'inquiet' }, { air: 'triste', pres: 'croises', loin: 'croises' }, [TABLE, plat('salade')])
    },
    si: {
      situation: apporte('noix', 'Un café. Le serveur pose une salade avec des noix devant moi.'),
      suites: {
        B: cafe('J’ai une main sur le ventre. La salade avec des noix est devant moi.', { air: 'inquiet' }, { x: 132, air: 'mal', pres: { m: [16, -62], coude: 1 } }, [TABLE, plat('noix', 226)]),
        D: cafe('Je parle au serveur. L’assiette avec des noix est loin de moi.', { air: 'surpris' }, { air: 'parle', loin: { m: [80, -100], coude: 1, main: 'ouverte', angle: -30 } }, [TABLE, plat('noix', 284)], { moi: { x: 150, max: 230 } })
      }
    }
  };

  /* ---- 29. La cabine est fermée ---- */
  const CAB = o => pose('cabine', 372, 300, { s: 1.12, ...o });
  const monPull = (x, y = 226) => [pose('pull', x, y, { s: .62 })];
  const porteur = (x, o) => [pied('moi', x, { loin: { la: [x + 40, 204], coude: 1 }, ...o }), ...monPull(x + 50), avec('moi', x + 36, 206, 0, { s: .62 })];
  const S29 = {
    situation: image('vetements', 'Un magasin de vêtements. Je tiens un pull. Le rideau de la cabine est fermé. On voit des pieds dessous.', [CAB({ pieds: true }), ...porteur(150)]),
    gestes: {
      A: { plan: [pose('cabine', 146, 143, { s: .65, pieds: true }), entier(56)] },
      B: avecBulle({ air: 'parle', x: 46 }, { taille: 19, max: 80, x: 148, y: 16 }),
      C: { plan: [pose('cabine', 146, 143, { s: .65 }), entier(76, { loin: { la: [110, 74], coude: 1 } })] },
      D: { plan: [{ qui: 'moi', x: 70, y: 96, s: .39, jambes: 'debout', loin: 'tendu' }, pose('pull', 148, 128, { s: .6 })] }
    },
    suites: {
      A: image('vetements', 'Une dame est sortie de la cabine. Elle me sourit. La cabine est vide.', [CAB({ ouverte: true }), pied('dame', 274, { air: 'content' }), ...porteur(120, { air: 'content' })]),
      B: image('vetements', 'Je parle devant le rideau fermé. Une voix me répond.', [CAB({ pieds: true }), ...porteur(150, { air: 'content' })], { moi: { x: 120, max: 160 }, dame: { ancre: [352, 118], x: 372, y: 26 } }),
      C: image('vetements', 'J’ai ouvert le rideau. Une dame est dans la cabine, l’air surpris.', [CAB({ ouverte: true }), pied('dame', 384, { y: 236, s: .6, regard: -1, air: 'surpris', loin: 'stop' }), pose('rideau', 326, 300, { s: 1.12 }), pied('moi', 214, { air: 'gene', loin: { la: [300, 180], coude: 1 } })], { dame: { x: 420 } }),
      D: image('vetements', 'Le pull est par terre. Un monsieur marche dessus.', [CAB({ pieds: true }), pied('moi', 90, { air: 'inquiet' }), pose('pull', 236, 308, { s: .7 }), pied('client', 236, { y: 234, jambes: 'marche', pres: 'marche', air: 'surpris' })])
    },
    si: {
      situation: image('vetements', 'Je tiens un pull. Le rideau de la cabine est fermé. On ne voit pas de pieds dessous.', [CAB(), ...porteur(150)]),
      suites: {
        A: image('vetements', 'J’attends devant le rideau fermé. Il n’y a pas de pieds dessous.', [CAB(), ...porteur(150, { air: 'fatigue' })]),
        B: image('vetements', 'Je parle devant le rideau. On ne voit pas de pieds dessous.', [CAB(), ...porteur(180, { air: 'content' })], { moi: { x: 160, max: 160 } }),
        C: image('vetements', 'J’ai ouvert le rideau. La cabine est vide.', [CAB({ ouverte: true }), ...porteur(170, { air: 'content' })]),
        D: image('vetements', 'Le pull est par terre. Un monsieur marche dessus.', [CAB(), pied('moi', 90, { air: 'inquiet' }), pose('pull', 236, 308, { s: .7 }), pied('client', 236, { y: 234, jambes: 'marche', pres: 'marche', air: 'surpris' })])
      }
    }
  };

  /* ---- 30. Chez le coiffeur ---- */
  const salon = (alt, k, m, plus = [], bulles, cape = true) => image('coiffeur', alt,
    [pose('fauteuilCoiffeur', 186, 268, { s: 1.08 }), lui('coiffeuse', { x: 352, ...k }), { qui: 'moi', x: 186, coiffe: true, ...m }].concat(cape ? [pose('cape', 186, 340)] : [], plus), bulles);
  const photo = [pose('photoCoupe', 262, 262, { s: 1.15 }), avec('moi', 238, 274, -8)];
  const montrePhoto = salon('Je montre la photo d’une coupe à la coiffeuse. Elle sourit.', { air: 'ravi', yeux: [2, 2] }, { air: 'content' }, photo, { coiffeuse: { x: 372 } });
  const S30 = {
    situation: salon('Chez le coiffeur. Je suis dans le fauteuil. La coiffeuse me parle, un peigne à la main.', { air: 'content', loin: { la: [284, 232], coude: 1 } }, {}, [pose('peigne', 270, 224, { s: 1.1 }), avec('coiffeuse', 290, 232, 200, { pouce: 1 })], { coiffeuse: { x: 356 } }),
    gestes: {
      A: mini({ x: 60, air: 'content', loin: { la: [116, 112], coude: 1 } }, [pose('photoCoupe', 142, 90, { s: 1.5 }), avec('moi', 116, 112, 0, { s: .74 })]),
      B: avecBulle({ air: 'parle' }, { taille: 20, max: 92 }),
      C: mini({ x: 60, loin: { la: [118, 100], coude: 1 } }, [pose('ciseaux', 148, 92, { s: 1.4 }), avec('moi', 114, 100, 0, { s: .74 })]),
      D: geste({ yeux: [0, 3] })
    },
    suites: {
      A: montrePhoto,
      B: salon('La coiffeuse a des ciseaux. Des cheveux sont tombés. Elle me regarde.', { air: 'content', x: 334, loin: { la: [284, 142], coude: 1 } }, { air: 'content' }, [pose('ciseaux', 262, 126, { s: 1.1, a: 28 }), avec('coiffeuse', 286, 137, 215, { pouce: 1 }), pose('meches', 216, 276)], { coiffeuse: { x: 372 } }),
      C: salon('J’ai les ciseaux dans la main. La coiffeuse a l’air surprise, une main levée.', { x: 372, air: 'surpris', loin: 'stop' }, {}, [pose('ciseaux', 262, 254, { s: 1.1 }), avec('moi', 238, 262, -8)], { coiffeuse: { x: 380 } }),
      D: salon('La coiffeuse tient des ciseaux. Elle me regarde sans bouger.', { air: 'inquiet', loin: { la: [288, 236], coude: 1 } }, { yeux: [0, 3] }, [pose('ciseaux', 270, 230, { s: 1.1 }), avec('coiffeuse', 294, 236, 200, { pouce: 1 })])
    },
    si: {
      situation: salon('Chez le coiffeur. Je regarde vers le bas. La coiffeuse me parle.', { air: 'content' }, { air: 'gene', yeux: [0, 3] }, [], { coiffeuse: { x: 356 } }),
      suites: {
        A: montrePhoto,
        B: salon('Je parle à la coiffeuse. J’ai l’air fatigué.', { air: 'neutre' }, { air: 'mal' })
      }
    }
  };

  /* ---- 31. L'eau est trop chaude ---- */
  const lave = (alt, k, m, plus = [], bulles, main = [202, 140]) => image('coiffeur', alt,
    [{ qui: 'coiffeuse', x: 132, y: 332, ...(main ? { loin: { la: main, coude: -1 } } : {}), ...k }, pose('fauteuilCoiffeur', 330, 280, { s: 1.08 }), pose('bac', 236, 216, { s: 1.05 }), { qui: 'moi', x: 312, y: 344, penche: -20, coiffe: true, ...m }, ...plus], bulles);
  const EAU = pose('eau', 212, 152, { s: 1.2 }), CHAUD = [EAU, pose('vapeur', 262, 104, { s: 1.2 }), pose('vapeur', 226, 96)], MOUSSE = pose('mousse', 222, 136, { s: 1.1 });
  const S31 = {
    situation: lave('Chez le coiffeur. J’ai la tête dans le bac. De la vapeur sort de l’eau. Je serre les yeux.', { air: 'neutre' }, { air: 'mal' }, CHAUD),
    gestes: {
      A: avecBulle({ air: 'parle' }, { taille: 21, max: 90 }),
      B: geste({ loin: 'salut', x: 92 }),
      C: { plan: [pose('goutte', 34, 92, { s: 1.6 }), pose('goutte', 58, 44, { s: 1.6 }), { qui: 'moi', x: 104, y: 100, s: .39, jambes: 'marche', air: 'mal' }, pose('goutte', 152, 52, { s: 1.6 }), pose('goutte', 170, 96, { s: 1.6 })] },
      D: geste({ air: 'mal' })
    },
    suites: {
      A: lave('La coiffeuse me parle. Il n’y a plus de vapeur. Je souris.', { air: 'content' }, { air: 'content' }, [EAU], { coiffeuse: { x: 120 } }),
      B: lave('J’ai la main levée. La coiffeuse a arrêté l’eau. Elle me regarde.', { air: 'inquiet' }, { air: 'inquiet', loin: 'salut' }, [], { coiffeuse: { x: 116 } }, null),
      C: image('coiffeur', 'Je suis debout. Il y a de l’eau partout. La coiffeuse a l’air surprise.', [{ qui: 'coiffeuse', x: 110, air: 'surpris', loin: 'stop' }, pose('bac', 236, 236), moi({ x: 366, air: 'mal', regard: -1, coiffe: true }), pose('flaque', 236, 330, { s: 1.25 }), ...[[300, 120], [320, 80], [414, 96], [430, 150], [250, 110]].map(([x, y]) => pose('goutte', x, y, { s: 1.7 }))]),
      D: lave('La coiffeuse me lave les cheveux. Il y a toujours de la vapeur. Je serre les yeux.', { air: 'content' }, { air: 'mal' }, [...CHAUD, pose('larme', 282, 176, { s: .9 })])
    },
    si: {
      situation: lave('Chez le coiffeur. J’ai la tête dans le bac. La coiffeuse me lave les cheveux.', { air: 'content' }, { air: 'content' }, [EAU, MOUSSE]),
      suites: {
        A: lave('J’ai froid. La coiffeuse me lave les cheveux.', { air: 'neutre' }, { air: 'mal' }, [EAU, pose('flocon', 274, 98, { s: 1.2 }), pose('flocon', 234, 82)]),
        B: lave('J’ai la main levée. La coiffeuse a arrêté l’eau. J’ai de la mousse sur les cheveux.', { air: 'inquiet' }, { air: 'neutre', loin: 'salut' }, [MOUSSE], { coiffeuse: { x: 110 } }, null),
        D: lave('Je ferme les yeux et je souris. La coiffeuse me lave les cheveux.', { air: 'content' }, { air: 'clos' }, [EAU, MOUSSE])
      }
    }
  };

  /* ---- 32. Chez la dentiste ---- */
  const dent = (alt, d, m, plus = [], bulles, soigne = true) => image('dentiste', alt,
    [pose('siegeDentiste', 236, 296, { s: 1.12 }), { qui: 'moi', x: 214, y: 344, penche: -22, air: 'parle', ...m }, lui('dentiste', { x: 338, y: 344, ...(soigne ? { loin: { la: [238, 196], coude: 1 } } : {}), ...d })].concat(soigne ? [pose('outilDent', 214, 190), avec('dentiste', 240, 196, 190, { pouce: 1 })] : [], plus), bulles);
  const S32 = {
    situation: dent('Chez la dentiste. J’ai la bouche ouverte. Elle tient un petit outil.', { air: 'neutre', yeux: [2, 2] }, { air: 'fatigue' }),
    gestes: {
      A: geste({ loin: 'salut', x: 92, air: 'neutre' }),
      B: mini({ x: 70, loin: { la: [124, 112], coude: 1 } }, [pose('balle', 146, 106, { s: 1.6 }), avec('moi', 124, 112, 0, { s: .74 })]),
      C: mini({ x: 66, air: 'fache' }, [avec('dentiste', 158, 76, 184, { forme: 'un', s: 1.7, pouce: 1 }), pose('sursaut', 112, 52, { s: .8 })]),
      D: mini({ x: 58, air: 'fache', loin: { m: [92, -100], coude: 1, main: 'ouverte', angle: -10 } }, [pose('outilDent', 170, 92, { s: 1.1 })])
    },
    suites: {
      A: dent('J’ai la main levée. La dentiste a baissé son outil. Elle me parle.', { air: 'content' }, { air: 'neutre', pres: 'salut' }, [], { dentiste: { x: 360 } }, false),
      B: dent('Je serre une balle dans ma main. La dentiste soigne ma dent.', { air: 'content', yeux: [2, 2] }, { air: 'fatigue', pres: { la: [200, 300], coude: 1 } }, [pose('balle', 214, 304, { s: 1.2 }), avec('moi', 202, 304, 0)]),
      C: dent('La dentiste retire sa main. Elle a mal.', { x: 366, air: 'mal', loin: { m: [50, -128], coude: 1, main: 'ouverte', angle: -80 } }, { air: 'fache' }, [pose('sursaut', 296, 160)], { dentiste: { x: 380 } }, false),
      D: dent('Je pousse le bras de la dentiste. L’outil est près de ma joue. Elle a l’air surprise.', { air: 'surpris' }, { air: 'mal', loin: { la: [272, 238], coude: 1 } }, [pose('aie', 150, 128, { s: 1.3 })])
    },
    si: {
      situation: dent('Chez la dentiste. Je serre les yeux. J’ai mal.', { air: 'neutre', yeux: [2, 2] }, { air: 'mal' }, [pose('aie', 150, 126, { s: 1.4 })]),
      suites: {
        A: dent('J’ai la main levée. La dentiste me parle doucement.', { air: 'content' }, { air: 'inquiet', pres: 'salut' }, [], { dentiste: { x: 360 } }, false),
        B: dent('Je serre une balle. J’ai toujours mal. La dentiste continue.', { air: 'neutre', yeux: [2, 2] }, { air: 'mal', pres: { la: [200, 300], coude: 1 } }, [pose('balle', 214, 304, { s: 1.2 }), avec('moi', 202, 304, 0), pose('aie', 150, 126, { s: 1.4 })])
      }
    }
  };

  /* ---- 33. Le docteur est en retard ---- */
  const SIEGE = pose('fauteuilAttente', 122, 260), SIEGE2 = pose('fauteuilAttente', 222, 260);
  const attend = o => ({ qui: 'moi', x: 122, y: 254, s: .68, jambes: 'assis', pres: 'genoux', ...o });
  const PORTE = o => pose('porteMaison', 396, 298, { s: 1.08, dedans: true, ...o });
  const lit = [pose('livre', 176, 214, { s: .8 }), avec('moi', 158, 220, -10, { s: .68 })];
  const S33 = {
    situation: image('attente', 'Une salle d’attente. Je regarde l’horloge. La porte du docteur est fermée.', [PORTE(), SIEGE, SIEGE2, attend({ air: 'inquiet', tete: -5, yeux: [2, -3] })]),
    gestes: {
      A: mini({ x: 66, tete: 6, yeux: [2, 3], loin: { la: [112, 116], coude: 1 } }, [pose('livre', 140, 108, { s: 1.1 }), avec('moi', 112, 116, 0, { s: .74 })]),
      B: avecBulle({ air: 'parle' }, { taille: 21, max: 90 }),
      C: { plan: [pose('porteMaison', 140, 145, { s: .66 }), entier(80, { loin: { la: [112, 87], coude: 1 } })] },
      D: { plan: [{ qui: 'moi', x: 104, y: 98, s: .39, jambes: 'marche', pres: 'marche', regard: -1 }] }
    },
    suites: {
      A: image('attente', 'Je lis un livre. La porte du docteur est fermée.', [PORTE(), SIEGE, SIEGE2, attend({ air: 'content', tete: 6, yeux: [1, 3], loin: { la: [160, 222], coude: 1 } }), ...lit]),
      B: image('attente', 'Une personne qui travaille ici me répond.', [SIEGE, SIEGE2, attend({ air: 'content' }), pied('soignante', 352, { regard: -1, air: 'content', loin: { m: [70, -90], coude: 1, main: 'ouverte', angle: -30 } })], { soignante: { x: 330 } }),
      C: image('cabinet', 'Le docteur est avec une dame. Je suis à la porte. Il me parle.', [lui('dame', { x: 408, y: 350, s: .84, air: 'surpris' }), { qui: 'docteur', x: 284, y: 350, s: .84, regard: -1, air: 'surpris', loin: 'stop' }, { qui: 'moi', x: 84, y: 350, s: .84, air: 'gene' }], { docteur: { x: 268, max: 230 } }),
      D: image('attente', 'Le docteur regarde dans la salle d’attente. Les sièges sont vides.', [PORTE({ ouverte: true }), SIEGE, SIEGE2, pied('docteur', 320, { regard: -1, air: 'inquiet' })])
    },
    si: {
      gestes: { C: { plan: [pose('porteMaison', 136, 145, { s: .66, ouverte: true, dedans: true }), entier(66, { jambes: 'marche', pres: 'marche' })] } },
      situation: image('attente', 'Le docteur ouvre la porte et me regarde.', [PORTE({ ouverte: true }), SIEGE, SIEGE2, attend({ air: 'content' }), pied('docteur', 344, { regard: -1, air: 'content', loin: { m: [72, -86], coude: 1, main: 'tendue' } })], { docteur: { x: 330 } }),
      suites: {
        A: image('attente', 'Je lis un livre. Le docteur attend à la porte.', [PORTE({ ouverte: true }), SIEGE, SIEGE2, attend({ tete: 6, yeux: [1, 3], loin: { la: [160, 222], coude: 1 } }), ...lit, pied('docteur', 344, { regard: -1, air: 'inquiet' })], { docteur: { x: 330 } }),
        B: image('attente', 'Je suis debout devant mon siège. Le docteur attend à la porte et sourit.', [PORTE({ ouverte: true }), SIEGE, SIEGE2, pied('moi', 176, { air: 'content' }), pied('docteur', 344, { regard: -1, air: 'content' })], { moi: { x: 170 } }),
        C: image('cabinet', 'Je suis avec le docteur. Il me sourit.', [lui('docteur', { air: 'content' }), moi({ air: 'content' })]),
        D: image('attente', 'Le docteur est à la porte. Mon siège est vide.', [PORTE({ ouverte: true }), SIEGE, SIEGE2, pied('docteur', 330, { regard: -1, air: 'triste' })])
      }
    }
  };

  /* ---- 34. On sonne à la porte ---- */
  const ENTREE = o => pose('porteMaison', 384, 298, { s: 1.14, ...o });
  const SONNE = pose('sursaut', 290, 92, { s: 1.1 });
  const S34 = {
    situation: image('couloir', 'Chez moi, devant la porte fermée. On sonne. Je souris.', [ENTREE(), SONNE, pied('moi', 160, { air: 'ravi' })]),
    gestes: {
      A: { plan: [pose('porteMaison', 140, 145, { s: .66 }), entier(80, { air: 'content', loin: { la: [112, 87], coude: 1 } })] },
      B: avecBulle({ air: 'parle' }, { taille: 23 }),
      C: { plan: [{ qui: 'moi', x: 104, y: 112, s: .52, air: 'gene' }, pose('fauteuil', 100, 104, { s: .72 })] },
      D: { plan: [pose('porteMaison', 148, 145, { s: .66 }), entier(54)] }
    },
    suites: {
      A: image('couloir', 'La porte est ouverte. Samir et Léa entrent. On sourit.', [ENTREE({ ouverte: true }), pied('lea', 392, { regard: -1, air: 'ravi' }), pied('samir', 304, { regard: -1, air: 'ravi', loin: 'salut' }), pied('moi', 130, { air: 'ravi', loin: { m: [76, -90], coude: 1, main: 'ouverte', angle: -30 } })], { moi: { x: 128 } }),
      B: image('couloir', 'Je marche vers la porte fermée.', [ENTREE(), pied('moi', 210, { air: 'parle', jambes: 'marche', pres: 'marche' })], { moi: { x: 190 } }),
      C: image('couloir', 'Je suis derrière un fauteuil. La porte est fermée. Quelqu’un m’appelle.', [ENTREE(), pied('moi', 128, { y: 262, air: 'gene' }), pose('fauteuil', 124, 244, { s: .8 })], { samir: { ancre: [350, 116], x: 330, y: 22 } }),
      D: image('palier', 'Dehors, Samir et Léa sont devant la porte fermée.', [pose('porteMaison', 392, 298, { s: 1.1 }), pied('samir', 124, { air: 'inquiet' }), pied('lea', 232, { air: 'inquiet', pres: 'joue' })])
    },
    si: {
      situation: image('couloir', 'Chez moi, devant la porte fermée. On sonne. J’ai l’air surpris.', [ENTREE(), SONNE, pied('moi', 160, { air: 'surpris' })]),
      suites: {
        A: image('couloir', 'La porte est ouverte. Une personne me parle. J’ai l’air inquiet.', [ENTREE({ ouverte: true }), pied('inconnue', 352, { regard: -1, air: 'content' }), pied('moi', 130, { air: 'inquiet' })], { inconnue: { x: 330 } }),
        B: image('palier', 'Dehors, une personne attend devant la porte fermée.', [pose('porteMaison', 392, 298, { s: 1.1 }), pied('inconnue', 210)], { moi: { ancre: [356, 120], x: 340, y: 22 } }),
        C: image('couloir', 'Je suis derrière un fauteuil. La porte est fermée.', [ENTREE(), pied('moi', 128, { y: 262, air: 'gene' }), pose('fauteuil', 124, 244, { s: .8 })]),
        D: image('palier', 'Dehors, une personne s’éloigne. La porte est fermée.', [pose('porteMaison', 392, 298, { s: 1.1 }), pied('inconnue', 150, { regard: -1, jambes: 'marche', pres: 'marche' })])
      }
    }
  };

  /* ---- 35. La dernière part ---- */
  const trois = (alt, m, l, s, plus, bulles) => image('salon', alt,
    [{ qui: 'samir', x: 70, y: 350, s: .86, air: 'content', ...s }, { qui: 'moi', x: 204, y: 350, s: .86, ...m }, lui('lea', { x: 400, y: 350, s: .86, air: 'content', ...l }), TABLE, ...plus], bulles);
  const PART = (x = 298) => pose('part', x, 292, { s: 1.3 });
  const PARTS = pose('parts', 298, 292, { s: 1.3 });
  const vers = { yeux: [2, 3] };
  const S35 = {
    situation: trois('Une table chez moi. Samir et Léa regardent la dernière part de gâteau. Moi aussi.', vers, vers, vers, [PART()]),
    gestes: {
      A: { plan: [pose('parts', 100, 104, { s: 1.6 })] },
      B: avecBulle({ air: 'parle' }, { taille: 22, max: 90 }),
      C: mini({ x: 100, air: 'gene', regard: -1, yeux: [2, 0], pres: { la: [128, 128], coude: -1 } }, [pose('part', 152, 124, { s: 1.2 }), avec('moi', 128, 126, 0, { s: .74 })]),
      D: mini({ x: 70, air: 'ravi', loin: { la: [112, 98], coude: 1 } }, [pose('part', 142, 96, { s: 1.2 }), avec('moi', 114, 98, 0, { s: .74 })])
    },
    suites: {
      A: trois('Il y a trois petits morceaux dans l’assiette. Tout le monde sourit.', { air: 'ravi' }, { air: 'ravi' }, { air: 'ravi' }, [PARTS]),
      B: trois('Je montre le gâteau. Léa lève la main. Samir secoue la tête.', { air: 'parle' }, { air: 'ravi', loin: 'salut' }, { regard: 1 }, [PART()], { moi: { x: 190 }, lea: { x: 330 } }),
      C: trois('L’assiette est derrière moi. Samir regarde la table vide.', { air: 'gene' }, { air: 'surpris', ...vers }, { air: 'surpris', ...vers }, [], { samir: { x: 100, max: 160 } }),
      D: trois('L’assiette est vide. Je souris. Léa a l’air triste.', { air: 'ravi' }, { air: 'triste', ...vers }, { air: 'neutre' }, [pose('miettes', 298, 292, { s: 1.3 })])
    },
    si: {
      situation: trois('Une table chez moi. Il reste une part de gâteau. Léa a une main sur le ventre.', vers, { pres: 'ventre' }, {}, [PART()], { lea: { x: 380 } }),
      suites: {
        A: trois('Il reste deux morceaux dans l’assiette. Samir et Léa ne les prennent pas.', { air: 'neutre' }, { air: 'gene' }, { air: 'gene' }, [PARTS]),
        B: trois('Je montre le gâteau. Léa me répond et sourit.', { air: 'parle' }, { loin: 'stop' }, {}, [PART()], { moi: { x: 170 }, lea: { x: 380 } }),
        D: trois('L’assiette est vide. Tout le monde sourit.', { air: 'ravi' }, {}, {}, [pose('miettes', 298, 292, { s: 1.3 })])
      }
    }
  };

  /* ---- 36. Samir prend mon avion ---- */
  const HAUT = pose('haut', 240, 82, { s: 1.1 });
  const samir = (alt, s, m, plus = [], bulles) => duo('piece', alt, { qui: 'samir', ...s }, m, plus, bulles);
  const tientAvion = { loin: { la: [278, 216], coude: 1 } }, AVION = [pose('avion', 254, 204, { s: 1.15 }), avec('samir', 282, 216, 190, { pouce: 1 })];
  const POSE = [HAUT, pose('avion', 240, 68, { s: 1 })], MANETTE = [pose('manette', 262, 232, { s: 1.1 }), avec('samir', 288, 234, 184, { pouce: 1 })];
  const S36 = {
    situation: samir('Samir tient mon avion rouge. J’ai l’air inquiet.', { air: 'ravi', ...tientAvion }, { air: 'inquiet' }, [HAUT, ...AVION]),
    gestes: {
      A: avecBulle({ air: 'parle' }, { taille: 21, max: 92 }),
      B: mini({ x: 58, air: 'content', loin: { la: [116, 110], coude: 1 } }, [pose('manette', 146, 104, { s: 1.3 }), avec('moi', 116, 112, 0, { s: .74 })]),
      C: mini({ x: 52, air: 'fache', loin: { la: [110, 88], coude: 1 } }, [pose('avion', 144, 84, { s: 1.1 }), avec('moi', 106, 88, 0, { s: .74 }), pose('sursaut', 134, 42)]),
      D: geste({ air: 'inquiet' })
    },
    suites: {
      A: samir('Mon avion est sur l’étagère. Samir me parle et sourit.', { air: 'content' }, { air: 'content' }, POSE, { samir: { x: 390, y: 40 } }),
      B: samir('Samir joue avec une manette. Mon avion est sur l’étagère.', { air: 'ravi', loin: { la: [286, 234], coude: 1 } }, { air: 'content' }, [...POSE, ...MANETTE]),
      C: samir('L’avion est cassé en deux. Samir et moi, on a l’air surpris.', { air: 'surpris' }, { air: 'surpris' }, [HAUT, TABLE, pose('avion', 240, 272, { casse: true, s: 1.2 })]),
      D: samir('Samir fait voler mon avion. J’ai l’air inquiet.', { air: 'ravi', loin: { la: [292, 154], coude: 1 } }, { x: 106, air: 'inquiet' }, [HAUT, pose('avion', 262, 142, { s: 1.15 }), avec('samir', 294, 154, 190, { pouce: 1 })], { moi: { x: 110 } })
    },
    si: {
      gestes: { C: avecBulle({ x: 46, air: 'crie', pres: 'crie' }, { taille: 24, max: 90, x: 144, y: 18, crie: true }) },
      situation: samir('Mon avion est sur l’étagère. Samir me parle et le montre.', { air: 'content', loin: { la: [280, 152], coude: 1, main: 'un' } }, { air: 'neutre' }, POSE, { samir: { x: 390, y: 14, max: 150 } }),
      suites: {
        A: samir('Samir tient mon avion à deux mains. Je souris.', { air: 'content', ...tientAvion }, { air: 'content' }, [HAUT, ...AVION], { samir: { x: 350 } }),
        C: samir('Je crie. Mon avion est sur l’étagère. Samir a peur.', { x: 376, air: 'inquiet', penche: -6, loin: 'stop' }, { air: 'crie', pres: 'crie' }, POSE, { moi: { crie: true, x: 106 } }),
        D: samir('Mon avion est sur l’étagère. Samir me regarde.', { air: 'inquiet' }, {}, POSE, { samir: { x: 390, y: 30 } })
      }
    }
  };

  /* ---- 37. J'ai besoin de calme ---- */
  const chezMoi = (alt, m, l, s, plus = [], bulles, decor = 'salon') => image(decor, alt,
    [{ qui: 'moi', x: 84, y: 350, s: .86, ...m }, { qui: 'samir', x: 286, y: 350, s: .86, regard: -1, air: 'ravi', ...s }, lui('lea', { x: 400, y: 350, s: .86, air: 'ravi', ...l }), ...plus], bulles);
  const REPOS = (nuit) => image('calme', 'Une pièce calme. Je me repose dans un fauteuil, les yeux fermés.', [pose('fauteuil', 240, 226), { qui: 'moi', x: 236, y: 252, s: .86, air: 'clos', jambes: 'assis', pres: 'genoux' }, pose('accoudoir', 184, 230)]);
  const NOIR = pose('nuit', 0, 0);
  const S37 = {
    situation: chezMoi('Chez moi. Samir et Léa parlent et rient. J’ai l’air fatigué.', { air: 'mal' }, {}, { tourne: true }, [pose('bruit', 206, 120), pose('notes', 346, 96)]),
    gestes: {
      A: avecBulle({ air: 'parle' }, { taille: 19, max: 90 }),
      B: { plan: [pose('fauteuil', 100, 92, { s: .58 }), { qui: 'moi', x: 98, y: 107, s: .4, air: 'clos', jambes: 'assis', pres: 'genoux' }, pose('accoudoir', 67, 95, { s: .5 })] },
      C: { plan: [pose('silhouette', 142, 100, { s: .39, droit: true }), { qui: 'moi', x: 70, y: 100, s: .39, jambes: 'marche', air: 'fache', loin: { la: [118, 56], coude: 1 } }] },
      D: { plan: [{ qui: 'moi', x: 100, y: 196, s: .74 }, { objet: 'nuit', x: 0, y: 0 }] }
    },
    suites: {
      A: image('couloir', 'Samir et Léa sont à la porte. Ils me font un signe.', [ENTREE({ ouverte: true }), pied('samir', 392, { regard: -1, air: 'content' }), pied('lea', 304, { regard: -1, air: 'content', loin: 'salut' }), pied('moi', 120, { air: 'content', loin: 'salut' })], { lea: { x: 270 } }),
      B: REPOS(),
      C: image('couloir', 'Je pousse Léa vers la porte ouverte. Elle a l’air triste.', [ENTREE({ ouverte: true }), pied('lea', 330, { regard: -1, air: 'triste' }), pied('moi', 226, { air: 'fache', penche: 6, jambes: 'marche', loin: { la: [300, 186], coude: 1 } })]),
      D: chezMoi('La pièce est toute sombre. Samir et Léa ont l’air surpris.', {}, { air: 'surpris' }, { air: 'surpris' }, [NOIR], { samir: { x: 300 } })
    },
    si: {
      situation: chezMoi('Le soir, chez moi. Samir et Léa parlent et rient. J’ai l’air fatigué.', { air: 'fatigue' }, {}, { tourne: true }, [pose('notes', 346, 96)], {}, 'calme'),
      suites: {
        A: chezMoi('Samir et Léa me font un signe de la main.', { air: 'content' }, { air: 'content', loin: 'salut' }, { air: 'content' }, [], { lea: { x: 360 } }, 'calme'),
        C: image('dehors', 'Il fait nuit. Léa est dehors, devant la maison. Elle a l’air triste.', [pied('lea', 236, { s: .54, y: 232, air: 'triste', regard: -1 })]),
        D: chezMoi('La pièce est toute sombre. Samir et Léa ont l’air surpris.', {}, { air: 'surpris' }, { air: 'surpris' }, [NOIR], { samir: { x: 300 } }, 'calme')
      }
    }
  };

  Dessins.ajouter({ 26: S26, 27: S27, 28: S28, 29: S29, 30: S30, 31: S31, 32: S32, 33: S33, 34: S34, 35: S35, 36: S36, 37: S37 }, {
    26: { B: 'Au revoir !' }, 27: { A: 'Un moment.', B: 'M’aider ?' }, 28: { A: 'Des pâtes !' }, 29: { B: 'C’est pris ?' }, 30: { B: 'Plus court.' },
    31: { A: 'Trop chaud !' }, 33: { B: 'C’est long ?' }, '33si': { B: 'J’arrive !' }, '36si': { A: 'Oui, attention !', C: 'Non !' }, 34: { B: 'J’arrive !' }, 35: { B: 'Qui en veut ?' }, 36: { A: 'Attention !' }, 37: { A: 'Besoin de repos.' }
  });
})();
