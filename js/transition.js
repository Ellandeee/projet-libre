/* ==========================================================================
   transition.js : voile entre les pages (carte E du Figma)

   Déclencheur : clic sur une tuile d'album, sur « Retour » ou sur le
   logotype : on intercepte le clic, on joue l'animation, puis on change
   de page (window.location.href).
   Ce qui bouge : un disque jaune-orange part du bouton et grandit jusqu'à
   couvrir l'écran (clip-path circle(0 % at x y) → circle(150 %), 0,7 s,
   power2.inOut). À l'arrivée, la nouvelle page se découvre en sens inverse.
   Repli : « réduire les animations » → navigation normale, sans voile.
   Outils GSAP : gsap.timeline()
   ========================================================================== */

export function initTransition() {
    const voile = document.querySelector(".transition");
    if (!voile) return;

    // TODO : intercepter les clics (.tuile, .fiche__retour, .nav__logo),
    //        jouer le voile, puis changer de page.
    // TODO : à l'arrivée sur la page, jouer le voile à l'envers.
}
