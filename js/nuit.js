/* ==========================================================================
   nuit.js : étape 4 de l'accueil, la nuit tombe d'un coup

   Un panneau noir monte du bas et recouvre le soleil. Il est déclenché
   (pas lié à la molette) par chapitres.js quand le hero a fini sa timeline :
   l'animation va jusqu'au bout, puis le chapitre 1 entre directement.
   En remontant, le panneau redescend et le soleil réapparaît.
   ========================================================================== */

const DUREE = 0.9;

export function tomberLaNuit() {
    return gsap.fromTo(".nuit",
        { yPercent: 100, autoAlpha: 1 },
        { yPercent: 0, duration: DUREE, ease: "power4.inOut" });
}

export function leverLeJour() {
    return gsap.to(".nuit", { yPercent: 100, duration: DUREE, ease: "power4.inOut" });
}
