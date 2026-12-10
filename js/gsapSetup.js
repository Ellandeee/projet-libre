/* ==========================================================================
   gsapSetup.js : enregistrement des plugins GSAP et matchMedia
   GSAP et ses plugins sont chargés en CDN dans le <head> de chaque page
   (gsap, ScrollTrigger, SplitText, Flip, MorphSVGPlugin : tous gratuits
   depuis GSAP 3.13).

   Dans un autre fichier : import { mm, CONDITIONS } from "./gsapSetup.js";
   ========================================================================== */

gsap.registerPlugin(ScrollTrigger, SplitText, Flip, MorphSVGPlugin);

/* Un seul gsap.matchMedia() pour tout le site */
export const mm = gsap.matchMedia();

/* Les deux conditions du Figma (carte G) */
export const CONDITIONS = {
    mobile: "(max-width: 768px)",
    reduceMotion: "(prefers-reduced-motion: reduce)"
};

/* Scène d'accueil épinglée : nombre d'écrans de défilement par partie
   (utilisé par hero.js et chapitres.js) */
export const ECRANS = {
    hero: 0.7,
    chapitres: 3,
    albums: 1   // la carte albums grandit par-dessus le chapitre 3, après la fin des chapitres
};
