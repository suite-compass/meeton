/* scenes-6.js — les textes du thème 6 : Messages et téléphone.
   Le mode d'emploi est en haut de scenes.js. Les petits textes dessinés sur
   l'écran du téléphone sont dans dessins-6.js. */
Scenes.ajouter({

  21: {
    titre: 'Léa ne répond pas',
    texte: 'J’ai écrit à Léa il y a dix minutes. Elle ne répond pas.',
    indice: 'Je ne vois pas ce que fait Léa en ce moment.',
    reponses: {
      A: { texte: 'Je fais autre chose.',
           suite: 'Le soir, Léa répond : « J’étais au travail ! »' },
      B: { texte: 'J’écris : « Quand tu peux. »',
           suite: 'Léa le lira quand elle aura le temps.' },
      C: { texte: 'J’envoie vingt messages.',
           suite: 'Le téléphone de Léa sonne sans arrêt. Elle ne peut plus travailler.' },
      D: { texte: 'J’écris : « Tu ne m’aimes plus. »',
           suite: 'Léa est surprise. Elle n’avait pas encore lu mon premier message.' }
    },
    si: {
      bouton: 'Et si elle ne répondait pas depuis une semaine ?',
      cette: 'Cette fois, ça fait une semaine.',
      texte: 'J’ai écrit à Léa. Elle ne répond pas.',
      indice: 'Je peux demander de ses nouvelles, une fois.',
      convient: 'AB',
      suites: {
        A: { suite: 'La réponse ne change pas. Je peux aussi demander une fois : « Tout va bien ? »' },
        B: { suite: 'La réponse ne change pas. Je peux aussi demander une fois : « Tout va bien ? »' }
      }
    }
  },

  22: {
    titre: 'On me demande une photo',
    texte: 'Une personne que je connais seulement par messages me demande ma photo et mon adresse.',
    indice: 'Je n’ai jamais vu cette personne en vrai.',
    reponses: {
      A: { texte: 'J’en parle à {Maman}.',
           suite: 'Je ne réponds pas. On regarde ensemble quoi faire.' },
      B: { texte: 'Je bloque la personne.',
           suite: 'Elle ne peut plus m’écrire. J’ai le droit.' },
      C: { texte: 'J’envoie tout.',
           suite: 'Stop. Je ne connais pas cette personne. J’en parle vite à {Maman}.' },
      D: { texte: 'Je réponds : « Toi d’abord. »',
           suite: 'Une photo reçue peut être fausse. Je ne sais toujours pas qui c’est.' }
    },
    si: {
      bouton: 'Et si elle écrivait : « Ne le dis à personne » ?',
      cette: 'Cette fois, elle écrit : « Ne le dis à personne. »',
      texte: 'Une personne que je connais seulement par messages me demande ma photo et mon adresse.',
      indice: 'J’ai toujours le droit d’en parler.',
      convient: 'AB',
      suites: {
        A: { suite: 'La réponse ne change pas. Un secret qui me met mal à l’aise, j’ai le droit d’en parler.' },
        B: { suite: 'La réponse ne change pas. Un secret qui me met mal à l’aise, j’ai le droit d’en parler.' }
      }
    }
  },

  23: {
    titre: 'La photo de Léa',
    texte: 'J’ai pris une photo drôle de Léa. J’ai envie de l’envoyer à Samir.',
    indice: 'C’est Léa, sur la photo.',
    reponses: {
      A: { texte: 'Je demande à Léa.',
           suite: 'Léa regarde la photo et elle choisit.',
           dit: { moi: 'Je peux l’envoyer ?' } },
      B: { texte: 'Je garde la photo.',
           suite: 'Ça va aussi. Rien ne m’oblige à la montrer.' },
      C: { texte: 'J’envoie la photo.',
           suite: 'Léa l’apprend. Elle est en colère : elle n’était pas d’accord.',
           dit: { lea: 'Je n’étais pas d’accord !' } },
      D: { texte: 'J’envoie la photo pour rire.',
           suite: 'Léa ne rit pas. C’est elle, sur la photo.',
           dit: { moi: 'C’est pour rire.' } }
    },
    si: {
      bouton: 'Et si Léa avait déjà dit oui ?',
      cette: 'Cette fois, Léa a déjà dit oui.',
      texte: 'J’ai envie d’envoyer la photo de Léa à Samir.',
      dit: { lea: 'Oui, tu peux.' },
      indice: 'Léa est d’accord pour Samir.',
      convient: 'ABC',
      suites: {
        A: { suite: 'Elle est d’accord pour Samir. Pour quelqu’un d’autre, je redemande.',
             dit: { moi: 'Je peux l’envoyer ?', lea: 'Oui !' } },
        B: { suite: 'Elle est d’accord pour Samir. Pour quelqu’un d’autre, je redemande.' },
        C: { suite: 'Elle est d’accord pour Samir. Pour quelqu’un d’autre, je redemande.' },
        D: { suite: 'Elle avait dit oui pour la photo, pas pour qu’on rie d’elle.',
             dit: { moi: 'C’est pour rire.' } }
      }
    }
  },

  24: {
    titre: 'Une vidéo dans la salle d’attente',
    texte: 'J’attends chez le docteur. J’ai envie de regarder une vidéo.',
    indice: 'Il y a d’autres gens dans la salle.',
    reponses: {
      A: { texte: 'Je mets mes écouteurs.',
           suite: 'J’entends ma vidéo. Les autres sont tranquilles.' },
      B: { texte: 'Je coupe le son.',
           suite: 'Ça va aussi. Je lis les sous-titres.' },
      C: { texte: 'Je mets le son fort.',
           suite: 'Une dame se bouche les oreilles. Elle a mal à la tête.' },
      D: { texte: 'Je montre à mon voisin.',
           suite: 'Il lisait son journal. Il ne sait pas quoi dire.' }
    },
    si: {
      bouton: 'Et si je me trouvais chez moi, sans personne à côté ?',
      cette: 'Cette fois, je suis chez moi, sans personne à côté.',
      texte: 'J’ai envie de regarder une vidéo.',
      indice: 'Il n’y a personne d’autre dans la pièce.',
      convient: 'ABC',
      suites: {
        A: { suite: 'Personne n’est gêné. Je choisis le son qui me plaît.' },
        B: { suite: 'Personne n’est gêné. Je choisis le son qui me plaît.' },
        C: { suite: 'Personne n’est gêné. Je choisis le son qui me plaît.' },
        D: { texte: 'Je range mon téléphone.',
             suite: 'Je suis chez moi. Je peux regarder ma vidéo.' }
      }
    }
  }
});
