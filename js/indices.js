/* indices.js — LES TEXTES DU JEU INDICES. C'est ici qu'on corrige une phrase.

   Julien : change seulement ce qui se trouve entre les apostrophes simples
   '…', enregistre, puis recharge la page. Dans une phrase, l'apostrophe est
   toujours la courbe : ’

   Un signe n'a jamais un seul sens. A et B peuvent être vrais tous les deux ;
   C et D n'ont rien à voir avec ce qu'on voit.
     titre      le nom du signe, dans la liste
     voit       ce qu'on voit, sans dire ce que ça veut dire
     qui        la personne, dans « Qu'est-ce que … montre ? »
     question   seulement si cette question ne va pas
     regarde    l'aide : l'endroit à regarder
     demande    ma question, pour savoir
     zones      « Touche ce qui te le dit. » : la première est la bonne

   {Maman} et [Elle|Il] s'écrivent comme dans scenes.js. */
(function (global) {
  'use strict';

  const SIGNES = {
    montre: {
      titre: 'La montre',
      voit: 'Monsieur Martin regarde sa montre.',
      qui: 'Monsieur Martin',
      /* « montre » aurait deux sens dans la même image. */
      question: 'Qu’est-ce que ça peut vouloir dire ?',
      regarde: 'Regarde son bras et ses yeux.',
      A: 'Il doit partir.',
      B: 'Il s’ennuie.',
      C: 'Il veut danser.',
      D: 'Il a froid.',
      demande: 'Vous devez partir ?',
      zones: ['Sa montre', 'Le panneau d’outils', 'Le carton']
    },
    baille: {
      titre: 'Bâiller',
      voit: '{Maman} bâille.',
      qui: '{Maman}',
      regarde: 'Regarde sa bouche.',
      A: '[Elle est fatiguée|Il est fatigué].',
      B: '[Elle|Il] s’ennuie.',
      C: '[Elle|Il] veut danser.',
      D: '[Elle|Il] cherche son sac.',
      demande: 'Tu veux te reposer ?',
      zones: ['Sa bouche', 'La fenêtre', 'Le frigo']
    },
    recule: {
      titre: 'Reculer d’un pas',
      voit: 'La dame recule d’un pas.',
      qui: 'la dame',
      regarde: 'Regarde ses pieds.',
      A: 'Je suis trop près.',
      B: 'Elle laisse passer quelqu’un.',
      C: 'Elle a faim.',
      D: 'Elle veut un câlin.',
      demande: 'Je suis trop près ?',
      zones: ['Son pas en arrière', 'Le panneau du bus', 'L’arbre']
    },
    oreilles: {
      titre: 'Se boucher les oreilles',
      voit: 'Léa se bouche les oreilles.',
      qui: 'Léa',
      regarde: 'Regarde ses mains.',
      A: 'Il y a trop de bruit.',
      B: 'Elle a mal aux oreilles.',
      C: 'Elle a faim.',
      D: 'Elle veut plus de musique.',
      demande: 'C’est le bruit ?',
      zones: ['Ses mains sur ses oreilles', 'Le tableau', 'La plante']
    },
    main: {
      titre: 'Lever la main de loin',
      voit: 'Le monsieur lève la main, de loin.',
      qui: 'le monsieur',
      regarde: 'Regarde sa main.',
      A: 'Il me dit bonjour.',
      B: 'Il appelle quelqu’un d’autre.',
      C: 'Il a froid.',
      D: 'Il est triste.',
      demande: 'C’est à moi que vous faites signe ?',
      zones: ['Sa main levée', 'Le passage piéton', 'La vitrine']
    },
    doigt: {
      titre: 'Un doigt sur la bouche',
      voit: 'Madame Diallo met un doigt sur sa bouche.',
      qui: 'Madame Diallo',
      regarde: 'Regarde son doigt.',
      A: 'Il faut parler moins fort.',
      B: 'C’est un secret.',
      C: 'Elle a froid.',
      D: 'Elle veut que je crie.',
      demande: 'Je parle moins fort ?',
      zones: ['Son doigt sur sa bouche', 'Le tableau', 'La porte']
    },
    tete: {
      titre: 'Baisser la tête',
      voit: 'Samir baisse la tête.',
      qui: 'Samir',
      regarde: 'Regarde sa tête et ses yeux.',
      A: 'Il est triste.',
      B: 'Il est fatigué, ou il réfléchit.',
      C: 'Il veut danser.',
      D: 'Il m’appelle.',
      demande: 'Ça va, Samir ?',
      zones: ['Sa tête baissée', 'Le soleil', 'Son sac']
    },
    tendue: {
      titre: 'Tendre la main',
      voit: 'La vendeuse me tend la main.',
      qui: 'la vendeuse',
      regarde: 'Regarde sa main.',
      A: 'Elle veut dire bonjour.',
      B: 'Elle veut que je lui donne quelque chose.',
      C: 'Elle est fatiguée.',
      D: 'Elle s’en va.',
      demande: 'Vous voulez quelque chose ?',
      zones: ['Sa main tendue', 'Les étagères', 'Son tablier']
    }
  };

  /* Les phrases communes à tous les signes. */
  const MOTS = {
    peut: 'Ça peut vouloir dire : ',
    aussi: 'Mais aussi : ',
    savoir: 'Pour savoir, je peux demander.',
    rien: 'Je ne vois rien qui montre ça. Je regarde encore.',
    ailleurs: 'Ce n’est pas ici. Je regarde encore.',
    touche: 'Touche ce qui te le dit.'
  };

  /* Un signe prêt à afficher. */
  function signe(id) {
    const s = SIGNES[id], d = Scenes.dire;
    return {
      id, titre: d(s.titre), voit: d(s.voit), regarde: d(s.regarde), demande: d(s.demande),
      question: d(s.question || 'Qu’est-ce que ' + s.qui + ' montre ?'),
      sens: { A: d(s.A), B: d(s.B), C: d(s.C), D: d(s.D) },
      zones: s.zones.map(d)
    };
  }

  global.Indices = { SIGNES, MOTS, LISTE: Object.keys(SIGNES), signe };
})(window);
