/* scenes-7.js — les textes des thèmes 7, 8 et 9 : les magasins et le café,
   les rendez-vous, les amis à la maison. Comment corriger une phrase : tout est
   expliqué en haut de scenes.js.

   Une phrase, une seule idée. On dit ce qui se passe, jamais une idée générale. */
Scenes.ajouter({

  /* ================= 7. AU MAGASIN, AU CAFÉ ================= */
  26: {
    titre: 'Plus de croissants',
    texte: 'À la boulangerie, je veux un croissant. Il n’y en a plus.',
    indice: 'La vendeuse n’a plus de croissants à vendre.',
    reponses: {
      A: { texte: 'Je choisis autre chose.',
           suite: 'Je prends un pain au chocolat.',
           dit: { moi: 'Un pain au chocolat, s’il vous plaît.' } },
      B: { texte: 'Je dis au revoir.',
           suite: 'La vendeuse me répond : « Au revoir ! »',
           dit: { moi: 'Tant pis, au revoir.', vendeuse: 'Au revoir !' } },
      C: { texte: 'Je crie.',
           suite: 'La vendeuse a peur. Il n’y a toujours pas de croissant.',
           dit: { moi: 'MON CROISSANT !' } },
      D: { texte: 'J’attends sans rien dire.',
           suite: 'La vendeuse ne sait pas ce que je veux.',
           pense: { vendeuse: 'Vous voulez quoi ?' } }
    },
    si: {
      bouton: 'Et s’ils étaient dans le four ?',
      cette: 'Cette fois, les croissants sont dans le four.',
      texte: 'La vendeuse me dit : « Dans cinq minutes. »',
      dit: { vendeuse: 'Dans cinq minutes.' },
      indice: 'Les croissants arrivent bientôt.',
      convient: 'ABD',
      suites: {
        A: { suite: 'Je n’attends pas. Je prends un pain au chocolat.',
             dit: { moi: 'Un pain au chocolat, s’il vous plaît.' } },
        D: { suite: 'Les croissants arrivent. J’en prends un.' }
      }
    }
  },

  27: {
    titre: 'Je cherche mon argent',
    texte: 'À la caisse, je cherche mon argent. Des gens attendent derrière moi.',
    indice: 'Tout le monde met un peu de temps à payer.',
    reponses: {
      A: { texte: 'Je dis : « Un moment. »',
           suite: 'La vendeuse attend. Je trouve mon argent.',
           dit: { moi: 'Un moment.' } },
      B: { texte: 'Je demande de l’aide.',
           suite: 'La vendeuse m’aide à compter.',
           dit: { moi: 'Vous pouvez m’aider ?' } },
      C: { texte: 'Je pars avec mon sac.',
           suite: 'La vendeuse m’appelle. Je n’ai pas payé.',
           dit: { vendeuse: 'Attendez !' } },
      D: { texte: 'Je jette mes pièces.',
           suite: 'Les pièces sont par terre. Je peux être en colère. Mais je ne jette pas les pièces.' }
    },
    si: {
      bouton: 'Et s’il me manquait deux euros ?',
      cette: 'Cette fois, il me manque deux euros.',
      texte: 'Je suis à la caisse. Des gens attendent derrière moi.',
      indice: 'Je n’ai pas assez pour tout acheter.',
      convient: 'B',
      suites: {
        A: { suite: 'Je cherche encore. Il manque toujours deux euros.',
             dit: { moi: 'Un moment.' } },
        B: { suite: 'La vendeuse retire une chose. Je peux payer.',
             dit: { vendeuse: 'On enlève une chose ?' } }
      }
    }
  },

  28: {
    titre: 'Ce n’est pas mon plat',
    texte: 'Au café, j’ai demandé des pâtes. Le serveur m’apporte une salade.',
    indice: 'Le serveur s’est trompé d’assiette.',
    reponses: {
      A: { texte: 'Je demande mes pâtes.',
           suite: 'Le serveur m’apporte des pâtes.',
           dit: { serveur: 'Pardon ! Voilà vos pâtes.' } },
      B: { texte: 'Je mange la salade.',
           suite: 'Elle est bonne. Je la garde.' },
      C: { texte: 'Je pousse l’assiette par terre.',
           suite: 'La salade est par terre. Je peux être en colère. Mais je ne jette pas l’assiette.' },
      D: { texte: 'Je ne mange pas.',
           suite: 'J’ai faim. Le serveur ne sait pas pourquoi.',
           pense: { serveur: 'Un problème ?' } }
    },
    si: {
      bouton: 'Et s’il y avait des noix dedans ?',
      cette: 'Cette fois, il y a des noix. Les noix me rendent malade.',
      texte: 'Le serveur m’apporte une salade avec des noix.',
      indice: 'Je ne peux pas manger de noix.',
      convient: 'AD',
      suites: {
        B: { suite: 'J’ai mal au ventre. Les noix me rendent malade.' },
        D: { suite: 'Je ne touche pas la salade. Je préviens le serveur.',
             dit: { moi: 'Les noix me rendent malade.' } }
      }
    }
  },

  29: {
    titre: 'La cabine est fermée',
    texte: 'Je veux essayer un pull. Le rideau de la cabine est fermé.',
    indice: 'Je vois des pieds sous le rideau.',
    reponses: {
      A: { texte: 'J’attends devant.',
           suite: 'Une dame sort. C’est mon tour.' },
      B: { texte: 'Je dis : « C’est pris ? »',
           suite: 'Une dame répond : « Oui ! » J’attends.',
           dit: { moi: 'C’est pris ?', dame: 'Oui !' } },
      C: { texte: 'J’ouvre le rideau.',
           suite: 'Il y a une dame. Elle voulait être seule.',
           dit: { dame: 'Hé !' } },
      D: { texte: 'Je pose le pull par terre.',
           suite: 'Quelqu’un marche dessus. Le pull est sale.' }
    },
    si: {
      bouton: 'Et si je ne voyais pas de pieds ?',
      cette: 'Cette fois, je ne vois pas de pieds.',
      texte: 'Le rideau de la cabine est fermé.',
      indice: 'La cabine est peut-être vide.',
      convient: 'B',
      suites: {
        A: { suite: 'J’attends longtemps. Personne ne sort.' },
        B: { suite: 'Personne ne répond. La cabine est vide.',
             dit: { moi: 'C’est pris ?' } },
        C: { suite: 'La cabine est vide. Avant d’ouvrir, je demande.' }
      }
    }
  },

  /* ================= 8. CHEZ LE COIFFEUR, AUX RENDEZ-VOUS ================= */
  30: {
    titre: 'Chez le coiffeur',
    texte: 'La coiffeuse me demande : « Quelle coupe ? »',
    dit: { coiffeuse: 'Quelle coupe ?' },
    indice: 'Elle ne sait pas ce que je veux.',
    reponses: {
      A: { texte: 'Je montre une photo.',
           suite: 'Elle regarde la photo. Elle sait quoi faire.',
           dit: { coiffeuse: 'D’accord !' } },
      B: { texte: 'Je dis : « Plus court. »',
           suite: 'Elle coupe un peu. Elle me demande si ça va.',
           dit: { coiffeuse: 'Comme ça ?' } },
      C: { texte: 'Je prends les ciseaux.',
           suite: 'Elle a peur. Les ciseaux coupent.',
           dit: { coiffeuse: 'Attention !' } },
      D: { texte: 'Je ne réponds pas.',
           suite: 'Elle ne sait pas quoi couper.',
           pense: { coiffeuse: 'Je coupe quoi ?' } }
    },
    si: {
      bouton: 'Et si je n’avais pas envie de parler ?',
      cette: 'Cette fois, je n’ai pas envie de parler.',
      texte: 'La coiffeuse me demande : « Quelle coupe ? »',
      indice: 'Je peux montrer, sans parler.',
      convient: 'A',
      suites: {
        A: { suite: 'Elle regarde la photo. Je n’ai pas besoin de parler.',
             dit: { coiffeuse: 'D’accord !' } },
        B: { suite: 'Parler me fatigue. Une photo suffit.' }
      }
    }
  },

  31: {
    titre: 'L’eau est trop chaude',
    texte: 'La coiffeuse me lave les cheveux. L’eau est trop chaude.',
    indice: 'Elle ne sait pas que l’eau me fait mal.',
    reponses: {
      A: { texte: 'Je dis : « Trop chaud. »',
           suite: 'Elle met de l’eau tiède. Je n’ai plus mal.',
           dit: { coiffeuse: 'Et là, ça va ?' } },
      B: { texte: 'Je lève la main.',
           suite: 'Elle arrête l’eau.',
           dit: { coiffeuse: 'Ça ne va pas ?' } },
      C: { texte: 'Je me lève d’un coup.',
           suite: 'Il y a de l’eau partout.' },
      D: { texte: 'Je ne dis rien.',
           suite: 'L’eau est toujours trop chaude. J’ai mal.' }
    },
    si: {
      bouton: 'Et si l’eau était tiède ?',
      cette: 'Cette fois, l’eau est tiède.',
      texte: 'La coiffeuse me lave les cheveux.',
      indice: 'L’eau ne me fait pas mal.',
      convient: 'D',
      suites: {
        A: { suite: 'Elle met de l’eau froide. J’ai froid.' },
        B: { suite: 'Elle arrête l’eau. Mes cheveux ne sont pas lavés.',
             dit: { coiffeuse: 'Ça ne va pas ?' } },
        D: { suite: 'Je ferme les yeux. L’eau est agréable.' }
      }
    }
  },

  32: {
    titre: 'Chez la dentiste',
    texte: 'La dentiste soigne ma dent. J’ai un peu mal.',
    indice: 'La bouche ouverte, je ne peux pas parler.',
    reponses: {
      A: { texte: 'Je lève la main.',
           suite: 'Elle s’arrête.',
           dit: { dentiste: 'On fait une pause.' } },
      B: { texte: 'Je serre une balle.',
           suite: 'Serrer la balle m’aide. C’est bientôt fini.' },
      C: { texte: 'Je lui mords le doigt.',
           suite: 'Elle a mal. J’ai mal aussi. Mais je ne mords pas.',
           dit: { dentiste: 'Aïe !' } },
      D: { texte: 'Je pousse son bras.',
           suite: 'Son outil pique. Je peux me blesser.' }
    },
    si: {
      bouton: 'Et si j’avais très mal ?',
      cette: 'Cette fois, j’ai très mal.',
      texte: 'La dentiste soigne ma dent.',
      indice: 'Elle peut calmer la douleur.',
      convient: 'A',
      suites: {
        A: { suite: 'Elle s’arrête. Elle endort ma dent.',
             dit: { dentiste: 'Je vais vous aider.' } },
        B: { suite: 'J’ai toujours très mal. Elle ne le sait pas.' }
      }
    }
  },

  33: {
    titre: 'Le docteur est en retard',
    texte: 'C’est l’heure de mon rendez-vous. Le docteur ne vient pas.',
    indice: 'Le docteur soigne encore quelqu’un.',
    reponses: {
      A: { texte: 'Je lis en attendant.',
           suite: 'Je lis dix pages. Puis c’est mon tour.' },
      B: { texte: 'Je demande si c’est long.',
           suite: 'On me répond : « Dix minutes. »',
           dit: { soignante: 'Dix minutes.' } },
      C: { texte: 'J’ouvre la porte du docteur.',
           suite: 'Il soigne une dame. Je dois ressortir.',
           dit: { docteur: 'Attendez dehors, s’il vous plaît.' } },
      D: { texte: 'Je rentre chez moi.',
           suite: 'Le docteur m’appelle. Ma chaise est vide.' }
    },
    si: {
      bouton: 'Et si le docteur m’appelait ?',
      cette: 'Cette fois, le docteur m’appelle.',
      texte: 'Il ouvre la porte et dit : « C’est à vous ! »',
      dit: { docteur: 'C’est à vous !' },
      indice: 'C’est mon tour.',
      convient: 'BC',
      suites: {
        A: { texte: 'Je continue de lire.',
             suite: 'Le docteur m’attend. C’est mon tour.',
             pense: { docteur: 'On ne m’entend pas ?' } },
        B: { texte: 'Je dis : « J’arrive ! »',
             suite: 'Je me lève. Le docteur m’attend.',
             dit: { moi: 'J’arrive !' } },
        C: { texte: 'J’entre.',
             suite: 'Le docteur me dit bonjour.',
             dit: { docteur: 'Bonjour !' } },
        D: { suite: 'C’était mon tour. Je n’ai pas vu le docteur.' }
      }
    }
  },

  /* ================= 9. DES AMIS À LA MAISON ================= */
  34: {
    titre: 'On sonne à la porte',
    texte: 'J’ai invité Samir et Léa. On sonne.',
    indice: 'Samir et Léa viennent chez moi aujourd’hui.',
    reponses: {
      A: { texte: 'J’ouvre la porte.',
           suite: 'Samir et Léa entrent.',
           dit: { moi: 'Bonjour, entrez !' } },
      B: { texte: 'Je dis : « J’arrive ! »',
           suite: 'Ils attendent un peu. J’ouvre.',
           dit: { moi: 'J’arrive !' } },
      C: { texte: 'Je me cache.',
           suite: 'Samir et Léa m’appellent. Ils s’inquiètent.',
           dit: { samir: 'Tu es là ?' } },
      D: { texte: 'Je n’ouvre pas.',
           suite: 'Samir et Léa restent dehors.',
           pense: { lea: 'Il n’y a personne ?' } }
    },
    si: {
      bouton: 'Et si je n’attendais personne ?',
      cette: 'Cette fois, je n’attends personne.',
      texte: 'On sonne à la porte.',
      indice: 'Je ne sais pas qui est derrière la porte.',
      convient: 'D',
      suites: {
        A: { suite: 'C’est une personne que je ne connais pas.',
             dit: { inconnue: 'Je peux entrer ?' } },
        B: { suite: 'La personne attend. Je ne la connais pas.' },
        C: { suite: 'La porte est fermée. Je n’ai pas besoin de me cacher.' },
        D: { suite: 'La personne repart. J’ai le droit de ne pas ouvrir.' }
      }
    }
  },

  35: {
    titre: 'La dernière part',
    texte: 'Il reste une part de gâteau. On est trois.',
    indice: 'Samir et Léa regardent le gâteau.',
    reponses: {
      A: { texte: 'Je la coupe en trois.',
           suite: 'Chacun mange un petit morceau.' },
      B: { texte: 'Je demande : « Qui en veut ? »',
           suite: 'Samir n’a plus faim. Léa et moi, on partage.',
           dit: { moi: 'Qui en veut ?', lea: 'Moi !' } },
      C: { texte: 'Je cache l’assiette.',
           suite: 'Samir cherche le gâteau.',
           dit: { samir: 'Il est où, le gâteau ?' } },
      D: { texte: 'Je la mange.',
           suite: 'Léa est triste. Elle en voulait un peu.' }
    },
    si: {
      bouton: 'Et s’ils n’avaient plus faim ?',
      cette: 'Cette fois, Samir et Léa n’ont plus faim.',
      texte: 'Il reste une part de gâteau.',
      dit: { lea: 'Je n’ai plus faim.' },
      indice: 'Ils ne veulent plus de gâteau.',
      convient: 'BD',
      suites: {
        A: { suite: 'Ils n’ont plus faim. Ils laissent leur morceau.' },
        B: { suite: 'Ils disent : « Non merci. » La part est pour moi.',
             dit: { moi: 'Qui en veut ?', lea: 'Non merci.' } },
        D: { suite: 'La part est pour moi. Elle est bonne.' }
      }
    }
  },

  36: {
    titre: 'Samir prend mon avion',
    texte: 'Samir prend mon avion. J’ai peur qu’il le casse.',
    indice: 'Samir ne sait pas que l’avion est fragile.',
    reponses: {
      A: { texte: 'Je dis : « Attention ! »',
           suite: 'Samir le repose doucement.',
           dit: { samir: 'D’accord.' } },
      B: { texte: 'Je lui donne un autre jeu.',
           suite: 'Samir me rend l’avion. Il prend la manette.' },
      C: { texte: 'Je tire sur l’avion.',
           suite: 'L’avion est cassé. Je peux avoir peur. Mais je ne tire pas.' },
      D: { texte: 'Je ne dis rien.',
           suite: 'Samir joue avec. J’ai toujours peur.',
           pense: { moi: 'Mon avion…' } }
    },
    si: {
      bouton: 'Et si Samir demandait avant ?',
      cette: 'Cette fois, Samir demande avant.',
      texte: 'Il me dit : « Je peux le prendre ? »',
      dit: { samir: 'Je peux le prendre ?' },
      indice: 'Je peux dire oui. Je peux dire non.',
      convient: 'AB',
      suites: {
        A: { texte: 'Je dis : « Oui, attention ! »',
             suite: 'Samir le prend doucement.',
             dit: { samir: 'Je fais attention.' } },
        B: { suite: 'L’avion reste à sa place. Samir joue avec la manette.' },
        C: { texte: 'Je crie : « Non ! »',
             suite: 'Samir a peur. Je peux dire non. Mais je ne crie pas.',
             dit: { moi: 'NON !' } },
        D: { suite: 'Samir attend ma réponse.',
             pense: { samir: 'Oui ou non ?' } }
      }
    }
  },

  37: {
    titre: 'J’ai besoin de calme',
    texte: 'Samir et Léa sont chez moi. J’ai besoin de calme.',
    indice: 'Samir et Léa ne le savent pas.',
    reponses: {
      A: { texte: 'Je dis : « J’ai besoin de repos. »',
           suite: 'Samir et Léa rentrent chez eux.',
           dit: { lea: 'D’accord, à bientôt !' } },
      B: { texte: 'Je vais dans ma chambre.',
           suite: 'Je me repose. Après, je retourne les voir.' },
      C: { texte: 'Je pousse Léa dehors.',
           suite: 'Léa est triste. Je peux vouloir du calme. Mais je ne pousse pas.' },
      D: { texte: 'J’éteins la lumière.',
           suite: 'Samir ne voit plus rien.',
           dit: { samir: 'Hé ! La lumière !' } }
    },
    si: {
      bouton: 'Et s’ils dormaient chez moi ?',
      cette: 'Cette fois, Samir et Léa dorment chez moi.',
      texte: 'C’est le soir. J’ai besoin de calme.',
      indice: 'Ils restent chez moi jusqu’à demain.',
      convient: 'AB',
      suites: {
        A: { suite: 'Samir et Léa vont se coucher.',
             dit: { lea: 'Bonne nuit !' } },
        C: { suite: 'Il fait nuit. Léa ne sait pas où aller.' }
      }
    }
  }
});
