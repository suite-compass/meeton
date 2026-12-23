/* scenes-3.js — les textes du thème 3 : Demander, attendre.
   Le mode d'emploi est en haut de scenes.js. */
Scenes.ajouter({

  9: {
    titre: 'À la boulangerie',
    texte: 'Je veux du pain. Trois personnes attendent déjà.',
    indice: 'Les autres étaient là avant moi.',
    reponses: {
      A: { texte: 'Je fais la queue.',
           suite: 'Quand c’est mon tour, la vendeuse me dit bonjour.',
           dit: { vendeuse: 'Bonjour !' } },
      B: { texte: 'Je demande si c’est la queue.',
           suite: '« Oui. » Je me mets derrière.',
           dit: { moi: 'Vous faites la queue ?', cliente: 'Oui.' } },
      C: { texte: 'Je vais au comptoir.',
           suite: 'Une dame dit : « On attend aussi. » Elle est là depuis longtemps.',
           dit: { dame: 'On attend aussi.' } },
      D: { texte: 'Je crie : « Une baguette ! »',
           suite: 'La vendeuse sert déjà quelqu’un. Elle ne peut pas faire deux choses à la fois.',
           dit: { moi: 'Une baguette !' } }
    },
    si: {
      bouton: 'Et s’il n’y avait personne ?',
      cette: 'Cette fois, personne n’attend.',
      texte: 'Je veux du pain. La vendeuse est au comptoir.',
      indice: 'Il n’y a personne devant moi.',
      convient: 'BC',
      suites: {
        A: { texte: 'J’attends à l’entrée.',
             suite: 'Il n’y a personne devant moi. Je peux avancer.' },
        B: { texte: 'Je demande : « C’est à moi ? »',
             suite: 'La vendeuse me dit oui. Je peux avancer.',
             dit: { moi: 'C’est à moi ?', vendeuse: 'Oui !' } },
        C: { suite: 'La vendeuse est libre. Je dis bonjour et je demande du pain.',
             dit: { moi: 'Bonjour ! Une baguette, s’il vous plaît.' } },
        /* Pas dans le cahier des charges : la suite de départ parle d'un autre client. */
        D: { suite: 'La vendeuse est surprise. Elle m’entend très bien sans crier.',
             dit: { moi: 'Une baguette !' } }
      }
    }
  },

  10: {
    titre: 'Je ne trouve pas le lait',
    texte: 'Au magasin, je ne trouve pas le lait. Un vendeur range un rayon.',
    indice: 'Le vendeur ne sait pas ce que je cherche.',
    reponses: {
      A: { texte: 'Je demande où est le lait.',
           suite: 'Il me montre le rayon.',
           dit: { moi: 'Où est le lait, s’il vous plaît ?', vendeur: 'Par ici !' } },
      B: { texte: 'Je cherche encore.',
           suite: 'Je regarde les panneaux. Si je ne trouve pas, je peux demander.' },
      C: { texte: 'Je tire sur sa manche.',
           suite: 'Il sursaute. Il ne savait pas que j’étais là.' },
      D: { texte: 'J’attends sans rien dire.',
           suite: 'Il continue de ranger. Il ne peut pas deviner ce que je cherche.' }
    },
    si: {
      bouton: 'Et s’il parlait déjà avec une cliente ?',
      cette: 'Cette fois, le vendeur parle avec une cliente.',
      texte: 'Au magasin, je ne trouve pas le lait.',
      indice: 'La cliente est en train de parler.',
      convient: 'BD',
      suites: {
        A: { suite: 'La cliente n’avait pas fini de parler.',
             dit: { moi: 'Où est le lait ?' } },
        B: { suite: 'J’attends qu’il ait fini, puis je demande.' },
        D: { suite: 'J’attends qu’il ait fini, puis je demande.' }
      }
    }
  },

  11: {
    titre: '{Maman} est au téléphone',
    texte: '{Maman} parle au téléphone. J’ai envie de lui raconter ma journée.',
    indice: '{Maman} écoute déjà quelqu’un.',
    reponses: {
      A: { texte: 'J’attends la fin.',
           suite: '[Elle|Il] raccroche : « Alors, ta journée ? »',
           dit: { proche: 'Alors, ta journée ?' } },
      B: { texte: 'Je fais un petit signe.',
           suite: '[Elle|Il] me répond d’un signe : « Une minute. »' },
      C: { texte: 'Je prends son téléphone.',
           suite: '[Elle|Il] était en pleine conversation. [Elle est fâchée|Il est fâché].' },
      D: { texte: 'Je parle tout de suite.',
           suite: 'Deux personnes lui parlent en même temps. [Elle|Il] n’entend plus rien.',
           dit: { moi: 'Tu sais quoi ?' } }
    },
    si: {
      bouton: 'Et s’il y avait de la fumée dans la cuisine ?',
      cette: 'Cette fois, il y a de la fumée dans la cuisine.',
      texte: '{Maman} parle au téléphone et ne la voit pas.',
      indice: 'De la fumée, c’est urgent.',
      convient: 'D',
      suites: {
        A: { suite: 'C’est urgent. Il ne faut pas attendre.' },
        B: { suite: 'C’est urgent. Il ne faut pas attendre.' },
        C: { suite: 'Lui parler suffit, et c’est plus rapide.' },
        D: { suite: 'C’est urgent. Là, il faut lui parler tout de suite.',
             dit: { moi: 'Il y a de la fumée !' } }
      }
    }
  },

  12: {
    titre: 'Je n’ai pas compris',
    texte: 'Monsieur Martin m’explique quoi faire. Je n’ai pas compris.',
    pense: { moi: '?' },
    indice: 'Ça ne se voit pas, que je n’ai pas compris.',
    reponses: {
      A: { texte: 'Je demande de répéter.',
           suite: 'Il répète plus lentement.',
           dit: { moi: 'Vous pouvez répéter ?', martin: 'Bien sûr.' } },
      B: { texte: 'Je demande de me montrer.',
           suite: 'Il le fait devant moi. C’est plus clair.',
           dit: { martin: 'Comme ça.' } },
      C: { texte: 'Je m’en vais.',
           suite: 'Il ne sait pas pourquoi je pars.',
           pense: { martin: 'Que se passe-t-il ?' } },
      D: { texte: 'Je dis : « Oui, oui. »',
           suite: 'Il s’en va. Il croit que j’ai compris. Je ne sais pas quoi faire.',
           pense: { moi: '?' } }
    },
    si: {
      bouton: 'Et s’il avait déjà répété trois fois ?',
      cette: 'Cette fois, il a déjà répété trois fois.',
      texte: 'Je n’ai toujours pas compris.',
      pense: { moi: '?' },
      indice: 'Monsieur Martin est là pour m’aider.',
      convient: 'AB',
      suites: {
        A: { suite: 'La réponse ne change pas. On peut demander encore.',
             dit: { moi: 'Vous pouvez répéter ?', martin: 'Bien sûr.' } },
        B: { suite: 'La réponse ne change pas. Demander à voir, ça aide souvent.',
             dit: { martin: 'Comme ça.' } }
      }
    }
  }
});
