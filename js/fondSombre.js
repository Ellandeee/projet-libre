/* ==========================================================================
   fondSombre.js : logo du header et curseur en noir ou en blanc
   Ajoute la classe « fond-sombre » sur <html> quand le haut de l'écran
   passe sur un fond foncé. Le CSS fait le reste (variable --contraste).

   Fonds foncés :
   - les zones avec data-fond="sombre" dans le HTML (dernier clip, pied de page) ;
   - sur l'accueil, la scène épinglée de la tombée de la nuit jusqu'à la fin
     des chapitres et de l'ouverture des albums (positions en pixels,
     comme dans chapitres.js).
   ========================================================================== */

import { ECRANS } from "./gsapSetup.js";

const HAUT = 40;   // hauteur où on regarde le fond (milieu du header), en px


export function initFondSombre() {
    const racine = document.documentElement;
    const zones = [];

    // une zone foncée est active quand elle passe sous le header
    const mettreAJour = () => {
        racine.classList.toggle("fond-sombre", zones.some((zone) => zone.isActive));
    };

    // scène d'accueil : nuit + chapitres + ouverture des albums
    if (document.querySelector("#accueilScene")) {
        zones.push(ScrollTrigger.create({
            start: () => window.innerHeight * ECRANS.hero,
            end: () => window.innerHeight * (ECRANS.hero + ECRANS.chapitres + ECRANS.albums),
            onToggle: mettreAJour
        }));
    }

    for (let zone of document.querySelectorAll("[data-fond='sombre']")) {
        zones.push(ScrollTrigger.create({
            trigger: zone,
            start: `top top+=${HAUT}`,
            end: `bottom top+=${HAUT}`,
            onToggle: mettreAJour
        }));
    }

    mettreAJour();
}
