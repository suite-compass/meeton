/* scenes.js — LES TEXTES DU JEU SCÈNES, thème 1. C'est ici qu'on corrige une
   phrase. Les autres thèmes s'écrivent de la même façon, dans scenes-2.js,
   scenes-3.js… jusqu'à scenes-6.js ; puis scenes-7.js (thèmes 7, 8 et 9) et
   scenes-8.js (thèmes 10, 11 et 12). Les scènes de base sont dans scenes-9.js.

   Julien : change seulement ce qui se trouve entre les apostrophes simples
   '…', enregistre, puis recharge la page. Dans une phrase, l'apostrophe est
   toujours la courbe : ’

   A et B conviennent. C et D posent problème, C étant le plus facile à
   repérer.
     texte    la réponse à toucher
     suite    la phrase affichée sous l'image, une fois la réponse choisie
     dit      les bulles de parole :  dit:   { samir: '…', moi: '…' }
     pense    les bulles de pensée :  pense: { samir: '…' }

   La personne proche se choisit dans les réglages. On écrit donc :
     {Maman}      remplacé par Maman, Papa, Mamie, Papi, ma sœur ou mon frère
     {ta Maman}   quand quelqu'un d'autre me parle : Maman, ou ta sœur, ton frère
     {, Maman}    quand je lui parle : « Allô, Maman ? », ou juste « Allô ? »
     [Elle|Il]    le premier mot pour une femme, le second pour un homme

   « Et si… ? » : « convient » donne les réponses qui conviennent cette fois.
   Une réponse sans nouvelle suite garde celle de la scène de départ.
   « dit » peut aussi s'écrire à côté du texte de départ : quelqu'un parle déjà
   quand la scène commence. */
(function (global) {
  'use strict';

  const THEMES = [
    { id: 1, nom: 'Dire bonjour, dire au revoir', scenes: [1, 2, 3, 4] },
    { id: 2, nom: 'Mon corps, ma bulle', scenes: [54, 5, 6, 7, 8] },
    { id: 3, nom: 'Demander, attendre', scenes: [56, 9, 10, 11, 12] },
    { id: 4, nom: 'Parler ensemble', scenes: [51, 52, 53, 55, 13, 14, 15, 16, 25] },
    { id: 5, nom: 'Quand ça se passe mal', scenes: [57, 58, 17, 18, 19, 20] },
    { id: 6, nom: 'Messages et téléphone', scenes: [59, 60, 21, 22, 23, 24] },
    { id: 7, nom: 'Au magasin, au café', scenes: [61, 26, 27, 28, 29] },
    { id: 8, nom: 'Coiffeur, dentiste, docteur', scenes: [30, 31, 32, 33] },
    { id: 9, nom: 'Des amis à la maison', scenes: [62, 34, 35, 36, 37] },
    { id: 10, nom: 'À la maison', scenes: [63, 38, 39, 40, 41] },
    { id: 11, nom: 'Dans la rue, dans le bus', scenes: [42, 43, 44, 45] },
    { id: 12, nom: 'À l’atelier, au jeu', scenes: [46, 47, 48, 49, 50] }
  ];

  /* À partir de quel niveau une scène est proposée : du plus concret au plus
     abstrait, et pas seulement l'aide donnée. Pour changer une scène de
     niveau, déplacer son numéro.
       1  tout se voit sur l'image
       2  il faut penser à ce que l'autre ne sait pas, ou attendre
       3  il faut deviner : ce que l'autre ressent, ce qui est privé, la suite
       4  les mots ne disent pas tout : une expression, un cadeau, un accord
     Exceptions : 8 et 22 (sécurité) arrivent plus tôt ; 42 complète son thème.
     Les scènes de base s'arrêtent au niveau 2 : ensuite, elles sont trop simples. */
  const DEGRES = {
    1: [1, 2, 3, 5, 8, 9, 11, 17, 24, 28, 29, 30, 31, 32, 34, 35, 38, 39, 42, 44, 45, 47, 48, 50],
    2: [4, 6, 10, 12, 16, 22, 26, 27, 33, 37, 43, 46, 49],
    3: [7, 13, 18, 19, 21, 25, 36, 40, 41],
    4: [14, 15, 20, 23]
  };
  const BASES = [51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63];
  const degre = id => Number(Object.keys(DEGRES).find(d => DEGRES[d].includes(id))) || 1;
  const auNiveau = (id, n) => persos.has(id) || (degre(id) <= n && !(n > 2 && BASES.includes(id)));

  const SCENES = {

    1: {
      titre: 'À l’arrêt de bus',
      texte: 'J’attends le bus. Une dame arrive. Je ne la connais pas.',
      indice: 'C’est une dame que je ne connais pas.',
      reponses: {
        A: { texte: 'Je dis bonjour.',
             suite: 'Elle sourit. Elle me répond.',
             dit: { moi: 'Bonjour !', dame: 'Bonjour.' } },
        B: { texte: 'Je ne dis rien.',
             suite: 'Ça va aussi. À l’arrêt de bus, beaucoup de gens ne se parlent pas.' },
        C: { texte: 'Je lui fais un câlin.',
             suite: 'Elle recule. Elle ne me connaît pas. Ça la met mal à l’aise.',
             pense: { dame: 'On ne se connaît pas !' } },
        D: { texte: 'Je l’embrasse.',
             suite: 'Elle se recule. Un bisou, c’est pour les gens proches, et s’ils sont d’accord.',
             pense: { dame: 'Pourquoi ce bisou ?' } }
      },
      si: {
        bouton: 'Et si c’était {Maman} ?',
        cette: 'Cette fois, c’est {Maman}.',
        texte: 'J’attends le bus. {Maman} arrive.',
        indice: '{Maman}, c’est une personne proche.',
        convient: 'ACD',
        suites: {
          A: { suite: '[Elle|Il] me répond avec un grand sourire.',
               dit: { moi: 'Bonjour !', proche: 'Coucou !' } },
          B: { suite: '[Elle|Il] se demande si je l’ai [vue|vu]. Un signe suffit.',
               pense: { proche: 'On ne m’a pas [vue|vu] ?' } },
          C: { suite: '[Elle|Il] me serre dans ses bras. On est proches, et ça nous fait du bien.' },
          D: { suite: 'Ça lui fait plaisir. Avec [elle|lui], un bisou convient.' }
        }
      }
    },

    2: {
      titre: 'Samir me fait signe',
      texte: 'Samir est de l’autre côté de la rue. Il lève la main.',
      indice: 'Samir est mon ami. Il me dit bonjour de loin.',
      reponses: {
        A: { texte: 'Je lève la main.',
             suite: 'Samir sourit. Il sait que je l’ai vu.' },
        B: { texte: 'Je dis : « Salut ! »',
             suite: '« Salut ! » On marche ensemble.',
             dit: { moi: 'Salut !', samir: 'Salut !' } },
        C: { texte: 'Je ne réponds pas.',
             suite: 'Samir baisse la main. Il se demande si je suis en colère.',
             pense: { samir: 'Tu es en colère ?' } },
        D: { texte: 'Je crie son nom.',
             suite: 'Des gens se retournent. Samir ne sait plus où se mettre.',
             dit: { moi: 'SAMIR !' } }
      },
      si: {
        bouton: 'Et si c’était un monsieur que je ne connais pas ?',
        cette: 'Cette fois, c’est un monsieur que je ne connais pas.',
        texte: 'Il est de l’autre côté de la rue. Il lève la main.',
        indice: 'Je ne sais pas qui il salue.',
        convient: 'AC',
        suites: {
          A: { suite: 'Il salue peut-être quelqu’un derrière moi. Je peux répondre, ou non.',
               pense: { moi: 'C’est pour moi ?' } },
          B: { suite: 'Il est surpris. On ne se connaît pas.',
               dit: { moi: 'Salut !' }, pense: { monsieur: 'On se connaît ?' } },
          C: { suite: 'Il salue peut-être quelqu’un derrière moi. Je peux répondre, ou non.',
               pense: { moi: 'C’est pour moi ?' } },
          /* Pas dans le cahier des charges : la suite de départ parle de Samir. */
          D: { texte: 'Je crie : « Hé ! »',
               suite: 'Des gens se retournent. On ne se connaît pas.',
               dit: { moi: 'HÉ !' } }
        }
      }
    },

    3: {
      titre: 'Chez le docteur',
      texte: 'J’entre chez le docteur. Il me tend la main.',
      indice: 'Il me tend la main pour dire bonjour.',
      reponses: {
        A: { texte: 'Je lui serre la main.',
             suite: '« Bonjour. Asseyez-vous. »',
             dit: { docteur: 'Bonjour. Asseyez-vous.' } },
        B: { texte: 'Je dis « Bonjour ».',
             suite: 'Il me répond « Bonjour ». Serrer la main, ce n’est pas obligé.',
             dit: { moi: 'Bonjour.', docteur: 'Bonjour.' } },
        C: { texte: 'Je lui fais un câlin.',
             suite: 'Il se raidit. C’est mon docteur, pas une personne proche.',
             pense: { docteur: 'C’est trop près.' } },
        D: { texte: 'Je regarde mon téléphone.',
             suite: 'Il attend, la main tendue. Il croit que je ne l’ai pas vu.',
             pense: { docteur: 'On ne m’a pas vu ?' } }
      },
      si: {
        bouton: 'Et si j’avais mal à la main ?',
        cette: 'Cette fois, j’ai mal à la main.',
        texte: 'J’entre chez le docteur. Il me tend la main.',
        indice: 'Le docteur ne sait pas que ma main me fait mal.',
        convient: 'B',
        suites: {
          A: { suite: 'Aïe. Je peux dire : « J’ai mal à la main. »',
               dit: { moi: 'Aïe !' } }
        }
      }
    },

    4: {
      titre: 'J’ai envie de rentrer',
      texte: 'Je suis à la fête de Léa. Il y a beaucoup de bruit. J’ai envie de rentrer.',
      indice: 'Léa ne sait pas que le bruit me gêne.',
      reponses: {
        A: { texte: 'Je préviens Léa.',
             suite: 'Léa me dit au revoir. Elle sait où je vais.',
             dit: { moi: 'Je rentre. Merci pour la fête.', lea: 'Au revoir !' } },
        B: { texte: 'Je vais au calme.',
             suite: 'Ça va mieux. Faire une pause, c’est permis.' },
        C: { texte: 'Je pars sans rien dire.',
             suite: 'Léa me cherche partout. Elle s’inquiète.',
             pense: { lea: 'Où es-tu ?' } },
        D: { texte: 'Je crie très fort.',
             suite: 'Tout le monde se tait. Personne ne savait que le bruit me faisait mal.',
             dit: { moi: 'Taisez-vous !' } }
      },
      si: {
        bouton: 'Et si le bruit me faisait vraiment trop mal ?',
        cette: 'Cette fois, le bruit me fait vraiment trop mal.',
        texte: 'Je suis à la fête de Léa.',
        indice: 'J’ai besoin de calme tout de suite.',
        convient: 'BC',
        suites: {
          A: { suite: 'Léa est loin. Le temps de la trouver, j’ai encore plus mal.' },
          B: { suite: 'Quand c’est trop, je sors tout de suite. Je préviens après, avec un message.' },
          C: { suite: 'Quand c’est trop, je sors tout de suite. Je préviens après, avec un message.' }
        }
      }
    }
  };

  /* Qui parle, quand « Écouter » lit une bulle. */
  const NOMS = {
    moi: 'Je', proche: '{Maman}', samir: 'Samir', lea: 'Léa', diallo: 'Madame Diallo', martin: 'Monsieur Martin',
    docteur: 'Le docteur', dame: 'La dame', monsieur: 'Le monsieur', vendeuse: 'La vendeuse', vendeur: 'Le vendeur',
    inconnue: 'La personne', telephone: 'Le message', quelquun: 'Quelqu’un', soignante: 'La personne qui travaille ici', cliente: 'La cliente', client: 'Le voisin',
    coiffeuse: 'La coiffeuse', dentiste: 'La dentiste', serveur: 'Le serveur'
  };

  /* La page « Les personnages ». */
  const TROUPE = [
    { qui: 'moi', nom: 'Moi', lien: 'Tu peux changer mon apparence dans « Mes personnes ».' },
    { qui: 'proche', nom: '{Maman}', lien: 'Une personne proche.', distance: 'Un câlin, si on en a envie l’un et l’autre.' },
    { qui: 'samir', nom: 'Samir', lien: 'Un ami.', distance: 'On demande avant un câlin.' },
    { qui: 'lea', nom: 'Léa', lien: 'Une amie.', distance: 'On demande avant un câlin.' },
    { qui: 'diallo', nom: 'Madame Diallo', lien: 'Ma voisine. Je la connais.', distance: 'On se salue.' },
    { qui: 'martin', nom: 'Monsieur Martin', lien: 'Il m’aide à l’atelier. Je le connais.', distance: 'On se salue.' },
    { qui: 'docteur', nom: 'Le docteur', lien: 'Il me soigne. C’est son métier.', distance: 'On se salue, on demande.' },
    { qui: 'soignante', nom: 'Une personne à l’hôpital', lien: 'Je ne la connais pas. C’est son métier.', distance: 'On se salue, on demande.' },
    { qui: 'vendeuse', nom: 'La vendeuse', lien: 'C’est son métier.', distance: 'On se salue, on demande.' },
    { qui: 'vendeur', nom: 'Le vendeur', lien: 'C’est son métier.', distance: 'On se salue, on demande.' },
    { qui: 'coiffeuse', nom: 'La coiffeuse', lien: 'C’est son métier.', distance: 'On se salue, on demande.' },
    { qui: 'dentiste', nom: 'La dentiste', lien: 'Elle soigne mes dents. C’est son métier.', distance: 'On se salue, on demande.' },
    { qui: 'serveur', nom: 'Le serveur', lien: 'C’est son métier.', distance: 'On se salue, on demande.' },
    { qui: 'dame', nom: 'Une dame', lien: 'Je ne la connais pas.', distance: 'On peut saluer, ou non.' },
    { qui: 'monsieur', nom: 'Un monsieur', lien: 'Je ne le connais pas.', distance: 'On peut saluer, ou non.' }
  ];

  /* Remplace {Maman} et choisit entre les deux mots de [Elle|Il]. */
  function dire(texte) {
    const p = Theatre.PROCHES[Theatre.etat.proche];
    const lien = /^(ma|mon) /.test(p.nom);   /* « ma sœur », mais « Maman » */
    return nommer(texte.replace(/\[([^|\]]*)\|([^\]]*)\]/g, (t, elle, il) => p.elle ? elle : il)
      .replace(/\{ta Maman\}/g, lien ? p.nom.replace(/^m/, 't') : p.nom)
      .replace(/\{, Maman\}/g, lien ? '' : ', ' + p.nom)
      /* Une majuscule en début de phrase : « Ma sœur arrive. » */
      .replace(/\{Maman\}/g, (t, ou, tout) => /(^|[.!?»] )$/.test(tout.slice(0, ou)) ? p.nom[0].toUpperCase() + p.nom.slice(1) : p.nom)
      /* Un guillemet ou un « ! » ne passe jamais seul à la ligne. */
      .replace(/« /g, '«\u00a0').replace(/ ([»!?:;])/g, '\u00a0$1'));
  }

  /* Les vrais prénoms, choisis dans « Mes personnes ». Tous sont remplacés en
     une seule fois, à la toute fin : un prénom n'est jamais relu comme du code. */
  const PERSONNES = { samir: 'Samir', lea: 'Léa', diallo: 'Madame Diallo', martin: 'Monsieur Martin' };
  const cherchees = new RegExp('(^|[^\\p{L}])(de |que )?(' + Object.values(PERSONNES).join('|') + ')(?!\\p{L})', 'giu');
  const elision = nom => /^([aeiouàâäéèêëîïôöùûühœ]|y[^aeiouéèêy])/i.test(nom);
  function nommer(texte) {
    const p = Theatre.etat.prenoms;
    return texte.replace(cherchees, (t, avant, lien, nom) => {
      const qui = Object.keys(PERSONNES).find(q => PERSONNES[q].toLowerCase() === nom.toLowerCase());
      let neuf = p[qui];
      if (!neuf) return t;
      if (nom === nom.toUpperCase()) neuf = neuf.toUpperCase();
      return avant + (lien && elision(neuf) ? lien.slice(0, -2) + '’' : lien || '') + neuf;
    });
  }
  /* Pour une phrase écrite par quelqu'un : seulement les espaces insécables. */
  const espaces = t => t.replace(/« /g, '«\u00a0').replace(/ ([»!?:;])/g, '\u00a0$1');
  function direTout(o) {
    if (!o) return undefined;
    const s = {};
    for (const c in o) s[c] = dire(o[c]);
    return s;
  }

  /* « Mes scènes » : données par mes-scenes.js, jouées comme les autres. Leurs
     phrases sont affichées telles qu'elles ont été écrites. */
  let persos = new Map();
  function personnelle(s) {
    const bulles = image => s.bulles ? Images.paroles(image) : { dit: {}, pense: {} }, reponses = {};
    s.reponses.forEach((r, i) => {
      const cle = 'ABCD'[i];
      reponses[cle] = { cle, texte: espaces(r.t), suite: espaces(r.s), ...bulles(r.j), convient: r.ok, image: r.i, imageSuite: r.j };
    });
    return {
      id: s.id, si: false, perso: true, titre: espaces(s.nom), cette: '', texte: espaces(s.t), ...bulles(s.i),
      indice: espaces(s.indice), reponses, bouton: '', image: s.i, bulles: s.bulles
    };
  }

  /* La situation à jouer, prête à afficher. « si » : la même scène, une chose
     a changé. Les réponses restent les mêmes, sauf si l'une devient impossible (frapper à
     une porte ouverte) : sa suite porte alors un autre « texte ». */
  function situation(id, si) {
    if (persos.has(id)) return personnelle(persos.get(id));
    /* Une scène de base n'a pas de « Et si… ? », ni de réponse B. */
    si = !!si && !!SCENES[id].si;
    const s = SCENES[id], v = si ? s.si : s, convient = si ? s.si.convient : 'AB';
    const reponses = {};
    for (const c in s.reponses) {
      const base = s.reponses[c], suite = (si && s.si.suites[c]) || base;
      reponses[c] = { cle: c, texte: dire(suite.texte || base.texte), suite: dire(suite.suite), dit: direTout(suite.dit), pense: direTout(suite.pense), convient: convient.includes(c) };
    }
    return {
      id, si: !!si, titre: dire(si ? s.si.bouton : s.titre), cette: si ? dire(s.si.cette) : '',
      texte: dire(v.texte), dit: direTout(v.dit), pense: direTout(v.pense), indice: dire(v.indice), reponses, bouton: s.si ? dire(s.si.bouton) : ''
    };
  }

  global.Scenes = {
    ajouter: o => Object.assign(SCENES, o),
    /* Un thème dont le fichier manque ne s'affiche pas, au lieu de tout bloquer. */
    get THEMES() {
      return THEMES.filter(t => t.scenes.every(id => SCENES[id]))
        .concat(persos.size ? { id: 'mes', nom: 'Mes scènes', scenes: [...persos.keys()] } : []);
    },
    definirPersos: l => { persos = new Map(l.map(s => [s.id, s])); }, persos: () => [...persos.keys()],
    /* Les scènes d'un thème à un niveau. Celles que chacun a écrites y sont
       toujours toutes. */
    duNiveau: (theme, n) => theme.scenes.filter(id => auNiveau(id, n)), degre,
    existe: id => persos.has(id) || !!SCENES[id],
    SCENES, TROUPE, PERSONNES, situation, dire, nommer, espaces, nom: qui => dire(NOMS[qui])
  };
})(window);
