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
