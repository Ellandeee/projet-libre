// Animation du footer

import { mm } from "./gsapSetup.js";

export function initPiedDePage() {
    const pied = document.querySelector(".pied-de-page");
    if (!pied) {
        return;
    }

    // pas d'animation si l'utilisateur a demandé moins d'animations
    mm.add("(prefers-reduced-motion: no-preference)", () => {

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: pied,
                start: "top bottom",  // quand le footer arrive en bas de l'écran
                end: "bottom bottom", // jusqu'à la fin de la page
                scrub: 1              // suit la molette avec un petit retard, comme le hero
            }
        });

        // le logo part 40 % plus bas et remonte à sa place, en ralentissant à la fin
        tl.from(".pied-logo", { yPercent: 40, duration: 1, ease: "power2.out" }, 0);

        // les crédits apparaissent un par un
        tl.from(".pied-credits p", { autoAlpha: 0, y: 20, duration: 0.4, stagger: 0.15, ease: "power3.out" }, 0);
    });
}
