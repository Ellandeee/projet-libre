/* ==========================================================================
   curseur.js : rond qui suit la souris (ordinateur seulement)

   Le rond suit la souris avec un léger retard. Sur un lien ou un bouton,
   il se remplit, se pose en haut à droite de la souris et une flèche
   apparaît. Rien sur téléphone ni sur écran tactile.
   Le rond est créé ici en JS : pas besoin de l'ajouter dans chaque page.
   ========================================================================== */

import { mm, CONDITIONS } from "./gsapSetup.js";

const CIBLES = "a, button";      // ce qui active le curseur
const EXCLUS = ".hero-header";   // sauf dans le hero


export function initCurseur() {
    mm.add("(min-width: 769px) and (hover: hover) and (pointer: fine)", () => {
        const curseur = document.createElement("div");
        curseur.className = "curseur";
        curseur.setAttribute("aria-hidden", "true");
        document.body.append(curseur);

        // suit la souris avec retard (sans retard si les animations sont réduites)
        const duree = window.matchMedia(CONDITIONS.reduceMotion).matches ? 0 : 0.5;
        const allerX = gsap.quickTo(curseur, "x", { duration: duree, ease: "power3" });
        const allerY = gsap.quickTo(curseur, "y", { duration: duree, ease: "power3" });
        gsap.set(curseur, { xPercent: -50, yPercent: -50 });   // centré sur la souris

        const bouger = (e) => {
            // première apparition : directement sous la souris
            if (!curseur.classList.contains("visible")) {
                gsap.set(curseur, { x: e.clientX, y: e.clientY });
                curseur.classList.add("visible");
            }
            allerX(e.clientX);
            allerY(e.clientY);
        };

        const cacher = () => curseur.classList.remove("visible");

        // survol : marche aussi pour les liens et boutons ajoutés en JS (albums, titres)
        const survoler = (e) => {
            const cible = e.target.closest(CIBLES);
            const actif = Boolean(cible) && !cible.closest(EXCLUS);
            if (actif === curseur.classList.contains("actif")) {
                return;
            }
            curseur.classList.toggle("actif", actif);
            // sur un lien : en haut à droite de la souris
            gsap.to(curseur, {
                xPercent: actif ? 0 : -50,
                yPercent: actif ? -100 : -50,
                duration: 0.3,
                ease: "power2.out",
                overwrite: "auto"
            });
        };

        document.addEventListener("pointermove", bouger);
        document.addEventListener("pointerover", survoler);
        document.documentElement.addEventListener("pointerleave", cacher);

        // nettoyage (passage en mobile)
        return () => {
            document.removeEventListener("pointermove", bouger);
            document.removeEventListener("pointerover", survoler);
            document.documentElement.removeEventListener("pointerleave", cacher);
            curseur.remove();
        };
    });
}
