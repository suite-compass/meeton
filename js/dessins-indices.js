/* dessins-indices.js — les images du jeu Indices. Les phrases sont dans
   indices.js. « alt » décrit ce qu'on voit, sans dire ce que ça veut dire.

   Pour chaque signe : l'image, ce qu'on peut toucher (dans le même ordre que
   « zones »), une vignette pour chaque sens, et moi qui demande. Le visage
   reste neutre quand le signe est ailleurs : il donnerait la réponse. */
(function () {
  'use strict';

  const { moi, lui, pied, pose, image } = Dessins.outils;
  const { trait, plein } = Theatre.outils;

  Theatre.ajouter({
    objets: {
      cadenas: () => trait('M-12-6V-18C-12-36 12-36 12-18V-6', 9) + trait('M-12-6V-18C-12-36 12-36 12-18V-6', 4, '#C9D4E0') + plein('M-21-8H21V24H-21Z', '#F4C24A', 3) + trait('M0 4V13', 6),
      oreille: () => plein('M-18 22C-24 0-38-16-30-38-22-60 16-62 26-38 34-16 14-6 10 12 6 34-12 36-18 22Z', '#F0C3A2', 3) + trait('M-14-22C-14-40 12-42 13-26 13-14 2-12 0 0', 3),

      recul: () => trait('M0 0H20M-6 14H16M2 28H20', 4, '#8B6FA8')
    }
  });

  /* ---- Les vignettes, 200 sur 150 ---- */
  const petit = (qui, o) => ({ qui, x: 52, y: 198, s: .74, ...o });
  const tout = (qui, x, o) => ({ qui, x, y: 101, s: .37, jambes: 'debout', ...o });
  const SENS = {
    partir: q => ({ plan: [pose('porte', 148, 129, { s: 1.32, retourne: true }), tout(q, 62, { y: 106, s: .34, jambes: 'marche', pres: 'marche' })] }),
    ennui: q => ({ plan: [petit(q, { yeux: [1, -3], tete: -5 })], pense: '…' }),
    danse: q => ({ plan: [pose('notes', 24, 60, { s: 1.3 }), petit(q, { x: 100, air: 'ravi', pres: 'ouvert', loin: 'ouvert' }), pose('notes', 160, 52, { s: 1.3 })] }),
    froid: q => ({ plan: [petit(q, { x: 100, air: 'mal', pres: 'croises', loin: 'croises' }), pose('flocon', 32, 40, { s: 1.3 }), pose('flocon', 168, 52, { s: 1.5 }), pose('flocon', 26, 108), pose('flocon', 178, 112, { s: 1.1 })] }),
    dort: q => ({ plan: [petit(q, { air: 'clos', tete: 11 })], pense: 'Zzz' }),
    cherche: q => ({ plan: [petit(q, { x: 62, air: 'surpris', yeux: [2, 2] }), pose('sac', 152, 134, { s: 1.15 })] }),
    pres: q => ({ plan: [tout(q, 116, { regard: -1, air: 'gene' }), tout('moi', 88, {})] }),
    passe: q => ({ plan: [tout(q, 158, { regard: -1 }), tout('client', 72, { jambes: 'marche', pres: 'marche' })] }),
    faim: q => ({ plan: [petit(q, { x: 58, yeux: [2, 2], air: 'content' }), pose('gateau', 146, 122, { s: .95 })] }),
    calin: q => ({ plan: [petit(q, { x: 82, air: 'clos', pres: 'enlace', loin: 'enlace' }), pose('coeur', 164, 42, { s: 1.6 })] }),
    bruit: q => ({ plan: [petit(q, { x: 100, air: 'mal' }), pose('bruit', 146, 52, { s: 1.4 }), pose('bruit', 54, 52, { s: 1.4, retourne: true }), pose('bruit', 152, 104, { s: 1.2 }), pose('bruit', 48, 104, { s: 1.2, retourne: true })] }),
    oreille: () => ({ plan: [pose('oreille', 88, 88, { s: 1.35 }), pose('aie', 134, 46, { s: 1.5 }), pose('aie', 142, 92, { s: 1.5 })] }),
    musique: q => ({ plan: [petit(q, { x: 62, air: 'ravi' }), pose('notes', 122, 72, { s: 1.7 }), pose('notes', 162, 112, { s: 1.7 }), pose('notes', 168, 52, { s: 1.2 })] }),
    bonjour: q => ({ plan: [petit(q, { x: 58, air: 'content', pres: 'salut' })], dit: 'Bonjour !' }),
    autre: q => ({ plan: [tout('cliente', 162, { regard: -1, loin: 'salut', air: 'content' }), tout(q, 46, { loin: 'salut', air: 'content' })] }),
    triste: q => ({ plan: [petit(q, { x: 100, air: 'triste' }), pose('larme', 97, 74, { s: 1.1 })] }),
    fort: () => ({ plan: [petit('moi', { x: 58, air: 'parle' }), pose('muet', 148, 74, { s: 1.5 })] }),
    secret: q => ({ plan: [petit(q, { x: 58, air: 'clos' }), pose('cadenas', 148, 84, { s: 1.5 })] }),
    crie: () => ({ plan: [petit('moi', { x: 74, air: 'crie', pres: 'crie' }), pose('bruit', 128, 52, { s: 1.5 }), pose('bruit', 134, 104, { s: 1.3 })] }),
    chaud: q => ({ plan: [petit(q, { x: 84, air: 'mal' }), pose('soleil', 158, 42, { s: 1.25 }), pose('goutte', 62, 44, { s: 1.3 }), pose('goutte', 118, 74, { s: 1.3 })] }),
    fache: q => ({ plan: [petit(q, { x: 100, air: 'fache' }), pose('bruit', 146, 46, { s: 1.2 })] }),
    lit: q => ({ plan: [petit(q, { x: 54, air: 'fronce', yeux: [2, 2] }), pose('journal', 148, 78, { s: 1.3 }), pose('question', 150, 32, { s: .7 })] }),
    heureux: q => ({ plan: [petit(q, { x: 100, air: 'ravi' }), pose('coeur', 40, 48, { s: 1.6 }), pose('coeur', 164, 56, { s: 1.6 })] }),
    gene: q => ({ plan: [petit(q, { x: 84, air: 'gene', pres: 'joue', yeux: [-2, 2] }), pose('sursaut', 134, 50, { s: 1.1 })] }),
    blague: q => ({ plan: [petit(q, { yeux: [1, -3], air: 'content' })], pense: 'Ha\u00a0ha !' }),
    ventre: q => ({ plan: [tout(q, 88, { air: 'mal', pres: 'ventre', loin: 'ventre' }), pose('aie', 122, 70, { s: 1.3 })] }),
    attend: q => ({ plan: [tout(q, 52, {}), pose('horloge', 104, 40, { s: .8 }), tout('client', 164, { regard: -1, jambes: 'marche', pres: 'marche' })] }),
    pense: q => ({ plan: [petit(q, { yeux: [1, -3], pres: 'joue' })], pense: '?' }),
    appelle: q => ({ plan: [petit(q, { x: 50, air: 'crie', pres: 'crie' })], dit: 'Hé !' }),
    donne: q => ({ plan: [tout(q, 158, { regard: -1, loin: { la: [118, 66], coude: 1, main: 'tendue' } }), tout('moi', 42, { loin: { la: [82, 66], coude: 1 } }), pose('paquet', 98, 62, { s: .8 })] })
  };

  /* ---- Les images ----
     zones : [x, y, largeur, hauteur], assez grandes pour le doigt. */
  const SIGNES = {
    montre: {
      sens: ['partir', 'ennui', 'danse', 'froid'], qui: 'martin',
      vu: image('atelier', 'Un atelier d’arts plastiques. Monsieur Martin a le bras plié devant lui. Il baisse les yeux vers la montre à son poignet.',
        [pose('carton', 92, 306, { s: 1.1 }), lui('martin', { x: 372, y: 372, s: 1.22, tete: 10, yeux: [2, 4], pres: { m: [46, -102], coude: 1, tient: 'montre' } })]),
      zones: [[296, 190, 112, 96], [144, 18, 164, 112], [26, 238, 134, 96]],
      demande: image('atelier', 'Je parle à Monsieur Martin. Il me regarde.', [lui('martin'), moi({ air: 'parle' })])
    },
    baille: {
      sens: ['dort', 'ennui', 'danse', 'cherche'], qui: 'proche',
      vu: image('cuisine', 'Une cuisine. {Maman} a la bouche grande ouverte et les yeux fermés, une main près de la bouche.',
        [{ qui: 'proche', x: 140, air: 'fatigue', tete: -5, pres: { m: [-16, -150], coude: -1, dessus: true, angle: -50 } }]),
      zones: [[92, 104, 104, 100], [228, 30, 100, 94], [360, 58, 104, 200]],
      demande: image('cuisine', 'Je parle à {Maman}. [Elle|Il] me regarde.', [lui('proche'), moi({ air: 'parle' })])
    },
    recule: {
      sens: ['pres', 'passe', 'faim', 'calin'], qui: 'dame',
      vu: image('bus', 'Un arrêt de bus. La dame est devant moi. Un de ses pieds part en arrière et son corps se penche.',
        [pied('dame', 178, { y: 232, s: .76, regard: -1, penche: -7, jambes: 'marche' }), pied('moi', 82, { y: 232, s: .76 }), pose('recul', 232, 262)]),
      zones: [[128, 226, 132, 108], [212, 0, 96, 92], [334, 146, 104, 120]],
      demande: image('bus', 'Je parle à la dame. Il y a plus de place entre nous.', [lui('dame', { x: 372 }), moi({ x: 108, air: 'parle' })])
    },
    oreilles: {
      sens: ['bruit', 'oreille', 'faim', 'musique'], qui: 'lea',
      vu: image('salon', 'Un salon. Léa a les deux mains posées sur ses oreilles.', [{ qui: 'lea', x: 240, air: 'neutre', yeux: [0, 1], pres: 'oreille', loin: 'oreille' }]),
      zones: [[164, 96, 156, 110], [34, 26, 104, 92], [374, 176, 102, 104]],
      demande: image('salon', 'Je parle doucement à Léa. Elle me regarde.', [lui('lea'), moi({ air: 'parle' })])
    },
    main: {
      sens: ['bonjour', 'autre', 'froid', 'triste'], qui: 'monsieur',
      vu: image('rue', 'Une rue. De l’autre côté, un monsieur a la main levée.', [{ qui: 'monsieur', x: 340, y: 146, s: .56, regard: -1, jambes: 'debout', loin: 'salut' }]),
      zones: [[252, 4, 96, 94], [170, 212, 190, 90], [8, 98, 110, 90]],
      demande: image('rue', 'Je suis plus près du monsieur. Je lui parle.', [lui('monsieur'), moi({ air: 'parle' })], { moi: { x: 150, max: 230 } })
    },
    doigt: {
      sens: ['fort', 'secret', 'froid', 'crie'], qui: 'diallo',
      vu: image('palier', 'Un palier, devant une porte. Madame Diallo a un doigt posé sur sa bouche.',
        [pose('porteLea', 392, 274), { qui: 'diallo', x: 226, pres: { m: [14, -138], coude: 1, dessus: true, main: 'un', angle: -88, pouce: -1 } }]),
      zones: [[184, 128, 104, 98], [18, 48, 100, 92], [330, 62, 124, 212]],
      demande: image('palier', 'Je parle à Madame Diallo. Elle me regarde.', [lui('diallo'), moi({ air: 'parle' })])
    },
    tete: {
      sens: ['triste', 'pense', 'danse', 'appelle'], qui: 'samir',
      vu: image('parc', 'Un parc. Samir a la tête penchée vers le bas. Il regarde le sol.',
        [pose('sac', 96, 314, { s: 1.35 }), { qui: 'samir', x: 236, tete: 17, baisse: 6, yeux: [2, 4] }]),
      zones: [[186, 100, 122, 104], [356, 6, 98, 96], [44, 222, 104, 104]],
      demande: image('parc', 'Je parle à Samir. Il lève les yeux vers moi.', [lui('samir'), moi({ air: 'parle' })])
    },
    tendue: {
      sens: ['bonjour', 'donne', 'dort', 'partir'], qui: 'vendeuse',
      vu: image('magasin', 'Un magasin. La vendeuse est devant moi. Son bras est tendu vers moi, la main ouverte.',
        [lui('vendeuse', { x: 366, loin: { la: [266, 252], coude: 1, main: 'tendue' } }), moi({ x: 92 })]),
      zones: [[212, 206, 104, 92], [140, 62, 130, 122], [338, 230, 100, 104]],
      demande: image('magasin', 'Je parle à la vendeuse. Elle m’écoute.', [lui('vendeuse'), moi({ air: 'parle' })])
    },
    bras: {
      sens: ['froid', 'fache', 'faim', 'danse'], qui: 'samir',
      vu: image('parc', 'Un parc. Samir a les deux bras croisés devant lui.', [pose('banc', 118, 270, { s: .68 }), { qui: 'samir', x: 268, pres: 'croises', loin: 'croises' }]),
      zones: [[206, 218, 124, 80], [390, 118, 88, 110], [34, 210, 140, 112]],
      demande: image('parc', 'Je parle à Samir. Il me regarde.', [lui('samir', { pres: 'croises', loin: 'croises' }), moi({ air: 'parle' })])
    },
    sourcils: {
      sens: ['lit', 'fache', 'dort', 'calin'], qui: 'cliente',
      vu: image('attente', 'Une salle d’attente. La cliente a les sourcils baissés, serrés l’un contre l’autre.', [{ qui: 'cliente', x: 210, y: 372, s: 1.22, air: 'fronce' }]),
      zones: [[158, 92, 116, 96], [20, 14, 104, 86], [0, 178, 76, 104]],
      demande: image('attente', 'Je parle à la cliente. Elle me regarde.', [lui('cliente'), moi({ air: 'parle' })])
    },
    larmes: {
      sens: ['triste', 'heureux', 'cherche', 'faim'], qui: 'lea',
      vu: image('calme', 'Une pièce calme. Léa a des larmes sur les joues.', [{ qui: 'lea', x: 236, y: 372, s: 1.22 }, pose('larme', 229, 164, { s: 1.25 }), pose('larme', 266, 166, { s: 1.2 }), pose('larme', 226, 186, { s: .9 })]),
      zones: [[186, 104, 112, 108], [346, 72, 80, 110], [44, 40, 104, 122]],
      demande: image('calme', 'Je parle doucement à Léa. Elle me regarde.', [lui('lea'), moi({ air: 'parle' })])
    },
    rouge: {
      sens: ['chaud', 'gene', 'ennui', 'cherche'], qui: 'martin',
      vu: image('cafe', 'Un café. Monsieur Martin a les joues toutes rouges.', [{ qui: 'martin', x: 236, y: 372, s: 1.22 }, pose('rouge', 236, 372, { s: 1.22 })]),
      zones: [[184, 114, 116, 90], [320, 36, 140, 96], [28, 26, 128, 118]],
      demande: image('cafe', 'Je parle à Monsieur Martin. Il me regarde.', [lui('martin'), pose('rouge', 358, 340, { retourne: true }), moi({ air: 'parle' })])
    },
    rire: {
      sens: ['heureux', 'blague', 'oreille', 'froid'], qui: 'coiffeuse',
      vu: image('coiffeur', 'Chez le coiffeur. La coiffeuse a la bouche grande ouverte, les coins vers le haut.', [{ qui: 'coiffeuse', x: 236, y: 372, s: 1.22, air: 'ravi', tete: -4 }]),
      zones: [[186, 124, 112, 88], [328, 22, 116, 140], [20, 146, 116, 84]],
      demande: image('coiffeur', 'Je parle à la coiffeuse. Elle me regarde et sourit.', [lui('coiffeuse', { air: 'content' }), moi({ air: 'parle' })])
    },
    ventre: {
      sens: ['ventre', 'faim', 'appelle', 'danse'], qui: 'proche',
      vu: image('salon', 'Un salon. {Maman} a une main posée sur son ventre.', [{ qui: 'proche', x: 240, pres: 'ventre' }]),
      zones: [[188, 256, 116, 80], [34, 28, 104, 90], [398, 170, 82, 110]],
      demande: image('salon', 'Je parle à {Maman}. [Elle|Il] me regarde.', [lui('proche', { pres: 'ventre' }), moi({ air: 'parle' })])
    },
    regard: {
      sens: ['partir', 'attend', 'froid', 'musique'], qui: 'dame',
      vu: image('couloir', 'Un couloir. La dame a la tête et les yeux tournés vers la porte.', [pose('porteMaison', 388, 298, { s: 1.14 }), { qui: 'dame', x: 196, yeux: [3, 0] }]),
      zones: [[158, 112, 90, 82], [26, 48, 92, 78], [2, 180, 76, 100]],
      demande: image('couloir', 'Je parle à la dame. Elle me regarde.', [lui('dame'), moi({ air: 'parle' })])
    },
    souffle: {
      sens: ['dort', 'chaud', 'calin', 'bonjour'], qui: 'vendeur',
      vu: image('magasin', 'Un magasin. Le vendeur a la bouche ronde. De l’air en sort.', [pose('cartons', 398, 306, { s: 1.15 }), { qui: 'vendeur', x: 200, air: 'souffle' }, pose('souffle', 232, 177, { s: 1.15 })]),
      zones: [[182, 130, 104, 82], [300, 66, 170, 124], [150, 236, 100, 96]],
      demande: image('magasin', 'Je parle au vendeur. Il m’écoute.', [lui('vendeur'), moi({ air: 'parle' })])
    }
  };

  const dire = t => Scenes.dire(t);
  Dessins.signe = s => { const o = SIGNES[s.id].vu; return Theatre.dessiner(o, {}, dire(o.alt)); };
  Dessins.demande = s => { const o = SIGNES[s.id].demande; return Theatre.dessiner(o, { dit: { moi: s.demande } }, dire(o.alt)); };
  Dessins.zones = s => SIGNES[s.id].zones;
  Dessins.sens = (s, cle) => {
    const d = SIGNES[s.id], qui = d.qui, v = SENS[d.sens['ABCD'.indexOf(cle)]](qui);
    const place = v.pense ? { x: 148, y: 26, max: 60, taille: v.pense.length > 3 ? 16 : 22 } : { x: 142, y: 20, max: 92, taille: v.dit === 'Bonjour !' ? 17 : 27, cote: true };
    return Theatre.vignette({ ...v, bulles: { [qui]: place } }, { dit: v.dit && { [qui]: v.dit }, pense: v.pense && { [qui]: v.pense } });
  };
})();
