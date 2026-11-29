/* ==========================================================================
   lecteur.js : lecteur d'extraits, cartes C et D du Figma

   CARTE C · Lecture d'un extrait
   Déclencheur : clic sur une piste ou sur le bouton Lecture.
   Ce qui bouge : le vinyle tourne (rotation 360, repeat −1, ease none,
   1,8 s par tour), avec démarrage et arrêt en douceur (timeScale 0 → 1).
   La piste active passe en rouge et son onde pulse (scaleY, yoyo,
   stagger). L'icône lecture se transforme en pause (MorphSVG).
   La progression vaut currentTime / 30.
   Repli : « réduire les animations » → vinyle immobile, seule la barre avance.
   Outils : gsap.to, MorphSVGPlugin.

   CARTE D · Le mini-lecteur
   Déclencheur : clic sur un bouton « Écouter… » (événement play de
   l'élément <audio>).
   Ce qui bouge : le lecteur rouge monte du bas (yPercent 120 → 0, 0,5 s,
   power2.out). La barre d'avancement suit audio.currentTime / 30
   (quickTo sur scaleX). Fermeture : il redescend et met l'extrait en pause.
   Aucune lecture automatique : le son démarre seulement après un clic.
   Outils : gsap.to, gsap.quickTo, gsap.ticker.

   Sélecteurs : #audio, #lecteur, .lecteur__barre, .piste, .piste__onde,
   .mini-lecteur, .mini-lecteur__barre, .fiche__vinyle
   ========================================================================== */

export function initLecteur() {
    const audio = document.querySelector("#audio");
    if (!audio) return;

    // TODO : lecture / pause d'une piste (data-extrait)
    // TODO : vinyle qui tourne, onde qui pulse, icône play → pause
    // TODO : mini-lecteur qui monte, barre qui suit audio.currentTime / 30
}
