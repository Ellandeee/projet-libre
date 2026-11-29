/* ==========================================================================
   piedDePage.js : étape 11 du Figma, « pied de page »

   Déclencheur : ScrollTrigger (start « top bottom », scrub).
   Ce qui bouge : le grand logotype monte (yPercent 40 → 0) et les crédits
   apparaissent en fondu.
   Outils : ScrollTrigger.

   Sélecteurs : .site-footer, .site-footer__logotype, .site-footer__credits
   ========================================================================== */

export function initPiedDePage() {
    const pied = document.querySelector(".site-footer");
    if (!pied) return;

    // TODO : logotype qui monte + crédits en fondu
}
