/* dessins.js — les images des scènes. Aucun texte affiché ici : les phrases et
   les bulles sont dans scenes.js. « alt » décrit l'image à qui ne la voit pas,
   sans donner la réponse.

   Pour chaque scène : la situation, mon geste pour chaque réponse, puis la
   suite de chaque réponse. « si » : les mêmes, quand une chose a changé.
   Voir theatre.js pour la façon de décrire un personnage. */
(function (global) {
  'use strict';

  const moi = o => ({ qui: 'moi', x: 122, ...o });
  const lui = (qui, o) => ({ qui, x: 358, regard: -1, ...o });
  /* Dans une vignette de 200 sur 150. */
  const geste = (o, reste) => ({ plan: [{ qui: 'moi', x: 100, y: 196, s: .74, ...o }], ...reste });
  const avecBulle = (o, bulle) => geste({ x: 50, ...o }, { bulles: { moi: { x: 138, y: 20, cote: true, ...bulle } } });

  /* ---- 1. À l'arrêt de bus ---- */
  const arret = (qui, nom) => ({
    A: { decor: 'bus', alt: `Je lève la main. ${nom} me regarde et sourit.`,
         plan: [lui(qui, { air: 'content', loin: qui === 'proche' ? 'salut' : 'repos' }), moi({ air: 'content', pres: 'salut' })] },
    B: { decor: 'bus', alt: `Je regarde ailleurs. ${nom} attend.`,
         plan: [lui(qui, { regard: qui === 'proche' ? -1 : 1, air: qui === 'proche' ? 'inquiet' : 'neutre' }), moi({ regard: -1 })] }
  });
  const SCENE1 = {
    situation: { decor: 'bus', alt: 'Un arrêt de bus. Je suis à gauche, une dame est à droite.', plan: [lui('dame'), moi({})] },
    gestes: {
      A: avecBulle({ air: 'parle', pres: 'salut', x: 58 }, { x: 150, taille: 17 }),
      B: geste({ regard: -1, yeux: [1, 0] }),
      C: geste({ air: 'clos', pres: 'ouvert', loin: 'ouvert' }),
      D: geste({ air: 'bisou', penche: 9, x: 88 })
    },
    suites: {
      ...arret('dame', 'La dame'),
      C: { decor: 'bus', alt: 'J’ouvre les bras vers la dame. Elle se penche en arrière, la main levée.',
           plan: [lui('dame', { x: 372, air: 'surpris', penche: -9, loin: 'stop' }), moi({ x: 186, air: 'clos', penche: 5, pres: 'enlace', loin: 'enlace' })] },
      D: { decor: 'bus', alt: 'Je me penche vers la dame pour l’embrasser. Elle se penche en arrière.',
           plan: [lui('dame', { x: 366, air: 'gene', penche: -11, loin: 'stop' }), moi({ x: 208, air: 'bisou', penche: 9 })] }
    },
    si: {
      situation: { decor: 'bus', alt: 'Un arrêt de bus. Je suis à gauche. {Maman} arrive à droite.', plan: [lui('proche', { air: 'content' }), moi({ air: 'content' })] },
      suites: {
        ...arret('proche', '{Maman}'),
        C: { decor: 'bus', alt: '{Maman} et moi, on se serre dans les bras, les yeux fermés.',
             plan: [lui('proche', { x: 281, air: 'clos', penche: 3, tete: 5 }), moi({ x: 207, air: 'clos', penche: 3, tete: 5, pres: { la: [299, 226], coude: 1 } }),
                    { objet: 'main', qui: 'proche', x: 168, y: 246, angle: -8, pouce: -1 }, { objet: 'coeur', x: 244, y: 70, s: 1.2 }] },
        D: { decor: 'bus', alt: 'J’embrasse {Maman} sur la joue. [Elle|Il] ferme les yeux et sourit.',
             plan: [lui('proche', { x: 292, air: 'clos', tete: -4 }), moi({ x: 207, air: 'bisou', penche: 7, pres: { la: [282, 236], coude: 1 } }), { objet: 'coeur', x: 252, y: 66, s: 1.2 }] }
      }
    }
  };

  /* ---- 2. Samir me fait signe ---- */
  const enFace = (qui, o) => ({ qui, x: 372, y: 142, s: .5, regard: -1, jambes: 'debout', ...o });
  const passants = [
    { qui: 'dame', x: 250, y: 142, s: .46, regard: -1, jambes: 'debout', air: 'surpris' },
    { qui: 'martin', x: 442, y: 142, s: .46, regard: -1, jambes: 'debout', air: 'surpris' }
  ];
  const deDos = { qui: 'moi', x: 92, y: 330, s: 1 };
  const SCENE2 = {
    situation: { decor: 'rue', alt: 'Une rue. Samir est sur le trottoir d’en face. Il lève la main vers moi.', plan: [enFace('samir', { air: 'content', loin: 'salut' }), { ...deDos }] },
    gestes: {
      A: geste({ air: 'content', loin: 'salut' }),
      B: avecBulle({ air: 'parle' }, {}),
      C: geste({ regard: -1, yeux: [2, -2] }),
      D: { plan: [{ qui: 'moi', x: 86, y: 196, s: .74, air: 'crie', pres: 'crie' }, { objet: 'bruit', x: 136, y: 52, s: 1.3 }] }
    },
    suites: {
      A: { decor: 'rue', alt: 'Je lève la main. Samir sourit, la main levée.', plan: [enFace('samir', { x: 352, y: 176, s: .72, air: 'ravi', loin: 'salut' }), { ...deDos, air: 'content', loin: 'salut' }] },
      B: { decor: 'rue', alt: 'Samir a traversé. On marche côte à côte.', plan: [{ qui: 'samir', x: 330, y: 236, s: .8, jambes: 'marche', air: 'ravi', pres: 'marche', tourne: true }, { qui: 'moi', x: 170, y: 236, s: .8, jambes: 'marche', air: 'content', pres: 'marche' }] },
      C: { decor: 'rue', alt: 'Samir baisse la main. Il a l’air inquiet. Au loin, je regarde ailleurs.',
           plan: [{ qui: 'moi', x: 92, y: 142, s: .5, regard: -1, jambes: 'debout' }, lui('samir', { x: 330, air: 'inquiet', loin: { m: [54, -46], coude: 1 } })], bulles: { samir: { max: 220 } } },
      D: { decor: 'rue', alt: 'Je crie, la main près de la bouche. Deux personnes se retournent. Samir a l’air gêné.',
           plan: [...passants, enFace('samir', { x: 346, y: 170, s: .66, air: 'gene', pres: 'joue' }), { ...deDos, air: 'crie', pres: 'crie' }], bulles: { moi: { crie: true, x: 110 } } }
    },
    si: {
      situation: { decor: 'rue', alt: 'Une rue. Un monsieur est sur le trottoir d’en face. Il lève la main.', plan: [enFace('monsieur', { air: 'content', loin: 'salut' }), { ...deDos }] },
      suites: {
        A: { decor: 'rue', alt: 'Le monsieur lève la main. Je lève la main aussi.', plan: [enFace('monsieur', { x: 372, air: 'content', loin: 'salut' }), { ...deDos, x: 110, air: 'content', loin: 'salut' }], bulles: { moi: { x: 120, ax: -4 } } },
        C: { decor: 'rue', alt: 'Le monsieur lève la main. Je garde les bras le long du corps.', plan: [enFace('monsieur', { x: 372, air: 'content', loin: 'salut' }), { ...deDos, x: 110 }], bulles: { moi: { x: 120, ax: -4 } } },
        B: { decor: 'rue', alt: 'Le monsieur est devant moi. Il a l’air surpris.', plan: [lui('monsieur', { x: 352, air: 'surpris' }), moi({ air: 'parle' })] },
        D: { decor: 'rue', alt: 'Je crie, la main près de la bouche. Deux personnes et le monsieur me regardent.',
             plan: [...passants, enFace('monsieur', { x: 346, y: 170, s: .66, air: 'surpris' }), { ...deDos, air: 'crie', pres: 'crie' }], bulles: { moi: { crie: true, x: 110 } } }
      }
    }
  };

  /* ---- 3. Chez le docteur. « bande » : ma main est bandée. ---- */
  function chezLeDocteur(bande) {
    const m = o => moi({ bande, ...o }), doc = o => lui('docteur', { x: 366, ...o }), offre = { la: [266, 254], coude: 1, main: 'tendue' };
    const ma = bande ? ' Ma main est bandée.' : '';
    return {
      situation: { decor: 'cabinet', alt: 'Le cabinet du docteur. Il me tend la main.' + ma, plan: [doc({ air: 'content', loin: offre }), m({ x: 116, air: bande ? 'inquiet' : 'neutre', pres: bande ? { m: [22, -86], coude: 1, angle: -10 } : 'repos', loin: bande ? { m: [10, -58], coude: -1, devant: true } : 'repos' })] },
      gestes: {
        A: geste({ x: 76, air: 'content', pres: { m: [62, -84], coude: 1, main: 'tendue' }, bande }),
        B: avecBulle({ air: 'parle', bande }, { taille: 21 }),
        C: geste({ x: 72, air: 'clos', pres: 'enlace', loin: 'enlace', bande }),
        D: geste({ tete: 9, yeux: [1, 3], pres: 'telephone', bande })
      },
      suites: {
        A: { decor: 'cabinet', alt: 'Le docteur et moi, on se serre la main.' + ma,
             plan: [doc({ x: 338, air: bande ? 'surpris' : 'content', loin: { la: [243, 254], coude: 1, main: 'tendue' } }), m({ x: 166, air: bande ? 'mal' : 'content', pres: { la: [236, 254], coude: 1, main: 'tendue' } })].concat(bande ? [{ objet: 'sursaut', x: 228, y: 226 }] : []) },
        B: { decor: 'cabinet', alt: 'Je parle au docteur, les bras le long du corps. Il sourit.' + ma, plan: [doc({ air: 'content' }), m({ air: 'content' })] },
        C: { decor: 'cabinet', alt: 'Je serre le docteur dans mes bras. Il se tient tout raide.' + ma, plan: [doc({ x: 292, air: 'gene', penche: -4, loin: { m: [38, -26], coude: -1 } }), m({ x: 212, air: 'clos', penche: 4, pres: { la: [304, 232], coude: 1 } })], bulles: { docteur: { x: 330 } } },
        D: { decor: 'cabinet', alt: 'Je regarde mon téléphone. Le docteur garde la main tendue.' + ma, plan: [doc({ air: 'inquiet', loin: offre }), m({ x: 112, tete: 9, yeux: [1, 3], pres: 'telephone' })] }
      }
    };
  }
  const SCENE3 = { ...chezLeDocteur(false), si: chezLeDocteur(true) };

  /* ---- 4. J'ai envie de rentrer ---- */
  const bruits = [{ objet: 'notes', x: 176, y: 128 }, { objet: 'notes', x: 292, y: 116, s: .9 }, { objet: 'bruit', x: 292, y: 178 }, { objet: 'bruit', x: 184, y: 182, retourne: true }];
  const auCalme = { decor: 'calme', alt: 'Une pièce calme. Je me repose dans un fauteuil, les yeux fermés.',
    plan: [{ objet: 'fauteuil', x: 240, y: 226 }, { qui: 'moi', x: 236, y: 252, s: .86, air: 'clos', jambes: 'assis', pres: 'genoux' }, { objet: 'accoudoir', x: 184, y: 230 }] };
  const SCENE4 = {
    situation: { decor: 'fete', alt: 'Une fête, avec de la musique et du monde. Je n’ai pas l’air bien. Léa sourit.', plan: [...bruits, lui('lea', { x: 378, air: 'ravi' }), moi({ x: 102, air: 'inquiet' })] },
    gestes: {
      A: avecBulle({ air: 'parle' }, { taille: 20 }),
      B: { plan: [{ objet: 'fauteuil', x: 100, y: 92, s: .58 }, { qui: 'moi', x: 98, y: 107, s: .4, air: 'clos', jambes: 'assis', pres: 'genoux' }, { objet: 'accoudoir', x: 67, y: 95, s: .5 }] },
      C: { plan: [{ objet: 'porte', x: 50, y: 129, s: 1.32 }, { qui: 'moi', x: 132, y: 106, s: .34, jambes: 'marche', pres: 'marche', regard: -1 }] },
      D: avecBulle({ x: 46, air: 'crie', pres: 'crie' }, { taille: 16.5, max: 200, x: 134, y: 14, crie: true })
    },
    suites: {
      A: { decor: 'fete', alt: 'Je parle à Léa. Elle me fait un signe de la main.', plan: [lui('lea', { x: 384, air: 'content', loin: 'salut' }), moi({ x: 112, air: 'content' })], bulles: { moi: { max: 200, x: 130 }, lea: { x: 392 } } },
      B: auCalme,
      C: { decor: 'fete', alt: 'Léa regarde autour d’elle. Elle a l’air inquiète. Je ne suis pas là.', plan: [lui('lea', { x: 330, air: 'inquiet', yeux: [2, -1], pres: 'joue' })] },
      D: { decor: 'fete', alt: 'Je crie. Léa a l’air surprise. La musique est coupée.', plan: [lui('lea', { x: 380, air: 'surpris' }), moi({ x: 112, air: 'crie', pres: 'crie' })], bulles: { moi: { crie: true, x: 130 } } }
    },
    si: {
      situation: { decor: 'fete', alt: 'Une fête, avec beaucoup de bruit. Je me bouche les oreilles, les yeux serrés. Léa est loin.',
        plan: [{ qui: 'lea', x: 404, y: 214, s: .5, regard: 1, jambes: 'debout', air: 'ravi' }, ...bruits, { objet: 'bruit', x: 324, y: 90, s: 1.3 }, moi({ x: 112, air: 'mal', pres: 'oreille', loin: 'oreille' })] },
      suites: {
        A: { decor: 'fete', alt: 'Je cherche Léa, les mains sur les oreilles. Elle est loin, elle me tourne le dos.',
             plan: [{ qui: 'lea', x: 432, y: 214, s: .46, regard: 1, jambes: 'debout', air: 'ravi' }, ...bruits, { objet: 'bruit', x: 344, y: 90, s: 1.3 }, { objet: 'bruit', x: 60, y: 84, s: 1.2, retourne: true }, moi({ x: 150, air: 'mal', penche: 6, tete: 6, pres: 'oreille', loin: 'oreille' })] },
        B: auCalme,
        C: { decor: 'dehors', alt: 'Je suis dehors, devant la maison. J’écris un message sur mon téléphone.', plan: [{ qui: 'moi', x: 210, y: 340, s: 1, tete: 7, yeux: [1, 3], air: 'content', pres: 'telephone' }, { objet: 'message', x: 286, y: 200, s: 1.1 }] }
      }
    }
  };

  const DESSINS = { 1: SCENE1, 2: SCENE2, 3: SCENE3, 4: SCENE4 };

  /* Ce que dit ma bulle dans la vignette d'une réponse : trop court pour lire
     toute la phrase, on la montre seulement quand elle tient. */
  const BULLES = { 1: { A: 'Bonjour !' }, 2: { B: 'Salut !' }, 3: { B: 'Bonjour.' }, 4: { A: 'Je rentre.', D: 'Taisez-vous !' } };

  const choisi = (id, si, quoi, cle) => {
    const d = DESSINS[id], v = si ? d.si : d;
    if (quoi === 'situation') return v.situation;
    return (v[quoi] && v[quoi][cle]) || d[quoi][cle];
  };

  /* s : ce que rend Scenes.situation. Une scène personnelle porte ses propres
     images ; muet : sans les bulles. */
  function situation(s, muet) {
    if (s.perso) return Images.carte(s.image, { muet: !s.bulles });
    const o = choisi(s.id, s.si, 'situation');
    return Theatre.dessiner(o, muet ? {} : s, Scenes.dire(o.alt));
  }
  function suite(s, cle, muet) {
    const r = s.reponses[cle];
    /* Sans image pour la suite, on garde celle de la situation. */
    if (s.perso) return Images.carte(r.imageSuite || s.image, { muet: !s.bulles });
    const o = choisi(s.id, s.si, 'suites', cle);
    return Theatre.dessiner(o, muet ? {} : r, Scenes.dire(o.alt));
  }
  /* Le dessin d'une scène livrée, repris dans « Mes scènes ». */
  function deScene([id, quoi, cle], muet) {
    const s = Scenes.situation(id, false);
    if (quoi === 'situation') return situation(s, muet);
    if (quoi === 'suite') return suite(s, cle, muet);
    const v = monGeste(s, cle, muet);
    v.classList.replace('vignette', 'case-dessin');
    return v;
  }
  /* Rend null si la réponse d'une scène personnelle n'a pas d'image. */
  function monGeste(s, cle, muet) {
    if (s.perso) {
      if (!s.reponses[cle].image) return null;
      const v = Images.carte(s.reponses[cle].image, { muet: !s.bulles });
      v.classList.replace('case-dessin', 'vignette');
      v.setAttribute('aria-hidden', 'true');
      return v;
    }
    /* « 9si » : les bulles du « Et si… ? », quand la réponse change. */
    const t = !muet && { ...BULLES[s.id], ...(s.si && BULLES[s.id + 'si']) }[cle];
    return Theatre.vignette(choisi(s.id, s.si, 'gestes', cle), t ? { dit: { moi: Scenes.dire(t) } } : {});
  }

  /* Les autres thèmes : dessins-2.js, dessins-3.js… En pied : les personnages
     entiers. avec() : une main posée par-dessus un objet qu'on tient. */
  const pied = (qui, x, o) => ({ qui, x, y: 240, s: .62, jambes: 'debout', ...o });
  const pose = (objet, x, y, o) => ({ objet, x, y, ...o });
  const avec = (qui, x, y, angle = 0, o) => ({ objet: 'main', qui, x, y, angle, ...o });
  const image = (decor, alt, plan, bulles) => ({ decor, alt, plan, bulles });
  /* Deux personnes qui se serrent dans les bras. */
  const enlace = (decor, qui, alt) => image(decor, alt, [lui(qui, { x: 281, air: 'clos', penche: 3, tete: 5 }), moi({ x: 207, air: 'clos', penche: 3, tete: 5, pres: { la: [299, 226], coude: 1 } }), avec(qui, 168, 246, -8, { pouce: -1 })]);
  /* Deux personnes face à face, puis ce qu'il y a devant elles. */
  const duo = (decor, alt, l, m, plus = [], bulles) => image(decor, alt, [lui(l.qui, l), moi(m), ...plus], bulles);
  /* Une vignette où je tiens quelque chose. */
  const mini = (o, plus = []) => ({ plan: [{ qui: 'moi', x: 50, y: 196, s: .74, ...o }, ...plus] });
  /* Une vignette où je suis en entier devant une porte : la porte (s .66,
     y 145) est toujours plus haute que moi. */
  const entier = (x, o) => ({ qui: 'moi', x, y: 105, s: .35, jambes: 'debout', ...o });
  const TABLE = pose('table', 240, 296, { l: 560 });
  function ajouter(images, bulles) { Object.assign(DESSINS, images); Object.assign(BULLES, bulles); }

  global.Dessins = { situation, suite, geste: monGeste, deScene, ajouter, outils: { moi, lui, geste, avecBulle, pied, pose, avec, image, enlace, duo, mini, entier, TABLE } };
})(window);
