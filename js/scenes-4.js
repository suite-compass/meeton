/* scenes-4.js — les textes du thème 4 : Parler ensemble.
   Le mode d'emploi est en haut de scenes.js. */
Scenes.ajouter({

  13: {
    titre: 'Je parle des trains',
    texte: 'Je parle des trains à Samir depuis longtemps. Il regarde sa montre et il bâille.',
    indice: 'Samir regarde sa montre et il bâille.',
    reponses: {
      A: { texte: 'Je demande : « Et toi ? »',
           suite: 'Samir raconte. On parle chacun son tour.',
           dit: { moi: 'Et toi, ta journée ?', samir: 'Eh bien…' } },
      B: { texte: 'Je demande : « J’arrête ? »',
           suite: '« On en reparle demain ? » Samir aime bien mes histoires. Là, il est fatigué.',
           dit: { moi: 'Tu veux que j’arrête ?', samir: 'On en reparle demain ?' } },
      C: { texte: 'Je parle plus fort.',
           suite: 'Samir recule. Il m’entendait déjà.',
           dit: { moi: 'Et ce train-là !' } },
      D: { texte: 'Je continue à parler.',
           suite: 'Samir n’écoute plus. Il n’ose pas me le dire.' }
    },
    si: {
      bouton: 'Et si Samir me posait plein de questions ?',
      cette: 'Cette fois, Samir me pose plein de questions.',
      texte: 'Je parle des trains à Samir. Il me regarde et il sourit.',
      dit: { samir: 'Et celui-là, il va vite ?' },
      indice: 'Samir veut en savoir plus.',
      convient: 'ABD',
      suites: {
        A: { suite: 'Il veut en savoir plus. Je peux continuer.',
             dit: { moi: 'Et toi, ta journée ?', samir: 'Encore un train !' } },
        B: { suite: 'Il veut en savoir plus. Je peux continuer.',
             dit: { moi: 'Tu veux que j’arrête ?', samir: 'Non, continue !' } },
        D: { suite: 'Il veut en savoir plus. Je peux continuer.' }
      }
    }
  },

  14: {
    titre: '« Il pleut des cordes »',
    texte: 'Samir regarde dehors et dit : « Il pleut des cordes ! »',
    dit: { samir: 'Il pleut des cordes !' },
    indice: 'Samir ne parle pas de vraies cordes.',
    reponses: {
      A: { texte: 'Je prends mon parapluie.',
           suite: 'Il pleut très fort. C’est ce qu’il voulait dire.' },
      B: { texte: 'Je demande ce que ça veut dire.',
           suite: '« Qu’il pleut très fort ! » C’est une expression.',
           dit: { moi: 'Ça veut dire quoi ?', samir: 'Qu’il pleut très fort !' } },
      C: { texte: 'Je dis : « Tu mens ! »',
           suite: 'Samir est surpris. Il parlait de la pluie, à sa façon.',
           dit: { moi: 'Tu mens !' } },
      D: { texte: 'Je cherche des cordes.',
           suite: 'Il n’y en a pas. Samir m’explique : c’est une expression.',
           dit: { samir: 'C’est une expression.' } }
    },
    si: {
      bouton: 'Et si Samir disait : « Apporte-moi la corde » ?',
      cette: 'Cette fois, il ne pleut pas.',
      texte: 'Samir me dit : « Apporte-moi la corde. »',
      dit: { samir: 'Apporte-moi la corde.' },
      indice: 'Il y a une corde sur la table.',
      convient: 'BD',
      suites: {
        A: { suite: 'Il a besoin de la corde, pas d’un parapluie.' },
        B: { suite: 'Cette fois, il parle d’une vraie corde.',
             dit: { moi: 'Ça veut dire quoi ?', samir: 'La corde, là.' } },
        C: { texte: 'Je dis : « Il ne pleut pas. »',
             suite: 'Samir ne comprend pas. Il voulait seulement la corde.',
             dit: { moi: 'Il ne pleut pas.' } },
        D: { texte: 'Je lui donne la corde.',
             suite: 'Cette fois, il parle d’une vraie corde.',
             dit: { samir: 'Merci !' } }
      }
    }
  },

  15: {
    titre: 'Un cadeau que je n’aime pas',
    texte: 'Madame Diallo m’offre un pull. Je ne le trouve pas beau.',
    indice: 'Elle veut me faire plaisir.',
    reponses: {
      A: { texte: 'Je dis merci.',
           suite: 'Elle est contente d’avoir pensé à moi.',
           dit: { moi: 'Merci, c’est gentil.' } },
      B: { texte: 'Je dis que j’aime le bleu.',
           suite: '« Je m’en souviendrai ! » On peut dire ce qu’on préfère, avec un merci.',
           dit: { moi: 'Merci. Ma couleur préférée, c’est le bleu.', diallo: 'Je m’en souviendrai !' } },
      C: { texte: 'Je dis : « Il est moche. »',
           suite: 'Son sourire s’en va. Elle l’avait choisi pour me faire plaisir.',
           dit: { moi: 'Il est moche.' } },
      D: { texte: 'Je pars sans le pull.',
           suite: 'Elle reste avec le pull dans les mains. Elle ne comprend pas.' }
    },
    si: {
      bouton: 'Et si elle demandait : « Dis-moi la vérité, il te plaît ? »',
      cette: 'Cette fois, elle veut savoir ce que je pense.',
      texte: 'Elle me demande : « Dis-moi la vérité, il te plaît ? »',
      dit: { diallo: 'Dis-moi la vérité, il te plaît ?' },
      indice: 'Elle me demande la vérité. Je peux la dire avec un merci.',
      convient: 'B',
      suites: {
        A: { suite: 'Elle croit qu’il me plaît. Elle risque de m’en offrir un autre.',
             pense: { diallo: 'Je vais en acheter un autre !' } }
      }
    }
  },

  16: {
    titre: 'Ils parlent déjà',
    texte: 'Léa et Samir discutent. J’ai envie de parler avec eux.',
    indice: 'Léa est en train de parler.',
    reponses: {
      A: { texte: 'J’attends, puis je parle.',
           suite: 'Ils se tournent vers moi et ils m’écoutent.',
           dit: { moi: 'Vous savez quoi ?' } },
      B: { texte: 'Je demande : « Je peux venir ? »',
           suite: '« Oui, viens ! »',
           dit: { moi: 'Je peux venir avec vous ?', samir: 'Oui, viens !' } },
      C: { texte: 'Je me mets entre eux.',
           suite: 'Ils s’arrêtent. Léa n’avait pas fini sa phrase.',
           dit: { moi: 'Vous savez quoi ?' }, pense: { lea: 'Je n’avais pas fini…' } },
      D: { texte: 'Je les regarde de loin.',
           suite: 'Ils se demandent ce que je veux.',
           pense: { samir: 'On nous regarde ?' } }
    },
    si: {
      bouton: 'Et s’ils parlaient tout bas ?',
      cette: 'Cette fois, ils parlent tout bas.',
      texte: 'Léa et Samir discutent. J’ai envie de parler avec eux.',
      indice: 'C’est peut-être un secret.',
      convient: 'AB',
      suites: {
        A: { suite: 'La réponse ne change pas. « Dans cinq minutes ? » C’est peut-être un secret. Ça ne veut pas dire qu’ils ne m’aiment pas.',
             dit: { lea: 'Dans cinq minutes ?' } },
        B: { suite: 'La réponse ne change pas. « Dans cinq minutes ? » C’est peut-être un secret. Ça ne veut pas dire qu’ils ne m’aiment pas.',
             dit: { moi: 'Je peux venir avec vous ?', lea: 'Dans cinq minutes ?' } }
      }
    }
  },

  /* Ajoutée à la demande de Julien, le 23 décembre 2026. */
  25: {
    titre: 'Parler avec une personne inconnue',
    texte: 'Je suis à l’hôpital. J’ai envie de parler avec une personne qui travaille ici. Je ne la connais pas.',
    indice: 'Je ne la connais pas. Je peux parler de son travail, de la journée ou du temps qu’il fait.',
    reponses: {
      A: { texte: 'Je demande depuis quand elle travaille ici.',
           suite: 'Elle me répond avec le sourire. Une question sur le travail, je peux la poser.',
           dit: { moi: 'Depuis combien de temps travaillez-vous ici ?', soignante: 'Depuis dix ans !' } },
      B: { texte: 'Je demande si elle aime son travail.',
           suite: 'Elle est contente d’en parler. Je peux aussi demander : « Qu’est-ce que vous préférez dans votre travail ? »',
           dit: { moi: 'Votre travail vous plaît ?', soignante: 'Oui, beaucoup !' } },
      C: { texte: 'Je demande son adresse précise.',
           suite: 'Elle est gênée. On ne se connaît pas. L’endroit où elle habite, c’est privé.',
           dit: { moi: 'Quelle est votre adresse ?' }, pense: { soignante: 'C’est privé.' } },
      D: { texte: 'Je demande son numéro de téléphone.',
           suite: 'Elle est gênée. On ne se connaît pas. Son numéro de téléphone, c’est privé.',
           dit: { moi: 'Quel est votre numéro ?' }, pense: { soignante: 'C’est privé.' } }
    },
    si: {
      bouton: 'Et si c’était Léa, mon amie ?',
      cette: 'Cette fois, c’est Léa. Elle travaille ici.',
      texte: 'Je suis à l’hôpital. J’ai envie de parler avec Léa.',
      indice: 'Léa est mon amie. On se connaît bien.',
      convient: 'ABCD',
      suites: {
        A: { suite: 'Léa me raconte. On peut parler de son travail.',
             dit: { moi: 'Depuis combien de temps travailles-tu ici ?', lea: 'Depuis un an !' } },
        B: { suite: 'Léa me raconte. On peut parler de son travail.',
             dit: { moi: 'Ton travail te plaît ?', lea: 'Oui, beaucoup !' } },
        C: { suite: 'Entre amis, je peux demander. Léa choisit si elle veut me le dire.',
             dit: { moi: 'C’est quoi, ton adresse ?', lea: 'Je te l’écris.' } },
        D: { suite: 'Entre amis, je peux demander. Léa choisit si elle veut me le donner.',
             dit: { moi: 'C’est quoi, ton numéro ?', lea: 'Je te l’écris.' } }
      }
    }
  }
});
