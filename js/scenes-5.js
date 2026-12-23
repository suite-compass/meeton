/* scenes-5.js — les textes du thème 5 : Quand ça se passe mal.
   Le mode d'emploi est en haut de scenes.js. */
Scenes.ajouter({

  17: {
    titre: 'Le verre renversé',
    texte: 'Je renverse l’eau de Samir. Je ne l’ai pas fait exprès.',
    indice: 'Je ne l’ai pas fait exprès, mais Samir est mouillé.',
    reponses: {
      A: { texte: 'Je dis « Pardon ».',
           suite: '« Ce n’est pas grave. » Samir m’aide.',
           dit: { moi: 'Pardon.', samir: 'Ce n’est pas grave.' } },
      B: { texte: 'Je demande de l’aide.',
           suite: 'On essuie ensemble.',
           dit: { moi: 'J’ai renversé l’eau. Tu peux m’aider ?' } },
      C: { texte: 'Je dis que c’est Léa.',
           suite: 'Léa est en colère. Ce n’est pas elle.',
           dit: { moi: 'C’est Léa.', lea: 'Ce n’est pas moi !' } },
      D: { texte: 'Je ne dis rien.',
           suite: 'L’eau coule sur les genoux de Samir. Il aurait aimé que je le prévienne.' }
    },
    si: {
      bouton: 'Et si personne n’avait rien remarqué ?',
      cette: 'Cette fois, personne n’a rien remarqué.',
      texte: 'J’ai renversé l’eau de Samir. Il regarde ailleurs.',
      indice: 'Samir ne sait pas encore que l’eau coule.',
      convient: 'AB',
      suites: {
        A: { suite: 'La réponse ne change pas. Samir va voir l’eau, autant le lui dire.',
             dit: { moi: 'Pardon.', samir: 'Ce n’est pas grave.' } },
        B: { suite: 'La réponse ne change pas. Samir va voir l’eau, autant le lui dire.',
             dit: { moi: 'J’ai renversé l’eau. Tu peux m’aider ?' } }
      }
    }
  },

  18: {
    titre: 'Samir ne parle pas',
    texte: 'D’habitude, Samir rit beaucoup. Aujourd’hui, il ne dit rien.',
    indice: 'Je ne sais pas pourquoi Samir ne dit rien.',
    reponses: {
      A: { texte: 'Je demande : « Ça va ? »',
           suite: '« Pas trop… » Il me raconte.',
           dit: { moi: 'Ça va ?', samir: 'Pas trop…' } },
      B: { texte: 'Je m’assois près de lui.',
           suite: 'Samir sait que je suis là.' },
      C: { texte: 'Je me moque de lui.',
           suite: 'Samir se tourne. Il se sent encore plus mal.',
           dit: { moi: 'Quelle tête !' } },
      D: { texte: 'Je m’en vais.',
           suite: 'Samir reste seul. Il croit que ça m’est égal.',
           pense: { samir: 'Ça t’est égal ?' } }
    },
    si: {
      bouton: 'Et s’il disait : « Laisse-moi tranquille » ?',
      cette: 'Cette fois, Samir me répond.',
      texte: 'Samir me dit : « Laisse-moi tranquille. »',
      dit: { samir: 'Laisse-moi tranquille.' },
      indice: 'Samir me dit ce qu’il veut.',
      convient: 'D',
      suites: {
        A: { suite: 'Il a déjà répondu. Il veut être seul un moment.',
             dit: { moi: 'Ça va ?' } },
        B: { suite: 'Il a déjà répondu. Il veut être seul un moment.' },
        D: { suite: 'Il a besoin d’être seul. Ce n’est pas contre moi. Je peux revenir plus tard.' }
      }
    }
  },

  19: {
    titre: 'On se moque de moi',
    texte: 'Quelqu’un rit de ma façon de parler.',
    dit: { quelquun: 'Ha ha !' },
    indice: 'Ce n’est pas ma faute.',
    reponses: {
      A: { texte: 'Je dis : « Arrête. »',
           suite: 'Je m’éloigne. C’est cette personne qui a mal agi, pas moi.',
           dit: { moi: 'Arrête.' } },
      B: { texte: 'J’en parle à {Maman}.',
           suite: '[Elle|Il] m’écoute. [Elle|Il] peut m’aider.' },
      C: { texte: 'Je frappe.',
           suite: 'Quelqu’un a mal. Je peux être en colère. Mais je ne frappe pas.' },
      D: { texte: 'Je n’en parle pas.',
           suite: 'Ça peut recommencer. Je n’ai pas à garder ça pour moi.' }
    },
    si: {
      bouton: 'Et si c’était Samir, pour rire ?',
      cette: 'Cette fois, c’est Samir, pour rire.',
      texte: 'Samir rit de ma façon de parler.',
      dit: { samir: 'Ha ha !' },
      indice: 'Samir ne sait pas que ça me blesse.',
      convient: 'AB',
      suites: {
        A: { suite: 'La réponse ne change pas. Samir s’arrête. Il ne savait pas que ça me blessait.',
             dit: { moi: 'Arrête.', samir: 'Pardon.' } },
        B: { suite: 'La réponse ne change pas. Samir s’arrête. Il ne savait pas que ça me blessait.',
             dit: { samir: 'Pardon.' } },
        C: { suite: 'Samir a mal. Je peux être en colère. Mais je ne frappe pas.' }
      }
    }
  },

  20: {
    titre: 'On n’est pas d’accord',
    texte: 'Samir veut voir un film. Moi, je veux jouer.',
    indice: 'Samir a envie d’autre chose. Ce n’est pas contre moi.',
    reponses: {
      A: { texte: 'Je propose un film, puis un jeu.',
           suite: '« D’accord ! » Chacun a un peu ce qu’il voulait.',
           dit: { moi: 'Un film, puis un jeu ?', samir: 'D’accord !' } },
      B: { texte: 'Je joue à côté de lui.',
           suite: 'Ça va aussi. On peut être ensemble et faire deux choses différentes.' },
      C: { texte: 'Je prends la télécommande.',
           suite: 'Samir se lève. Il n’a plus envie de rester.' },
      D: { texte: 'Je dis qu’on n’est plus amis.',
           suite: 'Samir est triste. On peut ne pas être d’accord et rester amis.',
           dit: { moi: 'Tu n’es plus mon ami.' } }
    },
    si: {
      bouton: 'Et si on était chez Samir ?',
      cette: 'Cette fois, on est chez Samir.',
      texte: 'Samir veut voir un film. Moi, je veux jouer.',
      indice: 'C’est la maison de Samir.',
      convient: 'AB',
      suites: {
        A: { suite: 'La réponse ne change pas. Chez lui, il peut choisir en premier. Je peux quand même dire ce que j’aimerais.',
             dit: { moi: 'Un film, puis un jeu ?', samir: 'D’accord !' } },
        B: { suite: 'La réponse ne change pas. Chez lui, il peut choisir en premier. Je peux quand même dire ce que j’aimerais.' }
      }
    }
  }
});
