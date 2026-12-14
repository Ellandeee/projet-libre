# Musée virtuel Bruno Mars

Un site qui raconte la carrière de Bruno Mars un peu comme une visite de musée. On descend la page pour suivre son parcours en trois chapitres, puis on arrive sur ses albums, son dernier clip et le pied de page. Chaque album a sa fiche avec la liste des titres et des extraits de 30 secondes.

Site en ligne : https://ellandeee.github.io/projet-libre/

Projet libre du cours 8WEB101 (UQAC, automne 2026). La consigne était de faire un site complet en explorant une technologie qu'on n'a pas vue en cours. On a choisi GSAP, surtout son plugin ScrollTrigger, pour les animations liées au défilement.

## Équipe

| Qui | GitHub | Ce qu'il ou elle a fait |
|---|---|---|
| Eliot Chataigner | eliotc44 | Le squelette du site, le hero, la tombée de la nuit, les trois chapitres, l'ouverture de la carte albums, le curseur, la couleur du logo selon le fond |
| Ludovik Chicoine | Ludo | La grille des albums et les identifiants Deezer |
| Lou-Ann Pasquier | Lou-Ann006 | La fiche album (album.html) et son lecteur d'extraits |
| Ellande Cros | Ellandeee | La section du dernier clip et le pied de page |

## Technologies

Le site est en HTML, CSS et JavaScript, sans framework. Le JS est découpé en modules (import / export), un fichier par section.

- GSAP 3.13, chargé depuis un CDN. On utilise ScrollTrigger pour tout ce qui dépend du défilement (scène épinglée, animations qui suivent la molette, déclencheurs des chapitres) et SplitText pour découper les titres en lettres.
- L'API Deezer pour les albums, les titres et les extraits. On l'appelle en JSONP, parce qu'un fetch depuis le navigateur est bloqué (l'API n'envoie pas d'en-têtes CORS). Dans la grille, un clic ouvre le lecteur Deezer dans une fenêtre.
- Un canvas pour le dernier clip : la couche rouge est dessinée dedans et la souris (ou le doigt) l'efface pour montrer la vidéo.
- Des SVG pour les logos et les titres. Les lettres du logo se déforment autour de la souris dans le hero et dans le pied de page.

On a pris GSAP parce que les animations CSS ne savent pas suivre la position du défilement, ni épingler une partie de la page pendant qu'on défile. `animation-timeline: scroll()` le fait en partie, mais pas encore dans tous les navigateurs. Les petites bibliothèques comme AOS font seulement apparaître des éléments, ce qui ne suffisait pas pour la scène du hero et des chapitres.

## La page d'accueil

| Étape | Ce qui se passe | Fichier |
|---|---|---|
| 1 à 3 | Arrivée du hero, puis le hero s'ouvre et le soleil remplit l'écran | hero.js |
| 4 | La nuit tombe | nuit.js |
| 5 à 7 | Les trois chapitres | chapitres.js |
| 8 et 9 | La carte albums s'ouvre, puis la grille apparaît | albumsGrille.js |
| 10 | Dernier clip : on gomme le rouge pour voir le clip | dernierClip.js |
| 11 | Pied de page | piedDePage.js |

## Fichiers

```text
index.html          page d'accueil
album.html          fiche d'un album (album.html?id=<id Deezer>)
css/style.css       une seule feuille, découpée par section
js/main.js          regarde sur quelle page on est et lance les bons fichiers
js/gsapSetup.js     plugins GSAP et réglages partagés
js/hero.js, nuit.js, chapitres.js, albumsGrille.js, dernierClip.js, piedDePage.js
                    un fichier par étape de l'accueil
js/logoGravite.js   déformation du logo
js/ficheAlbum.js    page album : appels à Deezer et lecteur
js/curseur.js       curseur personnalisé (ordinateur)
js/fondSombre.js    logo et curseur en noir ou en blanc selon le fond
images/             photos, SVG, favicon, vidéo du clip et grain
```

Les pochettes viennent directement de Deezer, elles ne sont pas dans le dépôt.

## Lancer le site

Comme le JS est en modules, le site ne marche pas en ouvrant index.html directement. Dans VS Code, avec l'extension Live Server : clic droit sur index.html, puis « Open with Live Server ». Il faut être connecté à Internet pour GSAP, les polices et Deezer.

## Comment on travaille

- Chacun code dans son fichier JS et dans sa section du HTML et du CSS, entre les commentaires `SECTION` et `FIN`. Dans style.css, ça vaut aussi pour le @media en bas du fichier.
- Le CSS est écrit pour le téléphone d'abord (390 px de large), puis un seul @media à partir de 769 px pour l'ordinateur.
- Indentation de 4 espaces, guillemets doubles.
- `git pull` avant de commencer et avant chaque push. En cas de conflit, on lit les deux versions avant de choisir.

## Accessibilité et téléphone

Si l'utilisateur a demandé moins d'animations dans son système, les animations sont coupées ou simplifiées. Le curseur personnalisé n'apparaît pas sur un écran tactile. Sur téléphone, dans le dernier clip, un glissé rapide fait défiler la page et un appui un peu plus long gomme le rouge.

## Problèmes connus

- Si on change la taille de la fenêtre une fois descendu sous les albums, la page devient blanche en remontant. Ça vient de `scroll-behavior: smooth` dans le CSS, qui dérègle ScrollTrigger. Recharger la page règle le problème.
- La grille ouvre le lecteur Deezer au clic, donc on n'arrive pas encore sur album.html depuis l'accueil.
- js/albums.js et js/lecteur.js sont vides, et les plugins Flip et MorphSVG sont chargés sans être utilisés.

## Crédits

Données, pochettes et extraits : API Deezer. Clip : « Dance With Me » de Bruno Mars (https://youtu.be/1l7wbZmdtys). Polices : Titan One, DM Sans et Mrs Saint Delafield (Google Fonts). Projet étudiant, sans but commercial.
