console.log("albumsGrille v2 chargé");
/* albumsGrille.js : étapes 8 et 9 */

import { mm } from "./gsapSetup.js";

const ECHELLE_CARTE = 0.43;   // carte de départ


// position sans transform
function hautDansPage(element) {
    let haut = 0;
    while (element) {
        haut += element.offsetTop;
        element = element.offsetParent;
    }
    return haut;
}


// étape 8 : ouverture
function createOuverture(section) {
    const hauteurEcran = () => window.innerHeight;

    const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
            trigger: section,
            start: () => hautDansPage(section) - hauteurEcran(),
            end: () => hautDansPage(section),
            scrub: true,
            invalidateOnRefresh: true
        }
    });

    // reste en place
    tl.fromTo(section, { y: () => -hauteurEcran() }, { y: 0, duration: 1 }, 0);

    // carte qui grandit
    tl.fromTo(section,
        {
            scale: ECHELLE_CARTE,
            transformOrigin: () => `50% ${hauteurEcran() / 2}px`,
            clipPath: () => `inset(0px 0px ${section.offsetHeight - hauteurEcran()}px 0px)`
        },
        { scale: 1, duration: 1 }, 0);

    // fondu
    tl.fromTo(section, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.15 }, 0.1);

    // fin du clip
    tl.set(section, { clipPath: "none" }, 1);

    return tl;
}


// étape 9 : grille
function createGrille(tuiles) {
    gsap.set(tuiles, { clipPath: "inset(100% 0% 0% 0%)" });

    ScrollTrigger.batch(tuiles, {
        // top 85%
        start: (self) => hautDansPage(self.trigger) - window.innerHeight * 0.85,
        once: true,
        onEnter: (lot) => {
            gsap.to(lot, {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.9,
                ease: "power3.out",
                stagger: 0.1
            });
        }
    });
}


// survol + focus
function createSurvol(tuiles) {
    const nettoyages = [];

    for (let tuile of tuiles) {
        const lien = tuile.querySelector(".album-lien");
        const image = tuile.querySelector(".album-pochette img");

        const zoomer = () => gsap.to(image, { scale: 1.05, duration: 0.5, ease: "power2.out", overwrite: true });
        const dezoomer = () => gsap.to(image, { scale: 1, duration: 0.5, ease: "power2.out", overwrite: true });

        lien.addEventListener("pointerenter", zoomer);
        lien.addEventListener("pointerleave", dezoomer);
        lien.addEventListener("focus", zoomer);
        lien.addEventListener("blur", dezoomer);

        nettoyages.push(() => {
            lien.removeEventListener("pointerenter", zoomer);
            lien.removeEventListener("pointerleave", dezoomer);
            lien.removeEventListener("focus", zoomer);
            lien.removeEventListener("blur", dezoomer);
        });
    }

    // nettoyage
    return () => nettoyages.forEach((nettoyer) => nettoyer());
}


// clic : lecteur Deezer
function createLecteur(section) {
    const lecteur = section.querySelector(".albums-lecteur");
    const cadre = lecteur.querySelector(".albums-lecteur-cadre");

    for (let tuile of section.querySelectorAll(".album-tuile")) {
        tuile.querySelector(".album-lien").addEventListener("click", (e) => {
            e.preventDefault();
            cadre.src = `https://widget.deezer.com/widget/dark/album/${tuile.dataset.deezerId}?tracklist=true`;
            lecteur.showModal();
            if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                gsap.fromTo(lecteur, { scale: 0.9, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.4, ease: "power3.out" });
            }
        });
    }

    // fermer : bouton, fond, Échap
    lecteur.querySelector(".albums-lecteur-fermer").addEventListener("click", () => lecteur.close());
    lecteur.addEventListener("click", (e) => {
        const zone = lecteur.getBoundingClientRect();
        const dehors = e.clientX < zone.left || e.clientX > zone.right || e.clientY < zone.top || e.clientY > zone.bottom;
        if (dehors) {
            lecteur.close();
        }
    });
    lecteur.addEventListener("close", () => {
        cadre.src = "";   // coupe le son
    });
}


// lancement
export function initAlbumsGrille() {
    const section = document.querySelector(".albums");
    if (!section) {
        return;
    }
    const tuiles = gsap.utils.toArray(".album-tuile", section);
    //createLecteur(section);//

    // animations réduites
    mm.add("(prefers-reduced-motion: no-preference)", () => {
        createOuverture(section);
        createGrille(tuiles);
        return createSurvol(tuiles);
    });
}
