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
// import { initFicheAlbum } from "./ficheAlbum.js";   (fichier encore vide : décommenter quand la fonction est exportée)
// import { initLecteur } from "./lecteur.js";   (fichier encore vide : décommenter quand la fonction est exportée)
import { initLogoGravite } from "./logoGravite.js";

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
}
