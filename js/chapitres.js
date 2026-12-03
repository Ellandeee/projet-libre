/* ==========================================================================
   chapitres.js : étapes 4 à 7 de l'accueil (rideau noir + trois chapitres)

   La scène d'accueil reste épinglée pendant ECRANS.chapitres écrans après
   le hero (gsapSetup.js). Ici, rien ne suit la molette en continu :
   chaque changement est déclenché à un endroit précis du défilement,
   puis l'animation se joue en entier.

   Fin du hero (0 %)  → la nuit tombe (nuit.js), puis le chapitre 1 entre
   33 % des chapitres → le chapitre 1 sort, le chapitre 2 entre
   66 % des chapitres → le chapitre 2 sort, le chapitre 3 entre
   En remontant, les mêmes points rejouent le passage dans l'autre sens.

   Animation « in » d'un chapitre : le fond change de couleur (noir → rouge
   → bleu), la photo se dévoile de bas en haut, le titre arrive lettre par
   lettre (d'un bloc en mobile), le mot script s'écrit, le texte monte ligne
   par ligne.
   Animation « out » : le titre et le texte remontent et disparaissent,
   le script s'efface, la photo se replie vers le haut.

   Ce qui suit la molette en temps réel, sur toute la partie chapitres :
   la barre de progression, et les deux bandeaux (en sens opposés).
   Si on ne défile pas, ils ne bougent pas.
   ========================================================================== */

import { CONDITIONS, ECRANS } from "./gsapSetup.js";
import { tomberLaNuit, leverLeJour } from "./nuit.js";

const COULEURS = ["--vinyle", "--rouge-costume", "--bleu-scene"];


/* ---- Petites aides ---- */
function estMobile() {
    return window.matchMedia(CONDITIONS.mobile).matches;
}

function animationsReduites() {
    return window.matchMedia(CONDITIONS.reduceMotion).matches;
}

function getCouleur(variable) {
    return getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
}

// 0 → 33 % : chapitre 1, 33 → 66 % : chapitre 2, 66 → 100 % : chapitre 3
function getNumeroChapitre(progression) {
    return Math.min(2, Math.floor(progression * 3));
}


/* ---- Bandeaux : ils avancent seulement quand on défile ---- */
function createBandeaux(section) {
    const [clair, rouille] = section.querySelectorAll(".bandeau");

    // une 2e copie du texte, collée à la 1re, pour ne jamais voir le bout du bandeau
    for (let bandeau of [clair, rouille]) {
        bandeau.append(bandeau.firstElementChild.cloneNode(true));
    }
    const textesClair = clair.querySelectorAll(".bandeau-texte");
    const textesRouille = rouille.querySelectorAll(".bandeau-texte");

    // avance = 0 au début des chapitres, 1 à la fin ; un léger retard adoucit le mouvement
    return {
        placer: (avance) => {
            gsap.to(textesClair, { xPercent: -100 * avance, duration: 0.4, ease: "power2.out", overwrite: true });
            gsap.to(textesRouille, { xPercent: -100 * (1 - avance), duration: 0.4, ease: "power2.out", overwrite: true });
        }
    };
}


/* ---- Animation « in » d'un chapitre ---- */
function createEntreeChapitre(chapitre, decoupe, mobile) {
    const titre = mobile ? chapitre.querySelector(".chapitre-nom") : decoupe.titre.chars;
    const entree = gsap.timeline({ defaults: { ease: "power3.out" } });

    entree
        .set(chapitre, { autoAlpha: 1 })
        .fromTo(chapitre.querySelector(".chapitre-photo"),
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "power3.inOut" }, 0)
        .fromTo(titre,
            { yPercent: 100, autoAlpha: 0 },
            { yPercent: 0, autoAlpha: 1, duration: 0.6, stagger: 0.04 }, 0.1)
        .fromTo(chapitre.querySelector(".chapitre-script"),
            { clipPath: "inset(0% 100% 0% 0%)", autoAlpha: 1 },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power1.inOut" }, 0.5)
        .fromTo(decoupe.texte.lines,
            { yPercent: 100 },
            { yPercent: 0, duration: 0.7, stagger: 0.1 }, 0.6);

    return entree;
}


/* ---- Animation « out » d'un chapitre ---- */
function createSortieChapitre(chapitre, decoupe, mobile) {
    const titre = mobile ? chapitre.querySelector(".chapitre-nom") : decoupe.titre.chars;
    const sortie = gsap.timeline({ defaults: { ease: "power2.in" } });

    sortie
        .to(titre, { yPercent: -100, autoAlpha: 0, duration: 0.4, stagger: 0.02 }, 0)
        .to(chapitre.querySelector(".chapitre-script"), { autoAlpha: 0, duration: 0.3 }, 0)
        .to(decoupe.texte.lines, { yPercent: -100, duration: 0.4, stagger: 0.05 }, 0)
        .to(chapitre.querySelector(".chapitre-photo"),
            { clipPath: "inset(0% 0% 100% 0%)", duration: 0.7, ease: "power3.inOut" }, 0)
        .set(chapitre, { autoAlpha: 0 });

    return sortie;
}


/* ---- Lancement ---- */
export function initChapitres() {
    const section = document.querySelector(".chapitres");
    if (!section) {
        return;
    }

    const chapitresScene = section.querySelector(".chapitres-scene");
    const chapitres = [...section.querySelectorAll(".chapitre")];
    const progression = section.querySelector(".progression");
    const avancement = section.querySelector(".progression-avancement");
    const numero = section.querySelector(".progression-numero");
    const bandeauxBloc = section.querySelector(".bandeaux");
    const bandeaux = createBandeaux(section);

    gsap.set(chapitres, { autoAlpha: 0 });

    // découpage en lettres / lignes (refait tout seul si la largeur change)
    let decoupes = [];
    document.fonts.ready.then(() => {
        decoupes = chapitres.map((chapitre) => ({
            titre: SplitText.create(chapitre.querySelector(".chapitre-nom"), { type: "chars" }),
            texte: SplitText.create(chapitre.querySelector(".chapitre-texte"), {
                type: "lines",
                mask: "lines",
                autoSplit: true
            })
        }));
    });

    let actuel = -1;        // chapitre affiché (-1 = aucun, on est encore sur le hero)
    let animation = null;   // animation en cours

    // si on défile vite, l'animation précédente se termine d'un coup avant la suivante
    function jouer(timeline) {
        if (animation) {
            animation.progress(1);
        }
        animation = timeline;
    }

    /* Passage d'un chapitre à l'autre (depuis = -1 : aucun chapitre avant) */
    function createPassage(depuis, vers) {
        const mobile = estMobile();
        const reduit = animationsReduites() || !decoupes[vers];
        const passage = gsap.timeline();

        if (depuis >= 0) {
            passage.add(reduit
                ? gsap.to(chapitres[depuis], { autoAlpha: 0, duration: 0.3 })
                : createSortieChapitre(chapitres[depuis], decoupes[depuis], mobile));
        }

        const entree = gsap.timeline()
            .to(chapitresScene, { backgroundColor: getCouleur(COULEURS[vers]), duration: 0.6, ease: "power1.inOut" }, 0)
            .call(() => {
                numero.textContent = vers + 1;
            }, null, 0)
            .add(reduit
                ? gsap.fromTo(chapitres[vers], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 })
                : createEntreeChapitre(chapitres[vers], decoupes[vers], mobile), 0);

        passage.add(entree, depuis >= 0 ? "-=0.2" : 0);
        return passage;
    }

    /* Fin du hero : la nuit tombe, puis le chapitre entre directement */
    function ouvrirChapitres(vers) {
        const ouverture = gsap.timeline();

        ouverture
            .add(tomberLaNuit())
            .set(section, { autoAlpha: 1 })
            .set(chapitresScene, { backgroundColor: getCouleur(COULEURS[0]) })
            .fromTo(progression, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 })
            .fromTo(bandeauxBloc, { yPercent: 100 }, { yPercent: 0, duration: 0.6, ease: "power3.out" }, "<")
            .add(createPassage(-1, vers), "<");

        actuel = vers;
        jouer(ouverture);
    }

    /* Retour vers le hero : les chapitres disparaissent, le rideau redescend */
    function fermerChapitres() {
        const fermeture = gsap.timeline();

        fermeture
            .to(section, { autoAlpha: 0, duration: 0.3 })
            .set(chapitres, { autoAlpha: 0 })
            .add(leverLeJour());

        actuel = -1;
        jouer(fermeture);
    }

    /* Barre de progression : suit le défilement en temps réel
       (verticale en ordi, horizontale en mobile) */
    function placerBarre(avance) {
        const mobile = estMobile();
        gsap.to(avancement, {
            scaleX: mobile ? avance : 1,
            scaleY: mobile ? 1 : avance,
            duration: 0.2,
            ease: "power1.out",
            overwrite: true
        });
    }

    /* Changement de chapitre à 33 % et 66 % */
    function montrerChapitre(vers) {
        if (actuel === -1 || vers === actuel) {
            return;
        }
        const depuis = actuel;
        actuel = vers;
        jouer(createPassage(depuis, vers));
    }

    // positions en pixels de défilement : juste après les écrans du hero
    ScrollTrigger.create({
        start: () => window.innerHeight * ECRANS.hero,
        end: () => window.innerHeight * (ECRANS.hero + ECRANS.chapitres),
        onEnter: (self) => ouvrirChapitres(getNumeroChapitre(self.progress)),
        onLeaveBack: () => fermerChapitres(),
        onUpdate: (self) => {
            montrerChapitre(getNumeroChapitre(self.progress));
            placerBarre(self.progress);
            bandeaux.placer(self.progress);
        }
    });
}
