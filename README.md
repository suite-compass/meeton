# Meet'On

**Mieux se comprendre au quotidien.** Des scènes et des histoires de tous les
jours, en images, à son niveau et à son rythme. Gratuit, sans compte ni
installation, sur téléphone, tablette et ordinateur.

Meet'On fait partie de la suite [Com'Pass](https://suite-compass.github.io/).

## Les trois jeux

- **Scènes** : une situation, plusieurs réponses. On choisit quoi faire et on
  voit la suite. 63 scènes, rangées en douze thèmes.
- **Histoires** : remettre une histoire dans l'ordre, de trois à six cartes.
  28 histoires.
- **Indices** : regarder un signe, par exemple quelqu'un qui bâille, et chercher
  ce qu'il peut vouloir dire. Seize signes, et toujours plusieurs sens.

Meet'On s'ouvre sur un menu : une carte par jeu, avec une image et une phrase, qui
peut être lue à voix haute. Le logo Meet'On y ramène à tout moment, et le jeu en
cours attend là où on l'a laissé. Dans **Réglages**, **À l'ouverture** permet
d'arriver directement dans le dernier jeu.

Meet'On ne dit jamais « bien » ou « mal » : il montre ce que l'autre peut
ressentir, puis laisse choisir. Il y a souvent plusieurs réponses possibles, et
« non » est une bonne réponse.

Une série compte trois situations, une seule pour les histoires, puis elle
s'arrête. Rien n'avance tout seul : on touche **Suivant** quand on est prêt. Si une réponse gêne quelqu'un, on peut
essayer autre chose, et l'aide arrive au deuxième essai.

Dans **Histoires**, on touche les cartes ou on les fait glisser. Une main montre
le geste au début, puis s'efface. Deux notes douces disent que ça va ; rien ne
sonne sinon.

## Le son, le verrou

Le **haut-parleur**, en haut, coupe ou remet le son d'un geste. Tout se change dans
**Choisir** : le thème, les personnages et le niveau. **Réglages**, puis
**Verrouiller**, permet de laisser quelqu'un jouer seul : le bouton des réglages
devient un cadenas. Garder le doigt dessus déverrouille. C'est une protection
contre les gestes involontaires, pas un contrôle d'accès.

## Quatre niveaux, choisis librement

**Avec modèle**, **Avec aide**, **Sans aide** et **Difficile**. Chaque jeu garde
son propre niveau. L'application ne propose jamais d'en changer.

Dans **Scènes** et **Indices**, le niveau change l'aide, et aussi ce qu'on joue.
On va du plus concret au plus abstrait. Au niveau 1, tout se voit sur l'image :
s'approcher pour parler, attendre son tour, dire bonjour. Deviner ce que l'autre
ressent, ou comprendre un sous-entendu, arrive aux niveaux suivants.

## Personnaliser

Tout se trouve dans **Réglages**.

- **Mes personnes** : son apparence, la personne proche et les vrais prénoms.
- **Mes scènes** et **Mes histoires** : créer les siennes, avec les dessins de
  Meet'On, des pictogrammes ou des photos. On peut aussi copier une scène ou une
  histoire et la modifier.
- **Imprimer** : les cartes d'une histoire, à découper.

Dans **Thèmes**, on peut masquer un thème qui ne concerne pas la personne.

## Ce que Meet'On ne fait pas

Meet'On prépare une situation, il ne remplace pas la vraie. Il ne remplace pas
non plus un accompagnement. Les textes sont une proposition : mieux vaut les
relire, et créer des scènes proches de la vie de la personne.

## Vie privée

- Aucun compte, aucune publicité, aucune mesure d'audience.
- Les réglages, les prénoms, les scènes, les histoires et les photos restent dans
  le navigateur. Aucune réponse n'est enregistrée.
- Les scènes, les histoires et les signes sont dessinés par l'application. Les
  pictogrammes viennent d'ARASAAC, qui reçoit les mots cherchés et les demandes
  d'images : évite d'y chercher un nom.
- La lecture à voix haute utilise seulement les voix que le navigateur déclare
  présentes sur l'appareil. Sans voix, tout reste jouable.
- **Réglages**, puis **Effacer mes données**, retire tout ce que Meet'On a gardé,
  sans toucher aux autres applications de la suite.

## Essayer sur son ordinateur

Ouvrir `index.html` par double-clic. Certains navigateurs limitent alors ce qui
peut être conservé.

Trois liens ouvrent directement un jeu : `?jeu=scenes`, `?jeu=histoires` et
`?jeu=indices`.

## Organisation du code

Du HTML, du CSS et du JavaScript simples, sans construction ni bibliothèque.

| Fichier | Rôle |
|---|---|
| `index.html` | la page et ses panneaux |
| `suite.css` | repères communs de la suite, identiques partout |
| `reperes.css`, `js/reperes.js` | le haut-parleur, le cadenas et la main, identiques dans la suite |
| `js/glisser.js` | glisser une carte, dans Histoires ; le même que dans Read'On |
| `css/app.css` | l'apparence de Meet'On |
| `js/memoire.js` | ce qui est conservé |
| `js/voix.js` | la lecture à voix haute |
| `js/images.js` | les pictogrammes, la recherche et les photos |
| `js/scenes.js` à `js/scenes-8.js` | **les textes des scènes**, rangés par thème |
| `js/histoires.js`, `js/indices.js` | **les textes des histoires et des signes** |
| `js/theatre.js`, `js/decors.js`, `js/decors-2.js` | les personnages, les bulles, les lieux et les objets |
| `js/dessins.js`, `js/dessins-*.js` | la composition de chaque image |
| `js/serie.js` | le déroulement commun aux jeux |
| `js/jeu-scenes.js`, `js/jeu-histoires.js`, `js/jeu-indices.js` | les trois jeux |
| `js/menu.js` | le menu d'ouverture |
| `js/mes-personnes.js`, `js/mes-scenes.js`, `js/mes-histoires.js` | ce qu'on crée soi-même |
| `js/fenetre.js`, `js/choix-image.js` | la fenêtre et le choix d'image communs |
| `js/imprimer.js` | les cartes à imprimer |
| `js/reglages.js`, `js/app.js` | les réglages et l'assemblage |

## Pictogrammes

Pictogrammes : Sergio Palao pour [ARASAAC](https://arasaac.org/), propriété du
gouvernement d'Aragon, licence **CC BY-NC-SA**. Usage non commercial,
attribution obligatoire. L'application n'en contient aucun : elle les télécharge
au moment de les afficher.

## Crédits et licence

Conçu par Julien, éducateur spécialisé, avec l'assistance de Claude (Anthropic).

Le code est sous licence **MIT**, voir [LICENSE](LICENSE). Les pictogrammes ne
sont pas couverts par cette licence.
