/* ==========================================================================
   dernierClip.js : étape 10 du Figma, « le dernier clip »

   Déclencheur : ScrollTrigger quand la section arrive
   (start « top 70% », end « center center », scrub).
   Ce qui bouge : la forme noire grandit depuis le centre et révèle le clip,
   qui tourne en boucle sans le son. « LAST CLIP » reste au centre. Un clic
   ouvre le clip complet sur YouTube dans un nouvel onglet.
   Outils : ScrollTrigger, gsap.fromTo (scale de la forme).
   Vidéo : <video muted loop playsinline>, lancée seulement quand la section
   est visible (ScrollTrigger onToggle → video.play() / video.pause()).
   RÉDUIRE LES ANIMATIONS : le clip reste immobile.

   Sélecteurs : .dernier-clip, .dernier-clip__forme, .dernier-clip__video
   ========================================================================== */

export function initDernierClip() {
    const section = document.querySelector(".dernier-clip");
    if (!section) return;

    // TODO : forme qui grandit + lecture de la vidéo quand elle est visible
}
