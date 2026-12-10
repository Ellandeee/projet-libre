/* ==========================================================================
   hero.js : étapes 1 à 3 de l'accueil (voir le Figma)

   Étape 1 · Arrivée : au chargement, une fois les polices prêtes.
     Le soleil se lève derrière Bruno, le titre descend en place,
     « experience » s'écrit de gauche à droite, puis le texte et le bouton.
   Étape 2 · Le hero s'ouvre : l'animation suit la molette (scrub).
   Étape 3 · Le soleil envahit l'écran : suite de la même timeline.

   Le hero et les chapitres sont superposés dans la même scène,
   épinglée pendant ECRANS.hero + ECRANS.chapitres + ECRANS.albums écrans
   (gsapSetup.js) : le dernier écran laisse la carte albums s'ouvrir
   par-dessus le chapitre 3, une fois les chapitres terminés.
   La suite (rideau noir, chapitres) est dans nuit.js et chapitres.js.

   Sur téléphone : intro raccourcie à 1,2 s, le texte et le bouton
   s'effacent en fondu, le soleil part plus petit et grossit davantage.
   ========================================================================== */

import { mm, CONDITIONS, ECRANS } from "./gsapSetup.js";

let introJouee = false;


/* ---- Taille de la maquette → taille de l'écran (comme --echelle dans le CSS) ---- */
function getEchelle(mobile) {
    if (mobile) {
        return Math.min(window.innerWidth / 390, window.innerHeight / 844);
    }
    return Math.min(window.innerWidth / 1440, window.innerHeight / 900);
}


/* ---- Bloque le défilement pendant l'intro ---- */
function bloquerDefilement(bloque) {
    document.documentElement.style.overflow = bloque ? "hidden" : "";
}


/* ---- Échelle du soleil pour qu'il couvre tout l'écran ---- */
function getEchelleCouverture(hero, soleil, decalageY) {
    const rect = soleil.getBoundingClientRect();
    const centreX = rect.left + rect.width / 2;
    const centreY = rect.top + rect.height / 2 - gsap.getProperty(soleil, "y") + decalageY;

    // distance entre le centre du soleil et le coin de l'écran le plus éloigné
    const distance = Math.hypot(
        Math.max(centreX, hero.clientWidth - centreX),
        Math.max(centreY, hero.clientHeight - centreY)
    );
    return (distance * 2) / soleil.offsetWidth * 1.05;
}


/* ---- Étape 1 : l'arrivée ---- */
function createIntro(el, mobile) {
    const intro = gsap.timeline({ paused: true, defaults: { ease: "power2.out" } });

    intro
        .from(el.soleil, { yPercent: 60, autoAlpha: 0, duration: 1.2 })
        .from(el.logo, { y: -40, autoAlpha: 0, duration: 0.9, ease: "back.out(1.7)" }, 0.3)
        .fromTo(el.experience,
            { clipPath: "inset(0% 100% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power1.inOut" },
            0.9)
        .from([el.texte, el.bouton], { y: 20, autoAlpha: 0, duration: 0.6, stagger: 0.15 }, 1.6);

    if (mobile) {
        intro.timeScale(intro.duration() / 1.2);
    }
    return intro;
}


/* ---- Étapes 2 et 3 : le hero s'ouvre, puis le soleil envahit l'écran ---- */
function createDefilement(hero, el, mobile) {
    const e = () => getEchelle(mobile);

    const tl = gsap.timeline({
        defaults: { ease: "none", duration: 1 },
        scrollTrigger: {
            // positions en pixels de défilement (la scène est épinglée dès le haut de la page)
            start: 0,
            end: () => window.innerHeight * ECRANS.hero,
            scrub: 1,
            invalidateOnRefresh: true
        }
    });

    // Étape 2 : le titre sort par le haut, Bruno et « experience » descendent
    tl.addLabel("ouverture")
        .to(el.titre, { y: () => -(el.titre.offsetTop + el.titre.offsetHeight) }, "ouverture");

    if (mobile) {
        tl.to([el.texte, el.bouton], { y: () => -166 * e(), autoAlpha: 0 }, "ouverture")
            .to(el.soleil, { scale: 400 / 330 }, "ouverture")
            .to([el.bruno, el.experience, el.etoiles], { y: () => 90 * e() }, "ouverture");
    } else {
        tl.to(el.texte, { x: () => -(el.texte.offsetLeft + el.texte.offsetWidth) }, "ouverture")
            .to(el.bouton, { x: () => hero.clientWidth - el.bouton.offsetLeft }, "ouverture")
            .to(el.soleil, { scale: 700 / 660 }, "ouverture")
            .to(el.bruno, { y: () => 207 * e() }, "ouverture")
            .to(el.experience, { y: () => 207 * e(), x: () => -30 * e() }, "ouverture");
    }

    // Étape 3 : le soleil grossit jusqu'à couvrir l'écran (≈ 3 en ordi, ≈ 4 en mobile)
    const decalageSoleil = mobile ? () => -200 * e() : () => 0;

    tl.addLabel("soleil")
        .to(el.soleil, {
            scale: () => Math.max(mobile ? 4 : 3, getEchelleCouverture(hero, el.soleil, decalageSoleil())),
            y: decalageSoleil,
            ease: "power2.in"
        }, "soleil")
        .to([el.bruno, el.experience], { y: () => hero.clientHeight, ease: "power2.in" }, "soleil")
        .to(el.etoiles, { autoAlpha: 0, duration: 0.4 }, "soleil");

    return tl;
}


/* ---- Lancement ---- */
export function initHero() {
    const scene = document.querySelector("#accueilScene");
    const hero = document.querySelector(".hero-header");
    if (!scene || !hero) {
        return;
    }

    const el = {
        titre: hero.querySelector(".logo-zone"),
        logo: hero.querySelector(".logo"),
        texte: hero.querySelector(".hero-desc"),
        bouton: hero.querySelector(".defile"),
        soleil: hero.querySelector(".soleil"),
        bruno: hero.querySelector(".hero-image"),
        experience: hero.querySelector(".hero-experience"),
        etoiles: hero.querySelector(".hero-etoiles")
    };

    // l'intro doit se voir depuis le haut de la page
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    // la scène (hero + chapitres) reste épinglée, plus un écran pour l'ouverture des albums
    ScrollTrigger.create({
        trigger: scene,
        start: "top top",
        end: `+=${(ECRANS.hero + ECRANS.chapitres + ECRANS.albums) * 100}%`,
        pin: true
    });

    // se relance tout seul quand on passe de mobile à ordinateur (et inversement)
    // (matchMedia ne lance la fonction que si au moins une condition est vraie,
    // d'où la condition « ordi » en plus de celles de gsapSetup.js)
    const conditions = {
        ordi: "(min-width: 769px)",
        mobile: CONDITIONS.mobile,
        reduceMotion: CONDITIONS.reduceMotion
    };

    mm.add(conditions, (context) => {
        const { mobile, reduceMotion } = context.conditions;

        // animations réduites : le hero reste visible et immobile
        if (reduceMotion) {
            return;
        }

        // l'intro ne se joue qu'une fois
        if (introJouee) {
            createDefilement(hero, el, mobile);
            return;
        }

        const intro = createIntro(el, mobile);
        bloquerDefilement(true);

        intro.eventCallback("onComplete", () => {
            introJouee = true;
            bloquerDefilement(false);
            context.add(() => createDefilement(hero, el, mobile));
        });

        document.fonts.ready.then(() => intro.play());

        // si on change de taille d'écran pendant l'intro
        return () => bloquerDefilement(false);
    });
}
