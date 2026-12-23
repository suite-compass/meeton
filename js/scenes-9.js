/* scenes-9.js — LES BASES : des scènes très simples, pour les niveaux 1 et 2.
   Comment corriger une phrase : tout est expliqué au début de scenes.js.

   Ici, trois réponses : A convient, C et D posent problème. Pas de « Et si… ? » :
   ces scènes ne servent pas au niveau 4. Le niveau de chaque scène se règle
   dans scenes.js, dans la liste DEGRES. */
Scenes.ajouter({

  /* ================= PARLER ENSEMBLE ================= */
  51: {
    titre: 'Samir est trop loin',
    texte: 'Samir est au bout du couloir. Je veux lui parler.',
    indice: 'De loin, on entend mal.',
    reponses: {
      A: { texte: 'Je m’approche.',
           suite: 'Samir m’entend. On se parle.',
           dit: { moi: 'Ça va ?', samir: 'Oui !' } },
      C: { texte: 'Je parle de loin.',
           suite: 'Samir est trop loin. Il n’entend pas.',
           dit: { moi: 'Ça va ?' }, pense: { samir: '?' } },
      D: { texte: 'Je crie.',
           suite: 'Je crie trop fort. La dame a mal aux oreilles.',
           dit: { moi: 'SAMIR !' } }
    }
  },

  52: {
    titre: 'Ils parlent d’un film',
    texte: 'Léa et Samir parlent d’un film. Je veux parler des trains.',
    indice: 'Ils n’ont pas fini de parler.',
    reponses: {
      A: { texte: 'J’attends la fin.',
           suite: 'Ils ont fini. Maintenant, ils m’écoutent.' },
      C: { texte: 'Je parle des trains.',
           suite: 'Je coupe la parole. Léa n’a pas fini.',
           pense: { lea: 'Je parlais du film.' } },
      D: { texte: 'Je parle plus fort.',
           suite: 'Tout le monde parle. On ne comprend rien.' }
    }
  },

  53: {
    titre: 'Chacun son tour',
    texte: 'Samir raconte sa journée. Je veux parler aussi.',
    indice: 'Samir parle en premier.',
    reponses: {
      A: { texte: 'J’écoute d’abord.',
           suite: 'Samir a fini. C’est mon tour.',
           dit: { samir: 'Et toi ?' } },
      C: { texte: 'Je parle en même temps.',
           suite: 'On parle tous les deux. On ne s’entend pas.' },
      D: { texte: 'Je m’en vais.',
           suite: 'Samir n’a pas fini. Il est triste.' }
    }
  },

  55: {
    titre: 'Samir a son casque',
    texte: 'Samir écoute de la musique. Je veux lui parler.',
    indice: 'Avec son casque, il n’entend pas.',
    reponses: {
      A: { texte: 'Je lui fais signe.',
           suite: 'Samir enlève son casque. Il m’écoute.' },
      C: { texte: 'Je lui parle.',
           suite: 'Samir ne répond pas. Il n’entend pas.',
           dit: { moi: 'Ça va ?' } },
      D: { texte: 'Je prends son casque.',
           suite: 'Samir sursaute. Il est fâché.',
           dit: { samir: 'Hé !' } }
    }
  },

  /* ================= MON CORPS, MA BULLE ================= */
  54: {
    titre: 'Trop près',
    texte: 'Je parle avec Léa. Je suis tout près d’elle.',
    indice: 'Léa a besoin de place.',
    reponses: {
      A: { texte: 'Je recule un peu.',
           suite: 'Léa a de la place. Elle sourit.' },
      C: { texte: 'Je m’approche encore.',
           suite: 'Léa recule. Je suis trop près.',
           pense: { lea: 'C’est trop près.' } },
      D: { texte: 'Je touche ses cheveux.',
           suite: 'Léa n’aime pas ça. Je dois demander avant.',
           dit: { lea: 'Arrête !' } }
    }
  },

  /* ================= DEMANDER, ATTENDRE ================= */
  56: {
    titre: 'La bouteille est loin',
    texte: 'J’ai soif. La bouteille est près de Léa.',
    indice: 'Léa peut me donner la bouteille.',
    reponses: {
      A: { texte: 'Je dis : « L’eau, s’il te plaît. »',
           suite: 'Léa me donne la bouteille.',
           dit: { lea: 'Tiens !' } },
      C: { texte: 'Je bois dans le verre de Léa.',
           suite: 'C’est son verre. Léa est fâchée.',
           dit: { lea: 'C’est mon verre !' } },
      D: { texte: 'Je crie : « De l’eau ! »',
           suite: 'Léa sursaute. Elle a eu peur.',
           dit: { moi: 'DE L’EAU !' } }
    }
  },

  /* ================= QUAND ÇA SE PASSE MAL ================= */
  57: {
    titre: 'Samir s’est cogné',
    texte: 'Samir se cogne la tête. Il a mal.',
    indice: 'Samir a peut-être besoin d’aide.',
    reponses: {
      A: { texte: 'Je demande : « Ça va ? »',
           suite: 'Samir me répond. Je reste avec lui.',
           dit: { moi: 'Ça va ?', samir: 'J’ai mal.' } },
      C: { texte: 'Je ris.',
           suite: 'Samir a mal. Il est triste.' },
      D: { texte: 'Je m’en vais.',
           suite: 'Samir a mal. Il reste seul.' }
    }
  },

  58: {
    titre: 'Mon dessin est déchiré',
    texte: 'Mon dessin est déchiré. Je suis en colère.',
    indice: 'Léa n’a pas déchiré mon dessin.',
    reponses: {
      A: { texte: 'Je vais au calme.',
           suite: 'Je respire. Ça va mieux.' },
      C: { texte: 'Je tape sur la table.',
           suite: 'J’ai mal à la main. Je peux être en colère. Mais je ne me fais pas mal.',
           dit: { moi: 'Aïe !' } },
      D: { texte: 'Je crie sur Léa.',
           suite: 'Léa a peur. Elle n’a rien fait.',
           dit: { moi: 'C’EST TOI !' } }
    }
  },

  /* ================= MESSAGES ET TÉLÉPHONE ================= */
  59: {
    titre: 'Mon téléphone sonne',
    texte: 'Mon téléphone sonne. C’est {Maman}.',
    indice: 'Au téléphone, on ne me voit pas.',
    reponses: {
      A: { texte: 'Je dis : « Allô ? »',
           suite: '{Maman} m’entend. On se parle.',
           dit: { proche: 'Coucou !' } },
      C: { texte: 'Je décroche sans parler.',
           suite: '{Maman} n’entend rien.',
           dit: { proche: 'Allô ? Tu es là ?' } },
      D: { texte: 'Je crie dans le téléphone.',
           suite: '{Maman} a mal aux oreilles.',
           dit: { moi: 'ALLÔ !' } }
    }
  },

  60: {
    titre: 'Samir me parle',
    texte: 'Samir me parle. Je regarde mon téléphone.',
    indice: 'Samir attend que je l’écoute.',
    reponses: {
      A: { texte: 'Je pose mon téléphone.',
           suite: 'J’écoute Samir. Il sourit.' },
      C: { texte: 'Je regarde encore l’écran.',
           suite: 'Samir croit que je n’écoute pas.',
           pense: { samir: 'Tu m’écoutes ?' } },
      D: { texte: 'Je mets une vidéo.',
           suite: 'Le son est fort. Samir arrête de parler.' }
    }
  },

  /* ================= AU MAGASIN ================= */
  61: {
    titre: 'La vendeuse me dit bonjour',
    texte: 'C’est mon tour. La vendeuse me dit bonjour.',
    dit: { vendeuse: 'Bonjour !' },
    indice: 'Elle attend ma réponse.',
    reponses: {
      A: { texte: 'Je dis bonjour.',
           suite: 'Elle sourit.',
           dit: { moi: 'Bonjour !' } },
      C: { texte: 'Je ne réponds pas.',
           suite: 'Elle attend. Elle croit que je n’ai pas entendu.',
           pense: { vendeuse: '?' } },
      D: { texte: 'Je pars avec mon sac.',
           suite: 'Stop. Je n’ai pas payé.',
           dit: { vendeuse: 'Attendez !' } }
    }
  },

  /* ================= DES AMIS À LA MAISON ================= */
  62: {
    titre: 'Samir rentre chez lui',
    texte: 'Samir est devant la porte. Il rentre chez lui.',
    indice: 'La visite est finie.',
    reponses: {
      A: { texte: 'Je dis : « Au revoir ! »',
           suite: 'Samir me répond. Puis il part.',
           dit: { samir: 'À bientôt !' } },
      C: { texte: 'Je bloque la porte.',
           suite: 'Samir ne peut pas sortir.',
           dit: { samir: 'Je veux passer.' } },
      D: { texte: 'Je retourne jouer.',
           suite: 'Samir part. Je n’ai pas dit au revoir.' }
    }
  },

  /* ================= À LA MAISON ================= */
  63: {
    titre: '{Maman} dort',
    texte: '{Maman} dort. Je veux écouter de la musique.',
    indice: 'Le bruit réveille les gens.',
    reponses: {
      A: { texte: 'Je mets mon casque.',
           suite: 'J’entends ma musique. {Maman} dort.' },
      C: { texte: 'Je mets le son fort.',
           suite: 'Le bruit réveille {Maman}.' },
      D: { texte: 'Je réveille {Maman}.',
           suite: '[Elle est encore fatiguée|Il est encore fatigué].' }
    }
  }
});
