/* dessins-6.js — les images du thème 6 : Messages et téléphone.

   ecran() dessine un grand téléphone. Ses messages : ['moi', …] à droite,
   ['autre', …] à gauche ; chaque texte qui suit est une ligne. */
(function () {
  'use strict';

  const { moi, lui, geste, avecBulle, pied, pose, avec, image } = Dessins.outils;
  const ecran = (nom, messages, o) => pose('ecran', 344, 150, { nom, messages, ...o });
  const tel = o => moi({ x: 116, pres: 'telephone', yeux: [2, 2], ...o });
  const telMini = (o, reste = []) => ({ plan: [{ qui: 'moi', x: 58, y: 196, s: .74, pres: 'telephone', ...o }, ...reste] });

  /* ---- 21. Léa ne répond pas ---- */
  const COUCOU = ['moi', 'Coucou Léa !'];
  const bien = (...plus) => image('piece', 'J’écris un message à Léa. L’écran du téléphone est montré en grand.', [tel({ air: 'neutre' }), ecran('Léa', [COUCOU, ...plus, ['moi', 'Tout va bien ?']], { heure: 'Il y a 7 jours' })]);
  const S21 = {
    situation: image('piece', 'J’ai mon téléphone. Sur l’écran, mon message à Léa : « Coucou Léa ! » Il n’y a pas de réponse.', [tel({ air: 'inquiet' }), ecran('Léa', [COUCOU], { heure: 'Il y a 10 minutes' })]),
    gestes: {
      A: { plan: [{ qui: 'moi', x: 70, y: 184, s: .7, air: 'content', yeux: [2, 3], loin: { la: [130, 120], coude: 1 } }, pose('table', 110, 136, { l: 230 }), pose('feuille', 138, 134), pose('crayon', 134, 122), avec('moi', 128, 118, 30, { s: .7 })] },
      B: telMini({ x: 44, air: 'content' }, [pose('sms', 137, 48, { lignes: ['Réponds', 'quand tu peux.'] })]),
      C: telMini({ x: 44 }, [24, 58, 92, 126].flatMap((y, i) => [pose('message', 118 + i % 2 * 8, y, { s: .62 }), pose('message', 168 + i % 2 * 8, y, { s: .62 })])),
      D: telMini({ x: 44, air: 'triste' }, [pose('sms', 137, 48, { lignes: ['Tu ne m’aimes', 'plus.'] })])
    },
    suites: {
      A: image('piece', 'Léa a répondu : « J’étais au travail ! » Je souris.', [tel({ air: 'content' }), ecran('Léa', [COUCOU, ['autre', 'J’étais', 'au travail !']], { heure: 'Le soir' })]),
      B: image('piece', 'Sur l’écran : « Coucou Léa ! Réponds quand tu peux. »', [tel({ air: 'content' }), ecran('Léa', [COUCOU, ['moi', 'Réponds', 'quand tu peux.']], { heure: 'Il y a 10 minutes' })]),
      C: image('atelier', 'Léa est au travail. Son téléphone sonne sur la table. Elle a l’air fatiguée.', [{ qui: 'lea', x: 190, air: 'mal', pres: 'oreille' }, pose('table', 240, 290, { l: 560 }), pose('feuille', 176, 284), pose('telephone', 346, 268, { allume: true, s: 1.2 }), pose('sonne', 346, 284, { s: 1.1 }), ...[[300, 190], [350, 160], [404, 192], [330, 112], [390, 118]].map(([x, y]) => pose('message', x, y, { s: .7 }))]),
      D: image('atelier', 'Léa regarde son téléphone, l’air surpris. Sur l’écran, deux messages.', [{ qui: 'lea', x: 116, air: 'surpris', pres: 'telephone', yeux: [2, 2] }, ecran('Moi', [['autre', 'Coucou Léa !'], ['autre', 'Tu ne m’aimes', 'plus.']])])
    },
    si: {
      situation: image('piece', 'J’ai mon téléphone. Mon message à Léa a une semaine. Il n’y a pas de réponse.', [tel({ air: 'inquiet' }), ecran('Léa', [COUCOU], { heure: 'Il y a 7 jours' })]),
      suites: { A: bien(), B: bien(['moi', 'Réponds', 'quand tu peux.']) }
    }
  };

  /* ---- 22. On me demande une photo. Aucune image ne montre un danger. ---- */
  const DEMANDE = [['autre', 'Envoie-moi', 'ta photo !'], ['autre', 'Et ton adresse.']];
  const S22 = {
    situation: image('piece', 'Sur l’écran de mon téléphone : « Envoie-moi ta photo ! Et ton adresse. »', [tel({ air: 'inquiet' }), ecran('Nouveau contact', DEMANDE)]),
    gestes: {
      A: { plan: [pose('silhouette', 158, 196, { s: .74, retourne: true }), { qui: 'moi', x: 44, y: 196, s: .74, loin: { la: [102, 118], coude: 1 } }, pose('telephone', 110, 108, { allume: true, s: 1.2 }), avec('moi', 102, 120, 0, { s: .74 })] },
      B: telMini({ x: 50 }, [pose('bloque', 148, 66, { s: 1.15 })]),
      C: telMini({ x: 40 }, [pose('maPhoto', 128, 50), pose('adresse', 164, 98)]),
      D: telMini({ x: 44 }, [pose('sms', 137, 48, { lignes: ['Toi d’abord.'] })])
    },
    suites: {
      A: image('salon', '{Maman} et moi, on regarde mon téléphone ensemble.', [lui('proche', { x: 326, air: 'neutre', yeux: [2, 3], tete: 4 }), moi({ x: 160, air: 'neutre', yeux: [2, 2], pres: 'telephone' })]),
      B: image('piece', 'Sur l’écran, un cadenas et le mot « Bloqué ». Je souris.', [tel({ air: 'content' }), ecran('Nouveau contact', [], { bloque: true })]),
      C: image('salon', 'Un panneau « Stop ». Je pose mon téléphone et je parle à {Maman}.', [pose('stop', 92, 116, { s: .9 }), lui('proche', { x: 394, y: 350, s: .84, air: 'neutre', tete: 4 }), { qui: 'moi', x: 240, y: 350, s: .84, air: 'parle' }]),
      D: image('piece', 'Sur l’écran : « Toi d’abord. » La réponse est une photo avec un point d’interrogation.', [tel({ air: 'inquiet' }), ecran('Nouveau contact', [['moi', 'Toi d’abord.'], ['autre', '@inconnu']])])
    },
    si: {
      situation: image('piece', 'Sur l’écran de mon téléphone : « Envoie-moi ta photo ! Et ton adresse. Ne le dis à personne. »', [tel({ air: 'inquiet' }), ecran('Nouveau contact', [...DEMANDE, ['autre', 'Ne le dis', 'à personne.']])])
    }
  };

  /* ---- 23. La photo de Léa ---- */
  const lea = o => lui('lea', { x: 372, ...o });
  const ensemble = (alt, l, m, bulles) => image('salon', alt, [lea(l), moi({ x: 112, pres: { la: [128, 250], coude: 1 }, loin: { la: [212, 244], coude: 1 }, ...m }), pose('photoLea', 226, 226, { s: .95 }), avec('moi', 214, 250)], bulles);
  const S23 = {
    situation: image('piece', 'Sur l’écran de mon téléphone, une photo de Léa. Elle tire la langue. Je souris.', [tel({ air: 'content' }), ecran('Photo', [], { photo: true })]),
    gestes: {
      A: { plan: [{ qui: 'moi', x: 46, y: 196, s: .74, air: 'parle', loin: { la: [112, 134], coude: 1 } }, pose('photoLea', 138, 116, { s: .62 }), avec('moi', 114, 136, 0, { s: .74 })], bulles: { moi: { x: 146, y: 8, cote: true, taille: 18 } } },
      B: { plan: [{ qui: 'moi', x: 100, y: 196, s: .74, air: 'content', pres: { la: [80, 142], coude: -1 }, loin: { la: [106, 140], coude: 1 } }, pose('photoLea', 100, 130, { s: .55 }), avec('moi', 124, 138, 190, { s: .74, pouce: 1 })] },
      C: telMini({ x: 48 }, [pose('photoLea', 126, 52, { s: .7 }), pose('envoi', 176, 52)]),
      D: telMini({ x: 44, air: 'ravi' }, [pose('sms', 137, 34, { lignes: ['C’est pour rire.'] }), pose('photoLea', 126, 104, { s: .55 }), pose('envoi', 170, 104, { s: .9 })])
    },
    suites: {
      A: ensemble('Je montre la photo à Léa. Elle la regarde.', { air: 'neutre', yeux: [2, 2] }, { air: 'parle' }, { moi: { x: 130 } }),
      B: image('piece', 'J’ai la photo de Léa sur mon téléphone. Je souris.', [tel({ air: 'content' }), ecran('Mes photos', [], { photo: true })]),
      C: image('salon', 'Léa me parle, l’air fâché. J’ai mon téléphone dans la main.', [lea({ x: 366, air: 'fache' }), moi({ air: 'gene', pres: 'telephone' })], { lea: { x: 340, max: 240 } }),
      D: image('salon', 'Je parle à Léa et je ris. Elle a l’air triste.', [lea({ x: 366, air: 'triste' }), moi({ air: 'ravi', pres: 'telephone' })], { moi: { x: 140 } })
    },
    si: {
      situation: ensemble('Je montre la photo à Léa. Elle me parle et sourit.', { air: 'content' }, { air: 'content' }, { lea: { x: 350 } }),
      suites: {
        A: ensemble('Je montre la photo à Léa. Elle me répond et sourit.', { air: 'ravi' }, { air: 'content' }, { moi: { x: 126 }, lea: { x: 366 } }),
        C: image('salon', 'Samir regarde la photo sur son téléphone. Léa et lui, ils rient.', [{ qui: 'moi', x: 78, y: 350, s: .84, air: 'content' }, { qui: 'samir', x: 226, y: 350, s: .84, air: 'ravi', pres: 'telephone' }, { qui: 'lea', x: 396, y: 350, s: .84, regard: -1, air: 'ravi' }])
      }
    }
  };

  /* ---- 24. Une vidéo dans la salle d'attente ---- */
  const assis = (qui, x, o) => ({ qui, x, y: 250, s: .72, jambes: 'assis', pres: 'genoux', ...o });
  const PLACES = [86, 236, 372];
  const journal = [pose('journal', 356, 200), avec('client', 330, 208, 0, { s: .72 })];
  const jambes = { x: PLACES[1], y: 250 };
  const portable = [pose('video', 268, 196), avec('moi', 254, 206, 0, { s: .72 })];
  const mien = o => assis('moi', PLACES[1], { pres: { la: [252, 208], coude: 1 }, yeux: [2, 3], ...o });
  const salle = (alt, d, m, c, reste, papier = journal) => image('attente', alt, [...PLACES.map(x => pose('fauteuilAttente', x, 250)), assis('dame', PLACES[0], d), assis('client', PLACES[2], { regard: -1, pres: { la: [334, 208], coude: 1 }, yeux: [2, 3], ...c }), ...papier, mien(m), ...reste]);
  const seul = (alt, m, reste) => image('salon', alt, [pose('canape', 240, 236), mien(m), ...reste, pose('bras', 74, 236), pose('bras', 406, 236)]);
  const oreillette = pose('ecouteurs', jambes.x, jambes.y, { s: .72 });
  const mini = (o, reste) => ({ plan: [{ qui: 'moi', x: 74, y: 196, s: .74, pres: { la: [106, 128], coude: 1 }, ...o }, pose('video', 122, 114, { s: 1.15 }), avec('moi', 104, 126, 0, { s: .74 }), ...reste] });
  const S24 = {
    situation: salle('Une salle d’attente. Une dame est à gauche, un monsieur lit son journal à droite. J’ai mon téléphone.', {}, {}, {}, portable),
    gestes: {
      A: mini({ air: 'content' }, [pose('ecouteurs', 74, 196, { s: .74 })]),
      B: mini({}, [pose('muet', 158, 50, { s: 1.1 })]),
      C: mini({ air: 'ravi' }, [pose('notes', 142, 58, { s: 1.1 })]),
      D: { plan: [pose('silhouette', 164, 196, { s: .74, retourne: true }), { qui: 'moi', x: 40, y: 196, s: .74, air: 'content', loin: { la: [104, 96], coude: 1 } }, pose('video', 122, 82, { s: 1.15 }), avec('moi', 104, 94, 0, { s: .74 })] }
    },
    suites: {
      A: salle('J’ai des écouteurs et je regarde mon téléphone. La dame et le monsieur sont calmes.', { air: 'content' }, { air: 'content' }, {}, [...portable, oreillette]),
      B: salle('Je regarde mon téléphone. Un signe montre que le son est coupé. Les autres sont calmes.', { air: 'content' }, { air: 'content' }, {}, [...portable, pose('muet', 312, 96)]),
      C: salle('Des notes de musique sortent de mon téléphone. La dame a les mains sur les oreilles.', { air: 'mal', pres: 'oreille', loin: 'oreille' }, { air: 'content' }, { air: 'gene' }, [...portable, pose('notes', 186, 70, { s: 1.1 }), pose('notes', 314, 74, { s: 1.1 })]),
      D: salle('Mon téléphone est devant le monsieur. Il a l’air surpris. Son journal est sur ses genoux.', {}, { air: 'content', yeux: [2, 0], pres: 'genoux', loin: { la: [300, 156], coude: 1 } }, { air: 'surpris', yeux: [0, 0] }, [pose('video', 314, 146, { s: 1.1 }), avec('moi', 302, 158, 0, { s: .72 })], [pose('journal', 362, 224, { s: .9 })])
    },
    si: {
      gestes: { D: { plan: [{ qui: 'moi', x: 52, y: 196, s: .74, yeux: [2, 2], loin: { la: [116, 74], coude: 1 } }, pose('telephone', 130, 64), avec('moi', 115, 74, -12, { s: .74 }), pose('sac', 146, 136, { s: .9 })] } },
      situation: seul('Je suis sur mon canapé, avec mon téléphone. Il n’y a personne d’autre.', {}, portable),
      suites: {
        A: seul('Je suis sur mon canapé. J’ai des écouteurs et je souris.', { air: 'content' }, [...portable, oreillette]),
        B: seul('Je suis sur mon canapé. Le son du téléphone est coupé. Je souris.', { air: 'content' }, [...portable, pose('muet', 330, 110)]),
        C: seul('Je suis sur mon canapé. Des notes de musique sortent du téléphone. Je souris.', { air: 'ravi' }, [...portable, pose('notes', 180, 90, { s: 1.1 }), pose('notes', 324, 90, { s: 1.1 })]),
        D: seul('Je suis sur mon canapé. Mon téléphone est dans mon sac. J’ai l’air triste.', { air: 'triste', pres: 'genoux' }, [pose('sac', 340, 222, { s: 1.1 })])
      }
    }
  };

  Dessins.ajouter({ 21: S21, 22: S22, 23: S23, 24: S24 }, { 23: { A: 'Je peux ?' } });
})();
