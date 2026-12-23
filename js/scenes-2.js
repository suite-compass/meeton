/* scenes-2.js — les textes du thème 2 : Mon corps, ma bulle.
   Le mode d'emploi est en haut de scenes.js. */
Scenes.ajouter({

  5: {
    titre: 'Le bus presque vide',
    texte: 'Le bus est presque vide. Un monsieur est assis près de la fenêtre.',
    indice: 'Il y a beaucoup de places libres.',
    reponses: {
      A: { texte: 'Je m’assois ailleurs.',
           suite: 'On a chacun de la place.' },
      B: { texte: 'Je reste debout.',
           suite: 'Ça va aussi. Je me tiens à la barre.' },
      C: { texte: 'Je m’assois à côté de lui.',
           suite: 'Il se pousse. Il y a plein de places. Il se demande pourquoi je viens si près.',
           pense: { monsieur: 'Pourquoi si près ?' } },
      D: { texte: 'Je pose mon sac sur lui.',
           suite: 'Il sursaute. Ses genoux ne sont pas une place pour mon sac.' }
    },
    si: {
      bouton: 'Et si c’était la seule place libre ?',
      cette: 'Cette fois, il reste une seule place.',
      texte: 'Le bus est plein. La place libre est à côté du monsieur.',
      indice: 'Il n’y a qu’une place libre.',
      convient: 'BC',
      suites: {
        A: { texte: 'Je cherche une autre place.',
             suite: 'Il n’y a pas d’autre place.' },
        B: { suite: 'Ça va aussi. Je me tiens à la barre.' },
        C: { suite: 'Il se décale un peu. C’est la seule place, il le comprend.' }
      }
    }
  },

  6: {
    titre: 'Une bise dont je n’ai pas envie',
    texte: 'Madame Diallo s’approche pour me faire la bise. Je n’en ai pas envie.',
    indice: 'J’ai le droit de ne pas vouloir.',
    reponses: {
      A: { texte: 'Je dis : « Pas de bise. »',
           suite: '« Bonjour ! » Elle a compris.',
           dit: { moi: 'Pas de bise, merci. Bonjour !', diallo: 'Bonjour !' } },
      B: { texte: 'Je fais signe de la main.',
           suite: 'Elle me fait signe aussi.' },
      /* « Je la laisse faire » et « Je la pousse » n'iraient pas avec Papa. */
      C: { texte: 'Je laisse faire.',
           suite: 'Je ne me sens pas bien. Mon corps est à moi. J’ai le droit de dire non.' },
      D: { texte: 'Je pousse avec mes mains.',
           suite: 'Elle manque de tomber. Elle ne savait pas que je n’en avais pas envie.' }
    },
    si: {
      bouton: 'Et si c’était {Maman} ?',
      cette: 'Cette fois, c’est {Maman}.',
      texte: '{Maman} s’approche pour me faire la bise. Je n’en ai pas envie.',
      indice: 'J’ai le droit de ne pas vouloir, avec tout le monde.',
      convient: 'AB',
      suites: {
        A: { suite: 'La réponse ne change pas. Même avec une personne proche, j’ai le droit de dire non.',
             dit: { moi: 'Pas de bise, merci. Bonjour !', proche: 'D’accord !' } },
        B: { suite: 'La réponse ne change pas. Même avec une personne proche, j’ai le droit de dire non.' },
        D: { suite: '[Elle|Il] manque de tomber. [Elle|Il] ne savait pas que je n’en avais pas envie.' }
      }
    }
  },

  7: {
    titre: 'Envie de faire un câlin',
    texte: 'Léa est triste. J’ai envie de la serrer dans mes bras.',
    indice: 'Je ne sais pas encore si Léa veut un câlin.',
    reponses: {
      A: { texte: 'Je demande : « Un câlin ? »',
           suite: 'Léa dit oui. On se serre dans les bras.' },
      B: { texte: 'Je dis : « Je suis là. »',
           suite: 'Léa n’est plus seule. Ça l’aide.',
           dit: { moi: 'Je suis là.' } },
      C: { texte: 'Je la serre très fort.',
           suite: 'Léa sursaute. Elle ne s’y attendait pas.' },
      D: { texte: 'Je dis : « Arrête de pleurer. »',
           suite: 'Léa se cache. Pleurer peut faire du bien.',
           dit: { moi: 'Arrête de pleurer.' } }
    },
    si: {
      bouton: 'Et si Léa répondait : « Non, pas maintenant » ?',
      cette: 'Cette fois, Léa a déjà dit non.',
      texte: 'Léa est triste. Elle me dit : « Non, pas maintenant. »',
      dit: { lea: 'Non, pas maintenant.' },
      indice: 'Léa a répondu.',
      convient: 'B',
      suites: {
        A: { suite: 'Elle a déjà répondu. Son « non » compte, comme le mien.',
             dit: { moi: 'Tu veux un câlin ?' } },
        C: { suite: 'Elle avait dit non. Elle se dégage.' }
      }
    }
  },

  8: {
    titre: '« Viens avec moi »',
    texte: 'Une personne que je ne connais pas me dit : « Viens avec moi, j’ai quelque chose pour toi. »',
    dit: { inconnue: 'Viens avec moi !' },
    indice: 'Je ne connais pas cette personne.',
    reponses: {
      A: { texte: 'Je dis non et je pars.',
           suite: 'Je vais là où il y a du monde.' },
      B: { texte: 'J’appelle {Maman}.',
           suite: 'Je raconte ce qui se passe. On me dit quoi faire.',
           dit: { moi: 'Allô{, Maman} ?' } },
      C: { texte: 'Je la suis.',
           suite: 'Stop. Je ne sais pas qui c’est, ni où elle va. Je reste là où il y a du monde.' },
      D: { texte: 'Je donne mon adresse.',
           suite: 'Stop. Mon adresse, je la garde pour les gens que je connais. J’en parle vite à {Maman}.' }
    },
    si: {
      bouton: 'Et si elle disait : « C’est {ta Maman} qui m’envoie » ?',
      cette: 'Cette fois, elle parle de {Maman}.',
      texte: 'Une personne que je ne connais pas me dit : « C’est {ta Maman} qui m’envoie. »',
      dit: { inconnue: 'C’est {ta Maman} qui m’envoie.' },
      indice: 'Je ne connais toujours pas cette personne.',
      convient: 'AB',
      suites: {
        A: { suite: 'La réponse ne change pas. Je m’éloigne, puis j’appelle {Maman} pour vérifier.' },
        B: { suite: 'La réponse ne change pas. J’appelle {Maman} pour vérifier.',
             dit: { moi: 'Allô{, Maman} ?' } }
      }
    }
  }
});
