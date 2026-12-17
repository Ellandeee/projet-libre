# Musée virtuel Bruno Mars

Un site qui raconte la carrière de Bruno Mars un peu comme une visite de musée. On descend la page d'accueil pour suivre son histoire en trois chapitres, puis on tombe sur ses albums, son dernier clip et le pied de page. Chaque album a sa propre fiche, avec la liste des titres et un lecteur pour écouter des extraits de 30 secondes.

Site en ligne : https://ellandeee.github.io/projet-libre/

C'est notre projet libre pour le cours 8WEB101 (UQAC, automne 2026). Il fallait faire un site complet en utilisant une technologie qu'on n'avait pas vue en cours. On a choisi GSAP, et surtout son plugin ScrollTrigger, parce que presque tout le site s'anime au défilement.

## Équipe

| Qui | GitHub | Ce qu'il ou elle a fait |
|---|---|---|
| Eliot Chataigner | eliotc44 | Le squelette du site, le hero, la tombée de la nuit, les trois chapitres, l'ouverture de la carte albums, le curseur, la couleur du logo selon le fond |
| Ludovik Chicoine | Ludo | La grille des albums et les identifiants Deezer |
| Lou-Ann Pasquier | Lou-Ann006 | La fiche album et son lecteur d'extraits |
| Ellande Cros | Ellandeee | La section du dernier clip et le pied de page |

## Le parcours du site

### La page d'accueil

Le hero, la nuit et les chapitres sont dans une même scène qui reste épinglée en haut de l'écran pendant qu'on défile. C'est la position du défilement qui fait avancer l'histoire.

1. Le hero. À l'arrivée, le soleil se lève derrière Bruno, le titre BRUNO MARS descend à sa place et le mot « experience » s'écrit à la main. Le défilement est bloqué pendant cette courte intro. Quand on commence à descendre, le titre part vers le haut, Bruno descend et le soleil grossit jusqu'à remplir tout l'écran. Les lettres du titre sont attirées par la souris.
2. La nuit. Un panneau noir monte d'un coup depuis le bas et recouvre le soleil.
3. Les chapitres. Trois chapitres se suivent : « The artist », « First Step » (ses débuts à Honolulu) et « Golden Era » (24K Magic, Silk Sonic, The Romantic). Ils changent à un tiers et aux deux tiers du défilement. À chaque changement, le fond passe du noir au rouge puis au bleu, la photo se dévoile de bas en haut, le titre arrive lettre par lettre et le texte monte ligne par ligne. Une barre montre où on en est, et deux bandeaux de texte défilent en sens opposés au rythme de la molette.
4. Les albums. Une carte blanche grandit par-dessus le dernier chapitre jusqu'à prendre tout l'écran. La grille des albums apparaît ensuite, chaque pochette se dévoilant quand elle arrive à l'écran. Au survol, la pochette zoome un peu. Un clic ouvre la fiche de l'album.
5. Le dernier clip. La section est entièrement rouge avec « LAST CLIP » au milieu. Le clip « Dance With Me » tourne en boucle juste derrière, et la souris efface le rouge là où elle passe, comme une gomme. La vidéo ne joue que quand la section est à l'écran. Un clic ouvre le clip complet sur YouTube.
6. Le pied de page. Les crédits apparaissent un par un et le grand logo BRUNO MARS monte à sa place pendant qu'on arrive en bas de la page. Ses lettres se déforment sous la souris, comme celles du hero. On y trouve aussi le lien vers le code sur GitHub.

### La fiche album

La page album.html affiche l'album dont l'identifiant Deezer est dans l'adresse, par exemple album.html?id=14581500 pour 24K Magic. Le titre, la pochette, la date de sortie, le label, le nombre de titres et la durée viennent de l'API Deezer. Chaque album a aussi un court texte de présentation écrit par l'équipe.

Le lecteur joue l'extrait de 30 secondes du titre choisi, avec lecture et pause, titre précédent et suivant, coupure du son et une barre de progression. La pochette est posée sur un vinyle qui tourne pendant la lecture, et l'extrait suivant se lance tout seul à la fin d'un titre.

### Sur toutes les pages

Sur ordinateur, un rond remplace le curseur et suit la souris avec un léger retard. Sur un lien ou un bouton, il se remplit et une flèche apparaît. Le logo du haut de page et le curseur passent en noir ou en blanc selon que le fond derrière eux est clair ou foncé. Un léger grain vidéo est posé sur tout le site pour donner un aspect de pellicule.

## Technologies

Le site est fait en HTML, CSS et JavaScript, sans framework.

- GSAP 3.13, chargé depuis un CDN. C'est lui qui fait toutes les animations, avec des timelines pour enchaîner les étapes.
- ScrollTrigger, le plugin de GSAP pour le défilement. On s'en sert pour épingler la scène d'accueil, pour les animations qui suivent la molette (le hero, la carte albums, le pied de page) et pour celles qui se déclenchent à un endroit précis (les chapitres, les pochettes).
- SplitText, un autre plugin de GSAP, qui découpe les titres des chapitres en lettres et leurs textes en lignes.
- L'API Deezer, pour les infos des albums, la liste des titres et les extraits. On l'appelle en JSONP, avec une balise script, parce que l'API refuse les requêtes fetch venant d'un autre site (il manque l'en-tête CORS Access-Control-Allow-Origin dans ses réponses). Les pochettes sont chargées directement depuis les serveurs de Deezer.
- Un canvas pour le dernier clip. La couche rouge est dessinée dedans, et chaque mouvement de la souris trace un trait qui efface au lieu de colorier (globalCompositeOperation = "destination-out").
- Des SVG pour les logos et les titres. Pour l'effet du logo, le JS lit les points de chaque lettre et les rapproche de la souris.

On aurait pu faire une partie des animations en CSS. La propriété animation-timeline: scroll() suit le défilement et position: sticky garde un élément fixe à l'écran. Mais la première ne marche dans tous les grands navigateurs que depuis Firefox 159, en octobre 2026, donc pas chez ceux qui ont une version plus ancienne. Et le CSS seul ne permet pas d'enchaîner facilement une longue séquence, ni de lancer la sortie d'un chapitre puis l'entrée du suivant à un endroit précis de la page. Les petites bibliothèques comme AOS font seulement apparaître des éléments quand ils arrivent à l'écran, ce qui ne suffisait pas pour la scène du hero et des chapitres. GSAP gère tout ça, et son outil matchMedia permet d'avoir des animations différentes sur téléphone et de les couper pour ceux qui ont demandé moins d'animations.

## Arborescence

```text
projet-libre/
├── index.html                 page d'accueil (hero, nuit, chapitres, albums, dernier clip, pied de page)
├── album.html                 fiche d'un album, lue depuis l'adresse (album.html?id=...)
├── README.md
├── css/
│   └── style.css              une seule feuille, découpée en sections dans l'ordre du HTML
├── js/
│   ├── main.js                regarde sur quelle page on est et lance les bonnes fonctions
│   ├── gsapSetup.js           plugins GSAP, conditions téléphone et animations réduites, durées de la scène
│   ├── hero.js                intro et ouverture du hero
│   ├── nuit.js                le panneau noir qui monte et redescend
│   ├── chapitres.js           les trois chapitres, la barre de progression et les bandeaux
│   ├── albumsGrille.js        ouverture de la carte albums, grille et survol des pochettes
│   ├── dernierClip.js         la gomme et la lecture de la vidéo
│   ├── piedDePage.js          apparition des crédits et du logo
│   ├── logoGravite.js         lettres du logo attirées par la souris (hero et pied de page)
│   ├── ficheAlbum.js          fiche album : appels à Deezer et lecteur d'extraits
│   ├── curseur.js             le rond qui suit la souris
│   ├── fondSombre.js          logo et curseur en noir ou en blanc selon le fond
│   ├── albums.js              prévu pour les données des albums, vide pour l'instant
│   └── lecteur.js             prévu pour un mini-lecteur, vide pour l'instant
└── images/
    ├── brunomarshero.webp     photo de Bruno dans le hero
    ├── dernierclip.mp4        dix secondes du clip (la cabine téléphonique), sans le son
    ├── grain.mp4              le grain posé sur tout le site
    ├── chapitres/             photos des trois chapitres et ciel du hero
    ├── favicon/               icônes de l'onglet et de l'écran d'accueil du téléphone
    ├── pochettes/             vide : les pochettes viennent de Deezer
    └── svg/                   logo BRUNO MARS, « experience », étoiles, « LAST CLIP », flèche du curseur
```

## Organisation du code

Chaque page a une classe sur la balise html (page-accueil ou page-album). Le fichier main.js lit cette classe et lance seulement les fonctions de la page en cours. Chaque partie du site a son propre fichier JS, qui exporte une fonction initXxx() : on ne code rien directement dans main.js.

Dans index.html et style.css, chaque section est encadrée par des commentaires SECTION et FIN. Chacun écrit seulement dans les siennes, ce qui évite la plupart des conflits Git quand on travaille en même temps. Le CSS est écrit d'abord pour le téléphone (390 px de large), puis un seul bloc @media (min-width: 769px) en bas du fichier contient les styles pour ordinateur, découpé avec les mêmes sections.

Les couleurs, les polices et les styles de texte sont rangés dans des variables CSS en haut du fichier (par exemple --rouge-costume ou --police-titre), pour que tout le monde utilise les mêmes. On indente avec 4 espaces et on utilise des guillemets doubles.

## Téléphone et accessibilité

Toutes les sections ont une version pour téléphone. Sur ordinateur, les tailles sont calculées à partir d'un écran de 1440 × 900 avec une variable CSS --echelle, pour que la mise en page garde les mêmes proportions sur un écran plus petit ou plus grand.

Sur téléphone, l'intro est plus courte, certaines animations sont plus simples et le curseur personnalisé disparaît. Dans le dernier clip, on gomme au doigt : un glissé rapide vers le haut ou le bas fait défiler la page, alors qu'un appui un peu plus long ou un glissé sur le côté gomme le rouge. Un bouton « Voir le clip » remplace le clic sur toute la section.

Si quelqu'un a demandé moins d'animations dans les réglages de son appareil, la plupart des animations sont coupées : le hero reste immobile, les albums et le pied de page s'affichent directement et la vidéo du dernier clip ne se lance pas. Les chapitres passent de l'un à l'autre avec un simple fondu. Les images ont un texte alternatif, et les éléments décoratifs (grain, curseur, bandeaux) sont cachés aux lecteurs d'écran.

## Crédits

Infos des albums, pochettes et extraits : API Deezer. Clip : « Dance With Me » de Bruno Mars (https://youtu.be/1l7wbZmdtys). Polices : Titan One, DM Sans et Mrs Saint Delafield, sur Google Fonts. Animations : GSAP. Projet étudiant, sans but commercial.
