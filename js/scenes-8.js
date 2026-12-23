/* scenes-8.js — les textes des thèmes 10, 11 et 12 : à la maison, dans la rue
   et dans le bus, à l'atelier et au jeu. Comment corriger une phrase : tout est
   expliqué en haut de scenes.js. */
Scenes.ajouter({

  /* ================= 10. À LA MAISON ================= */
  38: {
    titre: 'La porte de la salle de bain',
    texte: 'Je veux me laver les mains. La porte est fermée.',
    indice: 'Il y a peut-être quelqu’un.',
    reponses: {
      A: { texte: 'Je frappe à la porte.',
           suite: '{Maman} répond : « J’ai bientôt fini ! »',
           dit: { proche: 'J’ai bientôt fini !' } },
      B: { texte: 'J’attends.',
           suite: '{Maman} sort. C’est mon tour.' },
      C: { texte: 'J’ouvre la porte.',
           suite: '{Maman} se lave les dents. [Elle|Il] voulait être [seule|seul].',
           dit: { proche: 'Je suis là !' } },
      D: { texte: 'Je tape très fort.',
           suite: '{Maman} sort. [Elle|Il] a eu peur.',
           dit: { proche: 'Qu’est-ce qu’il y a ?' } }
    },
    si: {
      bouton: 'Et si la porte était ouverte ?',
      cette: 'Cette fois, la porte est ouverte.',
      texte: 'Je veux me laver les mains.',
      indice: 'Il n’y a personne dans la salle de bain.',
      convient: 'AC',
      suites: {
        A: { texte: 'J’entre.',
             suite: 'Il n’y a personne. Je me lave les mains.' },
        B: { suite: 'J’attends longtemps. Il n’y a personne.' },
        C: { texte: 'Je regarde s’il y a quelqu’un.',
             suite: 'Il n’y a personne. Je peux entrer.' },
        D: { texte: 'Je crie dans le couloir.',
             suite: '{Maman} arrive. [Elle|Il] a eu peur.',
             dit: { proche: 'Qu’est-ce qu’il y a ?' } }
      }
    }
  },

  39: {
    titre: 'Je n’aime pas le poisson',
    texte: '{Maman} a fait du poisson. Je n’aime pas ça.',
    indice: '[Elle|Il] a cuisiné pour nous deux.',
    reponses: {
      A: { texte: 'Je dis : « Non merci. »',
           suite: '[Elle|Il] me propose des pâtes.',
           dit: { proche: 'Tu veux des pâtes ?' } },
      B: { texte: 'Je goûte un peu.',
           suite: 'Je n’aime pas. Je laisse le reste.' },
      C: { texte: 'Je jette mon assiette.',
           suite: 'Il y a du poisson par terre. Je peux ne pas aimer. Mais je ne jette pas l’assiette.' },
      D: { texte: 'Je dis : « Beurk ! »',
           suite: '{Maman} est triste. [Elle|Il] a cuisiné longtemps.',
           dit: { moi: 'Beurk !' } }
    },
    si: {
      bouton: 'Et si je mangeais chez Léa ?',
      cette: 'Cette fois, je mange chez Léa.',
      texte: 'Léa a fait du poisson. Je n’aime pas ça.',
      indice: 'Léa ne sait pas que je n’aime pas ça.',
      convient: 'AB',
      suites: {
        A: { suite: 'Léa me propose du pain.',
             dit: { lea: 'Tu veux du pain ?' } },
        C: { suite: 'Il y a du poisson par terre. Je peux ne pas aimer. Mais je ne jette pas l’assiette.' },
        D: { suite: 'Léa est triste. Elle a cuisiné pour moi.',
             dit: { moi: 'Beurk !' } }
      }
    }
  },

  40: {
    titre: 'La tasse cassée',
    texte: 'J’ai cassé la tasse de {Maman}. [Elle|Il] ne le sait pas.',
    indice: '[Elle|Il] va chercher sa tasse.',
    reponses: {
      A: { texte: 'Je le dis à {Maman}.',
           suite: '[Elle|Il] m’aide à ramasser.',
           dit: { proche: 'On va ramasser.' } },
      B: { texte: 'Je montre les morceaux.',
           suite: '[Elle|Il] va chercher le balai.',
           dit: { proche: 'Attention, ça coupe.' } },
      C: { texte: 'Je dis : « C’est le chat. »',
           suite: 'On n’a pas de chat.',
           pense: { proche: 'Quel chat ?' } },
      D: { texte: 'Je cache les morceaux.',
           suite: '[Elle|Il] cherche sa tasse partout.',
           dit: { proche: 'Où est ma tasse ?' } }
    },
    si: {
      bouton: 'Et si mon doigt saignait ?',
      cette: 'Cette fois, mon doigt saigne.',
      texte: 'J’ai cassé la tasse de {Maman}.',
      indice: 'Il me faut un pansement.',
      convient: 'AB',
      suites: {
        A: { suite: '[Elle|Il] voit mon doigt. [Elle|Il] me met un pansement.',
             dit: { proche: 'Montre-moi ton doigt.' } },
        B: { suite: '[Elle|Il] voit mon doigt. [Elle|Il] me met un pansement.',
             dit: { proche: 'Montre-moi ton doigt.' } },
        C: { suite: 'Mon doigt saigne toujours.',
             pense: { proche: 'Quel chat ?' } },
        D: { suite: 'Les morceaux coupent. Mon doigt saigne encore plus.' }
      }
    }
  },

  41: {
    titre: 'La musique de la voisine',
    texte: 'C’est la nuit. Madame Diallo écoute de la musique très fort.',
    indice: 'Elle ne sait pas que je l’entends.',
    reponses: {
      A: { texte: 'Je sonne chez elle.',
           suite: 'Elle baisse le son.',
           dit: { moi: 'C’est trop fort.', diallo: 'Pardon, je baisse !' } },
      B: { texte: 'Je mets mon casque.',
           suite: 'Je n’entends plus la musique.' },
      C: { texte: 'Je tape dans le mur.',
           suite: 'Elle a peur. Je peux être en colère. Mais je ne tape pas dans le mur.',
           pense: { diallo: 'C’est quoi, ce bruit ?' } },
      D: { texte: 'Je mets ma musique plus fort.',
           suite: 'Il y a encore plus de bruit.' }
    },
    si: {
      bouton: 'Et si c’était l’après-midi ?',
      cette: 'Cette fois, c’est l’après-midi.',
      texte: 'Madame Diallo écoute de la musique.',
      indice: 'Le jour, on peut écouter de la musique.',
      convient: 'AB',
      suites: {
        A: { suite: 'Elle baisse un peu le son.',
             dit: { moi: 'C’est un peu fort.', diallo: 'Je baisse un peu.' } }
      }
    }
  },

  /* ================= 11. DANS LA RUE, DANS LE BUS ================= */
  42: {
    titre: 'Le bus est en retard',
    texte: 'C’est l’heure du bus. Il n’est pas là.',
    indice: 'Il y a beaucoup de voitures sur la route.',
    reponses: {
      A: { texte: 'J’attends encore.',
           suite: 'Le bus arrive cinq minutes après.' },
      B: { texte: 'J’appelle {Maman}.',
           suite: '[Elle|Il] sait que j’arrive plus tard.',
           dit: { moi: 'Mon bus est en retard.' } },
      C: { texte: 'Je crie sur la dame.',
           suite: 'Elle a peur. Elle attend le bus aussi.',
           dit: { moi: 'IL EST OÙ ?' } },
      D: { texte: 'Je monte dans un autre bus.',
           suite: 'Ce bus ne va pas chez moi.',
           pense: { moi: 'Où est-ce qu’il va ?' } }
    },
    si: {
      bouton: 'Et s’il n’y avait pas de bus ?',
      cette: 'Cette fois, le panneau dit : « Pas de bus. »',
      texte: 'J’attends le bus.',
      indice: 'Le bus ne viendra pas aujourd’hui.',
      convient: 'B',
      suites: {
        A: { suite: 'J’attends une heure. Le bus ne vient pas.' },
        B: { suite: '[Elle|Il] vient me chercher.',
             dit: { proche: 'Me voilà !' } }
      }
    }
  },

  43: {
    titre: 'Je ne trouve plus mon chemin',
    texte: 'Je vais chez Léa. Je ne reconnais pas la rue.',
    indice: 'Quelqu’un peut m’expliquer le chemin.',
    reponses: {
      A: { texte: 'J’appelle Léa.',
           suite: 'Léa m’explique le chemin.',
           dit: { moi: 'Je suis où ?' } },
      B: { texte: 'Je demande au magasin.',
           suite: 'La vendeuse me montre le chemin.',
           dit: { vendeuse: 'C’est à droite.' } },
      C: { texte: 'Je cours tout droit.',
           suite: 'Je suis encore plus loin.' },
      D: { texte: 'Je monte dans une voiture.',
           suite: 'Stop. Je ne connais pas cette personne.',
           dit: { inconnue: 'Monte !' } }
    },
    si: {
      bouton: 'Et si mon téléphone était éteint ?',
      cette: 'Cette fois, mon téléphone est éteint.',
      texte: 'Je ne reconnais pas la rue.',
      indice: 'Il y a un magasin tout près.',
      convient: 'B',
      suites: {
        A: { texte: 'Je prends mon téléphone.',
             suite: 'Il ne s’allume pas.' }
      }
    }
  },

  44: {
    titre: 'Je bouscule un monsieur',
    texte: 'Je marche vite. Je bouscule un monsieur.',
    indice: 'Il ne sait pas si j’ai fait exprès.',
    reponses: {
      A: { texte: 'Je dis : « Pardon. »',
           suite: 'Il me sourit.',
           dit: { moi: 'Pardon.', monsieur: 'Ce n’est rien.' } },
      B: { texte: 'Je dis : « Ça va ? »',
           suite: 'Il n’a pas mal.',
           dit: { moi: 'Ça va ?', monsieur: 'Oui, merci.' } },
      C: { texte: 'Je le pousse.',
           suite: 'Il a mal. Il est en colère.',
           dit: { monsieur: 'Arrêtez !' } },
      D: { texte: 'Je pars sans rien dire.',
           suite: 'Il croit que j’ai fait exprès.',
           pense: { monsieur: 'C’était exprès ?' } }
    },
    si: {
      bouton: 'Et si c’était lui qui me bousculait ?',
      cette: 'Cette fois, c’est lui qui me bouscule.',
      texte: 'Il me dit : « Pardon ! »',
      dit: { monsieur: 'Pardon !' },
      indice: 'Il n’a pas fait exprès.',
      convient: 'ABD',
      suites: {
        A: { suite: 'On se dit pardon tous les deux.',
             dit: { moi: 'Pardon.' } },
        C: { suite: 'Il a mal. Il avait déjà dit pardon.',
             dit: { monsieur: 'Arrêtez !' } },
        D: { suite: 'Il a dit pardon. Je peux continuer mon chemin.' }
      }
    }
  },

  45: {
    titre: 'Je veux descendre du bus',
    texte: 'C’est mon arrêt. Des gens sont devant la porte.',
    indice: 'Ils ne savent pas que je descends ici.',
    reponses: {
      A: { texte: 'Je dis : « Je descends. »',
           suite: 'Les gens se poussent. Je descends.',
           dit: { moi: 'Je descends, pardon.' } },
      B: { texte: 'Je montre la porte.',
           suite: 'Les gens se poussent. Je peux passer.' },
      C: { texte: 'Je pousse les gens.',
           suite: 'Une dame a mal au bras.',
           dit: { dame: 'Aïe !' } },
      D: { texte: 'J’attends sans rien dire.',
           suite: 'La porte se ferme. Le bus repart.',
           pense: { moi: 'Mon arrêt !' } }
    },
    si: {
      bouton: 'Et si le bus était déjà reparti ?',
      cette: 'Cette fois, le bus roule déjà.',
      texte: 'Je n’ai pas pu descendre.',
      indice: 'Le bus va s’arrêter plus loin.',
      convient: 'D',
      suites: {
        A: { suite: 'Le bus roule. La porte reste fermée.',
             dit: { moi: 'Je descends, pardon.' } },
        B: { suite: 'Le bus roule. La porte reste fermée.' },
        D: { suite: 'Je descends à l’arrêt d’après.' }
      }
    }
  },

  /* ================= 12. À L'ATELIER, AU JEU ================= */
  46: {
    titre: 'Ma peinture est finie',
    texte: 'À l’atelier, ma peinture est finie. Monsieur Martin ne le sait pas.',
    indice: 'Monsieur Martin peut me donner une autre feuille.',
    reponses: {
      A: { texte: 'Je vais lui dire.',
           suite: 'Il me donne une autre feuille.',
           dit: { moi: 'J’ai fini.' } },
      B: { texte: 'Je range ma table.',
           suite: 'Ma table est propre. Il vient me voir.' },
      C: { texte: 'Je rentre chez moi.',
           suite: 'Il me cherche. L’atelier n’est pas fini.',
           pense: { martin: 'Il n’y a plus personne ?' } },
      D: { texte: 'J’attends sans rien dire.',
           suite: 'Il croit que je peins encore.' }
    },
    si: {
      bouton: 'Et si c’était l’heure de partir ?',
      cette: 'Cette fois, c’est l’heure de partir.',
      texte: 'Ma peinture est finie.',
      indice: 'L’atelier va fermer.',
      convient: 'ABC',
      suites: {
        A: { suite: 'Il me dit : « À demain ! »',
             dit: { moi: 'J’ai fini.', martin: 'À demain !' } },
        B: { suite: 'Ma table est propre pour demain.' },
        C: { suite: 'L’atelier est fini. Je rentre.',
             dit: { martin: 'À demain !' } },
        D: { suite: 'L’atelier ferme. Il me demande de partir.',
             dit: { martin: 'On ferme !' } }
      }
    }
  },

  47: {
    titre: 'Le papier est trop petit',
    texte: 'J’ai coupé un papier. Il est trop petit.',
    indice: 'Monsieur Martin sait comment faire.',
    reponses: {
      A: { texte: 'Je demande de l’aide.',
           suite: 'Il me montre comment mesurer.',
           dit: { moi: 'Il est trop petit.' } },
      B: { texte: 'J’en coupe un autre.',
           suite: 'Cette fois, il a la bonne taille.' },
      C: { texte: 'Je déchire le papier.',
           suite: 'Il y a des morceaux partout. Je peux être en colère. Mais je ne déchire pas le papier.' },
      D: { texte: 'Je le cache.',
           suite: 'Monsieur Martin cherche le papier.',
           dit: { martin: 'Où est le papier ?' } }
    },
    si: {
      bouton: 'Et si c’était le dernier papier ?',
      cette: 'Cette fois, c’était le dernier papier.',
      texte: 'Je l’ai coupé trop petit.',
      indice: 'Il faut aller chercher un autre papier.',
      convient: 'A',
      suites: {
        A: { suite: 'Il va chercher un autre papier.',
             dit: { martin: 'J’en apporte un.' } },
        B: { texte: 'Je cherche un autre papier.',
             suite: 'Il n’y a plus de papier.' }
      }
    }
  },

  48: {
    titre: 'Samir prend ma colle',
    texte: 'Samir prend ma colle. J’en ai besoin.',
    indice: 'Samir croit que j’ai fini.',
    reponses: {
      A: { texte: 'Je la demande.',
           suite: 'Samir me rend la colle.',
           dit: { samir: 'Tiens !' } },
      B: { texte: 'J’attends.',
           suite: 'Samir finit. Il me rend la colle.' },
      C: { texte: 'Je tape Samir.',
           suite: 'Samir a mal. Je peux être en colère. Mais je ne tape pas.',
           dit: { samir: 'Aïe !' } },
      D: { texte: 'Je crie : « Voleur ! »',
           suite: 'Samir est triste. Je peux être en colère. Mais je n’insulte pas.',
           dit: { moi: 'VOLEUR !' } }
    },
    si: {
      bouton: 'Et si c’était la colle de Samir ?',
      cette: 'Cette fois, c’est la colle de Samir.',
      texte: 'Samir prend la colle. J’en ai besoin.',
      indice: 'Samir peut me la prêter après.',
      convient: 'AB',
      suites: {
        A: { suite: 'Samir me la prête après.',
             dit: { samir: 'Je finis, et je te la prête.' } },
        B: { suite: 'Samir finit. Il me prête la colle.' },
        D: { suite: 'Samir est triste. C’est sa colle.',
             dit: { moi: 'VOLEUR !' } }
      }
    }
  },

  49: {
    titre: 'Léa me demande : « Ça va ? »',
    texte: 'C’est la pause. Léa me demande : « Ça va ? »',
    dit: { lea: 'Ça va ?' },
    indice: 'Elle attend une réponse courte.',
    reponses: {
      A: { texte: 'Je dis : « Oui, et toi ? »',
           suite: 'Léa me répond.',
           dit: { moi: 'Oui, et toi ?', lea: 'Oui, merci !' } },
      B: { texte: 'Je dis : « Pas trop. »',
           suite: 'Léa s’assoit avec moi.',
           dit: { moi: 'Pas trop.', lea: 'Raconte-moi.' } },
      C: { texte: 'Je lui tourne le dos.',
           suite: 'Léa croit que je suis en colère.',
           pense: { lea: 'Tu es en colère ?' } },
      D: { texte: 'Je parle sans m’arrêter.',
           suite: 'La pause est finie. Léa n’a pas pu parler.' }
    },
    si: {
      bouton: 'Et si j’avais mal à la tête ?',
      cette: 'Cette fois, j’ai mal à la tête.',
      texte: 'Léa me demande : « Ça va ? »',
      dit: { lea: 'Ça va ?' },
      indice: 'Léa ne voit pas que j’ai mal.',
      convient: 'B',
      suites: {
        A: { suite: 'Léa ne sait pas que j’ai mal.',
             dit: { moi: 'Oui, et toi ?' } },
        B: { suite: 'Léa m’apporte un verre d’eau.',
             dit: { lea: 'Tiens, de l’eau.' } },
        D: { suite: 'J’ai encore plus mal à la tête.' }
      }
    }
  },

  50: {
    titre: 'Samir gagne aux cartes',
    texte: 'Je joue aux cartes avec Samir. Il gagne.',
    indice: 'Je peux être en colère. On peut rejouer.',
    reponses: {
      A: { texte: 'Je dis : « Bien joué ! »',
           suite: 'Samir est content.',
           dit: { moi: 'Bien joué !', samir: 'Merci !' } },
      B: { texte: 'Je dis : « On rejoue ? »',
           suite: 'Samir mélange les cartes.',
           dit: { moi: 'On rejoue ?', samir: 'Oui !' } },
      C: { texte: 'Je jette les cartes.',
           suite: 'Les cartes tombent. Je peux être en colère. Mais je ne jette pas les cartes.' },
      D: { texte: 'Je dis : « Tu as triché. »',
           suite: 'Samir est triste. Il n’a pas triché.',
           dit: { moi: 'Tu as triché.' } }
    },
    si: {
      bouton: 'Et si c’était moi qui gagnais ?',
      cette: 'Cette fois, c’est moi qui gagne.',
      texte: 'Je joue aux cartes avec Samir.',
      indice: 'Samir a joué avec moi.',
      convient: 'AB',
      suites: {
        A: { suite: 'Samir a bien joué aussi. Il sourit.',
             dit: { moi: 'Bien joué !', samir: 'Toi aussi !' } },
        C: { suite: 'Les cartes tombent. Samir ne veut plus jouer.' },
        D: { texte: 'Je dis : « Tu es nul. »',
             suite: 'Samir est triste. Je peux gagner. Mais je n’insulte pas.',
             dit: { moi: 'Tu es nul.' } }
      }
    }
  }
});
