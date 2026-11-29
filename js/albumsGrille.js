/* ==========================================================================
   albumsGrille.js : étapes 8 et 9 du Figma + carte A
   Utilisé par l'accueil ET par la bibliothèque (même composant « tuile »).

   ÉTAPE 8 · Les albums s'ouvrent (accueil seulement)
   Déclencheur : fin de la section des chapitres.
   Ce qui bouge : la section Albums apparaît en carte au centre
   (scale 0,43) puis grandit jusqu'à remplir l'écran, pendant que le
   chapitre 3 reste figé derrière. Ensuite la page défile normalement.
   Outils : ScrollTrigger (scrub), gsap.fromTo.
   Exemple : gsap.from(".albums", { scale: 0.43, scrollTrigger: {
       trigger: ".albums", start: "top bottom", end: "top top", scrub: true } });
   Mobile : la carte grandit jusqu'au plein écran, grille sur une colonne.

   ÉTAPE 9 · La grille d'albums
   Déclencheur : ScrollTrigger.batch sur les tuiles (start « top 85% »).
   Ce qui bouge : chaque tuile se dévoile de bas en haut (clip-path inset,
   stagger 0,1). Un clic ouvre la fiche de l'album.
   Outils : ScrollTrigger.batch, gsap.to, Flip.

   CARTE A · Survol d'une tuile
   Déclencheur : mouseenter et focus clavier (annulé au mouseleave et au
   blur). Mobile : pas de survol, l'effet se joue au toucher.
   Ce qui bouge : la tuile monte légèrement (y −8), l'image zoome
   (scale 1,05) et le titre se souligne (0,35 s, power2.out).
   Outils : gsap.to.

   Sélecteurs : .albums, .albums__grille, .tuile, .tuile__visuel, .tuile__titre
   ========================================================================== */

export function initAlbumsGrille() {
    const tuiles = document.querySelectorAll(".tuile");
    if (tuiles.length === 0) return;

    // TODO : étape 8 (accueil seulement : document.querySelector(".page-accueil"))
    // TODO : étape 9 (ScrollTrigger.batch)
    // TODO : carte A (survol et focus clavier)
}
