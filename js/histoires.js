/* histoires.js — LES TEXTES DU JEU HISTOIRES. C'est ici qu'on corrige une phrase.

   Julien : change seulement ce qui se trouve entre les apostrophes simples
   '…', enregistre, puis recharge la page. Dans une phrase, l'apostrophe est
   toujours la courbe : ’

   Les cartes sont écrites dans le bon ordre.
     texte    la phrase de la carte
     dit      ce qu'on lit dans la bulle, plus court que la phrase
     pense    la même chose, pour une pensée
     fin      la phrase de fin

   {Maman} et [Elle|Il] marchent comme dans scenes.js.

   La question ne se pose qu'au niveau 4 :
     suite    ce qui s'affiche après la réponse
     aide     ce qui s'affiche si la réponse pose problème
     regarde  les cartes à entourer à ce moment-là */
(function (global) {
  'use strict';

  const HISTOIRES = {

    /* ================= TROIS CARTES ================= */
    porte: {
      titre: 'La porte',
      cartes: [
        { texte: 'Un monsieur arrive derrière moi, les bras chargés.' },
        { texte: 'Je lui tiens la porte.' },
        { texte: 'Il passe et me dit « Merci ».', dit: { monsieur: 'Merci !' } }
      ],
      fin: 'Rien ne m’obligeait à le faire. Ça l’a aidé.'
    },

    pot: {
      titre: 'Un coup de main',
      cartes: [
        { texte: 'Je n’arrive pas à ouvrir le pot.' },
        { texte: 'Je demande : « Tu peux m’aider ? »', dit: { moi: 'Tu peux m’aider ?' } },
        { texte: '{Maman} l’ouvre. Je dis « Merci ».', dit: { moi: 'Merci !' } }
      ],
      fin: 'Demander de l’aide, tout le monde le fait.'
    },

    verre: {
      titre: 'Le verre renversé',
      cartes: [
        { texte: 'Mon coude touche le verre de Samir.' },
        { texte: 'L’eau coule sur la table.' },
        { texte: 'Je dis « Pardon » et on essuie ensemble.', dit: { moi: 'Pardon !' } }
      ],
      fin: 'Un accident, ça se répare.'
    },

    chezlea: {
      titre: 'Chez Léa',
      cartes: [
        { texte: 'Je sonne à la porte de Léa.' },
        { texte: 'Léa ouvre : « Entre ! »', dit: { lea: 'Entre !' } },
        { texte: 'On s’assoit dans le salon.' }
      ],
      fin: 'J’attends qu’on m’ouvre avant d’entrer.'
    },

    /* ================= QUATRE CARTES ================= */
    caisse: {
      titre: 'À la caisse',
      cartes: [
        { texte: 'Je me mets au bout de la file.' },
        { texte: 'La file avance. C’est bientôt mon tour.' },
        { texte: 'Je dis bonjour et je paie.', dit: { moi: 'Bonjour !' } },
        { texte: 'Je prends mon sac et je dis « Au revoir ».', dit: { moi: 'Au revoir !' } }
      ],
      fin: 'Chacun passe à son tour.'
    },

    triste: {
      titre: 'Il a l’air triste',
      cartes: [
        { texte: 'Je vois Samir. Il est seul, la tête baissée.' },
        { texte: 'Je lui demande : « Ça va ? »', dit: { moi: 'Ça va ?' } },
        { texte: 'Il me dit : « J’ai perdu mon sac. »', dit: { samir: 'J’ai perdu mon sac.' } },
        { texte: 'On le cherche ensemble. Le voilà !', dit: { moi: 'Le voilà !' } }
      ],
      fin: 'En demandant, j’ai su pourquoi il était triste.'
    },

    calin: {
      titre: 'Pas aujourd’hui',
      cartes: [
        { texte: 'Léa arrive. J’ai envie de lui faire un câlin.', pense: { moi: 'Un câlin ?' } },
        { texte: 'Je demande : « Tu veux un câlin ? »', dit: { moi: 'Tu veux un câlin ?' } },
        { texte: 'Léa dit : « Pas aujourd’hui. »', dit: { lea: 'Pas aujourd’hui.' } },
        { texte: 'Je lui fais un signe de la main. Elle sourit.' }
      ],
      fin: 'Léa m’aime bien, même sans câlin.'
    },

    bruit: {
      titre: 'Trop de bruit',
      cartes: [
        { texte: 'Il y a beaucoup de bruit. Je me bouche les oreilles.' },
        { texte: 'Je dis : « Je sors un moment. »', dit: { moi: 'Je sors un moment.' } },
        { texte: 'Je me repose au calme.' },
        { texte: 'Je reviens. Ça va mieux.' }
      ],
      fin: 'Faire une pause, c’est permis.'
    },

    /* ================= CINQ OU SIX CARTES, AVEC UNE QUESTION ================= */
    sac: {
      titre: 'Le sac a changé de place',
      cartes: [
        { texte: 'Samir pose son sac sur la chaise.' },
        { texte: 'Samir sort de la pièce.' },
        { texte: 'Léa range le sac dans l’armoire.' },
        { texte: 'Samir revient. Il cherche sur la chaise.', pense: { samir: 'Mon sac ?' } },
        { texte: 'Léa lui montre l’armoire.' }
      ],
      fin: 'Samir n’a pas vu Léa ranger le sac. Il ne pouvait pas le savoir. Moi, je l’ai vu.',
      question: {
        texte: 'Quand Samir revient, où croit-il que son sac se trouve ?',
        convient: 'Sur la chaise.', autre: 'Dans l’armoire.',
        suite: 'Il n’a pas vu Léa ranger le sac. Il ne peut pas le savoir. Moi, je l’ai vu.',
        aide: 'Regarde les cartes 2 et 3 : Samir est sorti quand Léa range le sac.', regarde: [2, 3]
      }
    },

    surprise: {
      titre: 'La surprise',
      cartes: [
        { texte: 'Samir et moi, on achète un gâteau.' },
        { texte: 'On le cache dans la cuisine.' },
        { texte: 'Léa demande : « Vous étiez où ? » On répond : « C’est une surprise ! »', dit: { lea: 'Vous étiez où ?', moi: 'C’est une surprise !' } },
        { texte: 'On apporte le gâteau à Léa.' },
        { texte: 'Léa souffle les bougies.' }
      ],
      fin: 'Quand elle a posé sa question, Léa n’avait pas vu le gâteau. Elle savait seulement qu’il y avait une surprise.',
      question: {
        texte: 'Quand Léa pose sa question, sait-elle qu’il y a un gâteau ?',
        convient: 'Non.', autre: 'Oui.',
        suite: 'Elle ne l’a pas vu. Elle sait seulement qu’il y a une surprise.',
        aide: 'Regarde la carte 2 : on cache le gâteau, et Léa n’est pas là.', regarde: [2]
      }
    },

    montre: {
      titre: 'Il regarde sa montre',
      cartes: [
        { texte: 'Je raconte un film à Samir. Il m’écoute.', dit: { moi: 'Et là, il saute !' } },
        { texte: 'Samir regarde sa montre.' },
        { texte: 'Je demande : « Tu dois partir ? »', dit: { moi: 'Tu dois partir ?' } },
        { texte: '« Oui, mon bus arrive. À demain ! »', dit: { samir: 'Mon bus arrive. À demain !' } },
        { texte: 'Samir court vers le bus.' }
      ],
      fin: 'Un signe peut vouloir dire plusieurs choses. Pour savoir, je demande.',
      question: {
        texte: 'Pourquoi Samir regardait-il sa montre ?',
        convient: 'Il avait peur de rater son bus.', autre: 'Mon film l’ennuyait.',
        suite: 'Un signe peut vouloir dire plusieurs choses. Pour savoir, je demande.',
        aide: 'Regarde la carte 4 : Samir dit pourquoi.', regarde: [4]
      }
    },

    message: {
      titre: 'Pas de réponse',
      cartes: [
        { texte: 'J’envoie un message à Léa.', dit: { telephone: 'Coucou Léa !' } },
        { texte: 'Pas de réponse. Je pense : « Elle est fâchée. »', pense: { moi: 'Elle est fâchée.' } },
        { texte: 'Je pose le téléphone et je dessine.' },
        { texte: 'Le téléphone sonne : « J’étais à la piscine ! »', dit: { telephone: 'J’étais à la piscine !' } },
        { texte: 'J’écris : « C’était bien ? »', dit: { telephone: 'C’était bien ?' } }
      ],
      fin: 'J’avais une idée dans la tête. Ce n’était pas la vérité.',
      question: {
        texte: 'Pourquoi Léa ne répondait-elle pas ?',
        convient: 'Elle était à la piscine.', autre: 'Elle était fâchée.',
        suite: 'J’avais une idée dans la tête. Ce n’était pas la vérité.',
        aide: 'Regarde la carte 4 : Léa dit où elle était.', regarde: [4]
      }
    },

    manette: {
      titre: 'On se fâche, on se parle',
      cartes: [
        { texte: 'Samir et moi, on veut la même manette.' },
        { texte: 'On crie, Samir et moi.' },
        { texte: 'Je vais dans une autre pièce pour me calmer.' },
        { texte: 'Je reviens : « Pardon d’avoir crié. »', dit: { moi: 'Pardon d’avoir crié.' } },
        { texte: 'Samir répond : « Moi aussi, pardon. »', dit: { samir: 'Moi aussi, pardon.' } },
        { texte: 'On joue chacun son tour.' }
      ],
      fin: 'On peut se fâcher et rester amis.',
      question: {
        texte: 'Quand je suis dans l’autre pièce, est-ce que Samir est encore mon ami ?',
        convient: 'Oui.', autre: 'Non.',
        suite: 'On peut se fâcher et rester amis.',
        aide: 'Regarde les cartes 5 et 6 : on se parle, puis on joue.', regarde: [5, 6]
      }
    },

    insiste: {
      titre: 'Quelqu’un insiste',
      cartes: [
        { texte: 'Une personne que je ne connais pas me parle.', dit: { inconnue: 'Bonjour !' } },
        { texte: 'Elle me dit : « Viens, ma voiture est là. »', dit: { inconnue: 'Viens, ma voiture est là.' } },
        { texte: 'Je dis « Non » et je recule.', dit: { moi: 'Non !' } },
        { texte: 'J’entre dans un magasin.' },
        { texte: 'Je demande de l’aide à la vendeuse.', dit: { moi: 'Aidez-moi, s’il vous plaît.' } },
        { texte: 'J’appelle {Maman} et je lui raconte.', dit: { moi: 'Allô{, Maman} ?' } }
      ],
      fin: 'J’ai toujours le droit de dire non. Même si la personne est gentille.',
      question: {
        texte: 'Est-ce que j’avais le droit de dire non ?',
        convient: 'Oui.', autre: 'Non.',
        suite: 'Toujours. Même si la personne est gentille.',
        aide: 'Regarde la carte 1 : je ne connais pas cette personne.', regarde: [1]
      }
    }
  };

  const TROIS = ['porte', 'pot', 'verre', 'chezlea'], QUATRE = ['caisse', 'triste', 'calin', 'bruit'],
    CINQ = ['sac', 'surprise', 'montre', 'message'], SIX = ['manette', 'insiste'];
  const NIVEAUX = { 1: TROIS, 2: TROIS.concat(QUATRE), 3: QUATRE.concat(CINQ), 4: CINQ.concat(SIX) };

  /* « Mes histoires » : données par mes-histoires.js, jouées comme les autres.
     Leurs phrases sont affichées telles qu'elles ont été écrites. */
  let persos = new Map();
  function personnelle(h) {
    const e = Scenes.espaces;
    return {
      cle: h.id, titre: e(h.nom), fin: e(h.fin), perso: true,
      cartes: h.cartes.map((c, i) => ({
        rang: i, texte: e(c.t), voix: e(c.t), dit: {}, pense: {}, image: c,
        pensee: !!c.h && !!HISTOIRES[c.h[0]].cartes[c.h[1]].pense
      }))
    };
  }
  /* Tirées au hasard au niveau qui a le même nombre de cartes ; choisies dans
     la liste, elles se jouent à tous les niveaux. */
  const TAILLES = { 1: [3, 3], 2: [3, 4], 3: [4, 5], 4: [5, 6] };
  const duNiveau = n => NIVEAUX[n].concat([...persos.values()].filter(h => h.cartes.length >= TAILLES[n][0] && h.cartes.length <= TAILLES[n][1]).map(h => h.id));

  /* Une histoire prête à afficher. */
  function histoire(cle) {
    if (persos.has(cle)) return personnelle(persos.get(cle));
    const h = HISTOIRES[cle], d = Scenes.dire, tout = o => { const s = {}; for (const c in o || {}) s[c] = d(o[c]); return s; };
    return {
      cle, titre: d(h.titre), fin: d(h.fin),
      cartes: h.cartes.map((c, i) => {
        const texte = d(c.texte), qui = Object.keys(c.dit || {})[0];
        return {
          rang: i, texte, dit: tout(c.dit), pense: tout(c.pense), pensee: !!c.pense,
          /* Une phrase qui n'est qu'une citation est lue avec son auteur. */
          voix: texte[0] === '«' && qui ? Scenes.nom(qui) + ' dit : ' + texte : texte
        };
      }),
      question: h.question && { ...tout({ texte: h.question.texte, convient: h.question.convient, autre: h.question.autre, suite: h.question.suite, aide: h.question.aide }), regarde: h.question.regarde }
    };
  }

  global.Histoires = {
    HISTOIRES, NIVEAUX, histoire, duNiveau,
    definirPersos: l => { persos = new Map(l.map(h => [h.id, h])); },
    persos: () => [...persos.keys()], existe: cle => persos.has(cle) || !!HISTOIRES[cle]
  };
})(window);
