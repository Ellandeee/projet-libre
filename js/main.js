/* ==========================================================================
   main.js : chef d'orchestre
   Reconnaît la page grâce à la classe sur <html> (page-accueil,
   page-bibliotheque, page-album) et lance les fonctions initXxx.
   Chaque section a son propre fichier : on ne code pas ici, on importe.
   ========================================================================== */

import "./gsapSetup.js";
import { initHero } from "./hero.js";
import { initChapitres } from "./chapitres.js";
import { initAlbumsGrille } from "./albumsGrille.js";
import { initDernierClip } from "./dernierClip.js";
import { initPiedDePage } from "./piedDePage.js";
import { initFicheAlbum } from "./ficheAlbum.js";
// import { initLecteur } from "./lecteur.js";   (fichier encore vide : décommenter quand la fonction est exportée)
import { initLogoGravite } from "./logoGravite.js";
import { initCurseur } from "./curseur.js";
import { initFondSombre } from "./fondSombre.js";

const page = document.documentElement.classList;




/* ---- PAGE ACCUEIL ---- */
if (page.contains("page-accueil")) {
    initHero();          // étapes 1 à 3 (épingle la scène hero + chapitres)
    initChapitres();     // étapes 4 à 7 (rideau noir, puis les chapitres déclenchés à 33 % et 66 %)
    initLogoGravite("#logoZone", "#logo");
    initAlbumsGrille();  // étapes 8 et 9
    initDernierClip();   // étape 10 : dernier clip
    initPiedDePage();    // étape 11 : pied de page
    initLogoGravite("#piedLogoZone", "#piedLogo"); // même effet que le hero, sur le logo du footer
}




/* ---- PAGE FICHE ALBUM ---- */
if (page.contains("page-album")) {
    initFicheAlbum();    // infos de l'album, liste des titres, lecteur d'extraits
}




/* ---- TOUTES LES PAGES (en dernier : les positions dépendent de l'épingle de l'accueil) ---- */
initCurseur();       // rond qui suit la souris (ordinateur)
initFondSombre();    // logo, liens et curseur en noir ou en blanc selon le fond
