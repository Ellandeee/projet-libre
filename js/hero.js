/* ==========================================================================
   hero.js : section hero (étapes 1 à 3 du Figma)

   ÉTAPE 1 · Arrivée
   Déclencheur : chargement de la page, une fois les polices prêtes
   (document.fonts.ready).
   Ce qui bouge : le soleil se lève derrière Bruno, le titre BRUNO MARS
   descend en place (y −40 → 0, back.out), « experience » s'écrit de
   gauche à droite (clip-path), puis le texte et le bouton apparaissent.
   Outils GSAP : gsap.timeline()

   ÉTAPE 2 · Le hero s'ouvre
   Déclencheur : défilement. Le hero est épinglé (pin: true) et
   l'animation suit la molette (scrub: 1, end: "+=150%").
   Ce qui bouge : le titre monte et sort par le haut, Bruno et
   « experience » descendent, le texte sort à gauche, le bouton à droite,
   le soleil grossit un peu.

   ÉTAPE 3 · Le soleil envahit l'écran
   Suite de la même timeline épinglée : le soleil grossit jusqu'à couvrir
   tout l'écran (scale ≈ 3, power2.in). Il ne reste que le dégradé
   jaune-orange et la barre de navigation.
   Outils GSAP : ScrollTrigger (scrub), gsap.timeline()

   MOBILE (gsap.matchMedia) : hero épinglé sur un seul écran, le texte et
   le bouton s'effacent en fondu, le soleil part plus petit et grossit
   davantage (scale ≈ 4), intro raccourcie à 1,2 s.

   Sélecteurs : .hero, .hero__titre, .hero__bruno, .hero__experience,
   .hero__etoiles, .hero__texte, .hero__cta, .hero__soleil
   Astuce : l'onNext de la timeline appelle nuit.play() (voir nuit.js).
   ========================================================================== */

export function initHero() {
    const hero = document.querySelector(".hero");
    if (!hero) return;

    // TODO : étape 1 (timeline d'arrivée)
    // TODO : étapes 2 et 3 (timeline épinglée avec ScrollTrigger)
}
