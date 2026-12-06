// Dernier clip (étape 10)

import { mm } from "./gsapSetup.js";

export function initDernierClip() {
    const section = document.querySelector(".dernier-clip");
    if (!section) {
        return;
    }

    const forme = section.querySelector(".clip-forme");
    const video = section.querySelector(".clip-video");

    // pas d'animation si l'utilisateur a demandé moins d'animations
    mm.add("(prefers-reduced-motion: no-preference)", () => {

        // la forme part de rien et grandit depuis le centre
        gsap.fromTo(forme, { scale: 0 }, {
            scale: 1,
            ease: "none",
            scrollTrigger: {
                trigger: section,
                start: "top 70%",      // quand le haut de la section passe à 70 % de l'écran
                end: "center center",  // jusqu'à ce que la section soit centrée
                scrub: 1               // suit la molette en douceur
            }
        });

        // la vidéo ne tourne que quand la section est visible
        ScrollTrigger.create({
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => {
                if (self.isActive) {
                    video.play().catch(() => {}); // pas grave si la vidéo n'est pas encore là
                } else {
                    video.pause();
                }
            }
        });
    });
}
