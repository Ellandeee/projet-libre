/* ==========================================================================
   nuit.js : étape 4 du Figma, « la nuit tombe d'un coup »

   Déclencheur : quand la timeline du hero se termine (onLeave), l'animation
   se lance seule, SANS suivre la molette. En remontant (onEnterBack), elle
   se rejoue à l'envers.
   Ce qui bouge : un panneau noir monte du bas et recouvre le soleil
   (yPercent 100 → 0, 0,9 s, power4.inOut). Il va jusqu'au bout même si
   on arrête de défiler.
   Outils GSAP : gsap.from(…, { paused: true }) + ScrollTrigger
   onLeave / onEnterBack.

   Exemple de départ (à brancher sur le ScrollTrigger du hero) :
       const nuit = gsap.from(".nuit", { yPercent: 100, duration: 0.9,
                                         ease: "power4.inOut", paused: true });
       // dans le ScrollTrigger du hero :
       // onLeave: () => nuit.play(), onEnterBack: () => nuit.reverse()

   Sélecteur : .nuit
   Mobile : même panneau noir, déclenché une seule fois.
   ========================================================================== */

export function initNuit() {
    const nuit = document.querySelector(".nuit");
    if (!nuit) return;

    // TODO : créer l'animation et l'exposer à hero.js (export, ou événement)
}
