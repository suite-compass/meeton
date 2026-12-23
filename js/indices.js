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
      zones: ['Sa montre', 'Les peintures', 'Le carton']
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
    },
    bras: {
      titre: 'Croiser les bras',
      voit: 'Samir croise les bras.',
      qui: 'Samir',
      regarde: 'Regarde ses bras.',
      A: 'Il a froid.',
      B: 'Il est fâché.',
      C: 'Il a faim.',
      D: 'Il veut danser.',
      demande: 'Tu as froid ?',
      zones: ['Ses bras croisés', 'L’arbre', 'Le banc']
    },
    sourcils: {
      titre: 'Froncer les sourcils',
      voit: 'La cliente fronce les sourcils.',
      qui: 'la cliente',
      regarde: 'Regarde au-dessus de ses yeux.',
      A: 'Elle voit mal.',
      B: 'Elle est fâchée.',
      C: 'Elle est fatiguée.',
      D: 'Elle veut un câlin.',
      demande: 'Vous voulez de l’aide ?',
      zones: ['Ses sourcils', 'Le tableau', 'La plante']
    },
    larmes: {
      titre: 'Des larmes',
      voit: 'Léa a des larmes aux yeux.',
      qui: 'Léa',
      regarde: 'Regarde ses joues.',
      A: 'Elle est triste.',
      B: 'Elle est très contente.',
      C: 'Elle cherche son sac.',
      D: 'Elle a faim.',
      demande: 'Ça va, Léa ?',
      zones: ['Ses larmes', 'La lampe', 'La fenêtre']
    },
    rouge: {
      titre: 'Avoir les joues rouges',
      voit: 'Monsieur Martin a les joues rouges.',
      qui: 'Monsieur Martin',
      question: 'Qu’est-ce que ça peut vouloir dire ?',
      regarde: 'Regarde ses joues.',
      A: 'Il a chaud.',
      B: 'Il est gêné.',
      C: 'Il s’ennuie.',
      D: 'Il cherche son sac.',
      demande: 'Vous avez chaud ?',
      zones: ['Ses joues rouges', 'Les tasses', 'La fenêtre']
    },
    rire: {
      titre: 'Rire',
      voit: 'La coiffeuse rit.',
      qui: 'la coiffeuse',
      regarde: 'Regarde sa bouche.',
      A: 'Elle est contente.',
      B: 'Elle pense à une blague.',
      C: 'Elle a mal aux oreilles.',
      D: 'Elle a froid.',
      demande: 'Qu’est-ce qui est drôle ?',
      zones: ['Sa bouche', 'Le miroir', 'Les flacons']
    },
    ventre: {
      titre: 'Une main sur le ventre',
      voit: '{Maman} a une main sur le ventre.',
      qui: '{Maman}',
      regarde: 'Regarde sa main.',
      A: '[Elle|Il] a mal au ventre.',
      B: '[Elle|Il] a faim.',
      C: '[Elle|Il] m’appelle.',
      D: '[Elle|Il] veut danser.',
      demande: 'Tu as mal au ventre ?',
      zones: ['Sa main sur son ventre', 'Le tableau', 'La plante']
    },
    regard: {
      titre: 'Regarder la porte',
      voit: 'La dame regarde la porte.',
      qui: 'la dame',
      regarde: 'Regarde où vont ses yeux.',
      A: 'Elle veut partir.',
      B: 'Elle attend quelqu’un.',
      C: 'Elle a froid.',
      D: 'Elle veut plus de musique.',
      demande: 'Vous attendez quelqu’un ?',
      zones: ['Ses yeux', 'Le cadre', 'La plante']
    },
    souffle: {
      titre: 'Souffler fort',
      voit: 'Le vendeur souffle fort.',
      qui: 'le vendeur',
      regarde: 'Regarde sa bouche.',
      A: 'Il est fatigué.',
      B: 'Il a chaud.',
      C: 'Il veut un câlin.',
      D: 'Il me dit bonjour.',
      demande: 'Vous voulez de l’aide ?',
      zones: ['Sa bouche', 'Les étagères', 'Son tablier']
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

  /* À partir de quel niveau un signe est proposé : du plus concret au plus
     abstrait. 1 : le geste montre la chose (il se bouche les oreilles : le
     bruit). 2 : ce que le corps ressent, ou l'effet de ce que je fais.
     3 : une intention, ou un visage qui peut tromper. */
  const DEGRES = {
    1: ['baille', 'oreilles', 'main', 'doigt', 'tendue', 'larmes', 'rire', 'ventre'],
    2: ['recule', 'tete', 'rouge', 'souffle'],
    3: ['montre', 'regard', 'bras', 'sourcils']
  };
  const degre = id => Number(Object.keys(DEGRES).find(d => DEGRES[d].includes(id))) || 1;
  const LISTE = Object.keys(SIGNES);

  global.Indices = { SIGNES, MOTS, LISTE, signe, degre, duNiveau: n => LISTE.filter(id => degre(id) <= n) };
})(window);
