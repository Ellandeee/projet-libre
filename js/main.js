/* ==========================================================================
   main.js : chef d'orchestre
   Reconnaît la page grâce à la classe sur <html> (page-accueil,
   page-bibliotheque, page-album) et lance les fonctions initXxx.
   Chaque section a son propre fichier : on ne code pas ici, on importe.
   ========================================================================== */

import "./gsapSetup.js";

import { initNavigation } from "./navigation.js";
import { initTransition } from "./transition.js";
import { initHero } from "./hero.js";
import { initNuit } from "./nuit.js";
import { initChapitres } from "./chapitres.js";
import { initAlbumsGrille } from "./albumsGrille.js";
import { initDernierClip } from "./dernierClip.js";
import { initPiedDePage } from "./piedDePage.js";
import { initFicheAlbum } from "./ficheAlbum.js";
import { initLecteur } from "./lecteur.js";

const page = document.documentElement.classList;




/* ---- PAGE ACCUEIL ---- */
if (page.contains("page-accueil")) {
    initHero();
    initNuit();
    initChapitres();
    initAlbumsGrille();
    initDernierClip();
    initPiedDePage();
}




/* ---- PAGE FICHE ALBUM ---- */
if (page.contains("page-album")) {
    initFicheAlbum();
    initLecteur();
}
