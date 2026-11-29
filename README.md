# Projet libre · Bruno Mars experience

Site de programmation web 2026 : un musée virtuel sur la carrière de Bruno Mars (frise interactive, bibliothèque d'albums, fiche album avec extraits de 30 s). Animations en GSAP 3.13.

Maquettes : fichier Figma « projet-libre-bruno-mars-web ».

## Structure

```text
projet-libre/
├── index.html            accueil (hero, nuit, chapitres, albums, dernier clip, pied de page)
├── bibliotheque.html     grille des cinq albums
├── album.html            fiche d'un album (album.html?id=doo-wops-hooligans)
├── css/style.css         feuille unique, découpée en blocs par section
├── js/
│   ├── main.js           chef d'orchestre : importe et lance les autres fichiers
│   ├── gsapSetup.js      plugins GSAP + matchMedia
│   ├── albums.js         données des albums
│   ├── navigation.js     barre haute + menu mobile
│   ├── transition.js     voile entre les pages
│   ├── hero.js           étapes 1 à 3
│   ├── nuit.js           étape 4
│   ├── chapitres.js      étapes 5 à 7
│   ├── albumsGrille.js   étapes 8 et 9 + survol des tuiles
│   ├── dernierClip.js    étape 10
│   ├── piedDePage.js     étape 11
│   ├── ficheAlbum.js     fiche album + ouverture (Flip)
│   └── lecteur.js        lecteur d'extraits + mini-lecteur
└── images/
    ├── svg/              logotype, icônes, étoiles, vinyle
    └── pochettes/        une pochette par album (nom = id de l'album, .webp)
```

## Lancer le site

Les fichiers JS sont des modules : ouvrir `index.html` en double-cliquant ne marche pas. Utiliser l'extension **Live Server** de VS Code (clic droit sur `index.html` puis « Open with Live Server »).

## Travailler à plusieurs

- Chaque personne écrit dans **son fichier JS** et dans **le bloc de sa section** dans `style.css` (y compris dans les media queries en bas du fichier) et dans `index.html` (entre les commentaires `SECTION … FIN …`).
- Laisser une ligne vide entre les blocs et ne pas déplacer une section sans prévenir.
- Indentation de 4 espaces, guillemets doubles.
- `git pull` avant de commencer, petits commits, `git pull` avant chaque `git push`.
- En cas de conflit : garder les deux versions, jamais « accepter la mienne » sans lire.
