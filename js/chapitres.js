/* ==========================================================================
   chapitres.js : étapes 5 à 7 du Figma (trois chapitres épinglés)

   Déclencheur : fin du panneau noir. La section est épinglée pendant
   3 écrans de défilement (pin: true, end: "+=300%", scrub: 1).

   ÉTAPE 5 · Chapitre 1 « The artist »
   Le titre arrive lettre par lettre, le mot script s'écrit, la photo se
   dévoile de bas en haut (clip-path), le texte monte ligne par ligne.
   La barre de droite se remplit au tiers. Les deux bandeaux défilent en
   sens opposés. Outils : ScrollTrigger, SplitText (chars, lines).

   ÉTAPE 6 · Chapitre 2 « First step »
   Le fond passe du noir au rouge. Le chapitre 1 sort vers le haut pendant
   que le chapitre 2 entre par le bas (yPercent 100 → 0). Le script passe
   en jaune, la barre se remplit aux deux tiers.

   ÉTAPE 7 · Chapitre 3
   Même passage : fond bleu, nouvelle photo, barre pleine. Les bandeaux
   accélèrent quand on défile vite, puis reprennent leur vitesse.
   Outils : ScrollTrigger, getVelocity().

   MOBILE : chapitres empilés avec progression horizontale en haut, texte
   ligne par ligne (pas lettre par lettre), bandeaux à vitesse fixe,
   chaque chapitre dure un écran de défilement.
   RÉDUIRE LES ANIMATIONS : chapitres en fondu de 0,3 s, bandeaux immobiles.

   Sélecteurs : .chapitres, .chapitre, .progression__barre, .bandeau
   Exemple de départ (squelette du Figma) :
       const chapitres = gsap.utils.toArray(".chapitre");
       const tl = gsap.timeline({ scrollTrigger: { trigger: ".chapitres",
           pin: true, scrub: 1, end: "+=" + chapitres.length * 100 + "%" } });
       chapitres.forEach((ch, i) => {
           if (i > 0) tl.from(ch, { yPercent: 100 });
           tl.to(".progression__barre", { scaleY: (i + 1) / chapitres.length }, "<");
       });
   ========================================================================== */

export function initChapitres() {
    const section = document.querySelector(".chapitres");
    if (!section) return;

    // TODO : timeline des chapitres + progression
    // TODO : bandeaux défilants (vitesse liée à ScrollTrigger.getVelocity)
}
