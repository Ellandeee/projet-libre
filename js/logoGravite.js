/* ==========================================================================
   logoGravite.js : les lettres du titre sont attirées par le curseur

   Optimisé pour un grand SVG :
   - les points de chaque lettre sont lus une seule fois, au chargement ;
   - rien n'est recalculé quand la souris et la force ne bougent plus ;
   - une lettre loin du curseur n'est pas redessinée ;
   - l'ombre rouille est une copie des lettres (<use>) et pas un filtre SVG,
     qui devait être recalculé sur tout le logo à chaque image.
   ========================================================================== */

// Réglages (en unités du viewBox, le logo fait 120 de large)
const RAYON = 22;           // zone d'influence autour du curseur
const ATTRACTION = 0.55;    // part du chemin parcouru vers le curseur (0 à 1)
const LISSAGE = 0.15;       // retard du curseur lissé (plus petit = plus lent)
const PORTEE = RAYON * 4;   // au-delà, le déplacement est invisible

const COEF = -1 / (2 * RAYON * RAYON);


/* ---- Lit l'attribut d une seule fois : types de commandes + points ----
   H et V sont convertis en L pour pouvoir déplacer chaque point. */
function lirePath(d) {
    const morceaux = d.match(/[MLHVCZ]|-?\d*\.?\d+(?:e-?\d+)?/g);
    const types = [];
    const nbPoints = [];
    const points = [];
    let x = 0;
    let y = 0;
    let i = 0;

    while (i < morceaux.length) {
        const lettre = morceaux[i];
        i++;

        if (lettre === "Z") {
            types.push("Z");
            nbPoints.push(0);
            continue;
        }

        if (lettre === "H") {
            x = parseFloat(morceaux[i++]);
            types.push("L");
            nbPoints.push(1);
            points.push(x, y);
            continue;
        }

        if (lettre === "V") {
            y = parseFloat(morceaux[i++]);
            types.push("L");
            nbPoints.push(1);
            points.push(x, y);
            continue;
        }

        // M, L (1 point) ou C (3 points)
        const nb = lettre === "C" ? 3 : 1;
        for (let p = 0; p < nb; p++) {
            x = parseFloat(morceaux[i++]);
            y = parseFloat(morceaux[i++]);
            points.push(x, y);
        }
        types.push(lettre);
        nbPoints.push(nb);
    }

    // boîte englobante de la lettre, pour savoir si le curseur est assez proche
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (let p = 0; p < points.length; p += 2) {
        minX = Math.min(minX, points[p]);
        maxX = Math.max(maxX, points[p]);
        minY = Math.min(minY, points[p + 1]);
        maxY = Math.max(maxY, points[p + 1]);
    }

    return {
        types: types,
        nbPoints: nbPoints,
        points: new Float32Array(points),
        boite: { minX, minY, maxX, maxY }
    };
}


/* ---- Distance entre le curseur et la boîte d'une lettre ---- */
function getDistanceBoite(boite, x, y) {
    const dx = Math.max(boite.minX - x, 0, x - boite.maxX);
    const dy = Math.max(boite.minY - y, 0, y - boite.maxY);
    return Math.hypot(dx, dy);
}


/* ---- Arrondi à 2 décimales (bien plus rapide que toFixed) ---- */
function arrondir(valeur) {
    return Math.round(valeur * 100) / 100;
}


/* ---- Reconstruit le d en attirant chaque point vers le curseur ---- */
function deformerPath(forme, curseurX, curseurY, force) {
    const { types, nbPoints, points } = forme;
    const intensite = force * ATTRACTION;
    let d = "";
    let i = 0;

    for (let c = 0; c < types.length; c++) {
        d += types[c];
        for (let p = 0; p < nbPoints[c]; p++) {
            const px = points[i];
            const py = points[i + 1];
            i += 2;

            const dx = curseurX - px;
            const dy = curseurY - py;
            // plus le point est proche du curseur, plus il est attiré (courbe en cloche)
            const attraction = intensite * Math.exp((dx * dx + dy * dy) * COEF);
            d += arrondir(px + dx * attraction) + " " + arrondir(py + dy * attraction) + " ";
        }
    }
    return d;
}


/* ---- Lancement ---- */
export function initLogoGravite(selecteurZone, selecteurSvg) {
    const zone = document.querySelector(selecteurZone);
    const svg = document.querySelector(selecteurSvg);
    if (!zone || !svg) {
        return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const lettres = [];
    for (let path of svg.querySelectorAll(".logo-lettre")) {
        const original = path.getAttribute("d");
        lettres.push({
            element: path,
            original: original,
            forme: lirePath(original),
            deformee: false
        });
    }

    const pointeur = { x: 0, y: 0, aBouge: false };   // position écran de la souris
    const cible = { x: 60, y: 30 };                    // même position, en unités du SVG
    const curseur = { x: 60, y: 30 };                  // position lissée
    const etat = { force: 0 };
    let derniereForce = 0;
    let actif = false;

    // coordonnées écran -> coordonnées du viewBox (une seule lecture par image)
    function mettreAJourCible() {
        const matrice = svg.getScreenCTM();
        if (!matrice) {
            return;
        }
        const point = new DOMPoint(pointeur.x, pointeur.y).matrixTransform(matrice.inverse());
        cible.x = point.x;
        cible.y = point.y;
    }

    function animer() {
        if (pointeur.aBouge) {
            mettreAJourCible();
            pointeur.aBouge = false;
        }

        const ecartX = cible.x - curseur.x;
        const ecartY = cible.y - curseur.y;
        curseur.x += ecartX * LISSAGE;
        curseur.y += ecartY * LISSAGE;

        // rien n'a bougé depuis la dernière image : on ne redessine pas
        const curseurImmobile = Math.abs(ecartX) + Math.abs(ecartY) < 0.01;
        if (curseurImmobile && etat.force === derniereForce) {
            if (etat.force === 0) {
                arreter();
            }
            return;
        }
        derniereForce = etat.force;

        for (let lettre of lettres) {
            const proche = getDistanceBoite(lettre.forme.boite, curseur.x, curseur.y) < PORTEE;

            if (proche && Math.abs(etat.force) > 0.001) {
                lettre.element.setAttribute("d", deformerPath(lettre.forme, curseur.x, curseur.y, etat.force));
                lettre.deformee = true;
            } else if (lettre.deformee) {
                // la lettre revient à sa forme d'origine, une seule fois
                lettre.element.setAttribute("d", lettre.original);
                lettre.deformee = false;
            }
        }
    }

    // le calcul ne tourne que pendant l'effet, pas en permanence
    function demarrer() {
        if (!actif) {
            gsap.ticker.add(animer);
            actif = true;
        }
    }

    function arreter() {
        gsap.ticker.remove(animer);
        actif = false;
    }

    zone.addEventListener("pointerenter", (evenement) => {
        pointeur.x = evenement.clientX;
        pointeur.y = evenement.clientY;
        mettreAJourCible();
        curseur.x = cible.x;
        curseur.y = cible.y;
        gsap.to(etat, { force: 1, duration: 0.5, ease: "power2.out", overwrite: true });
        demarrer();
    });

    zone.addEventListener("pointermove", (evenement) => {
        pointeur.x = evenement.clientX;
        pointeur.y = evenement.clientY;
        pointeur.aBouge = true;
    });

    zone.addEventListener("pointerleave", () => {
        // retour façon gelée qui se remet en place
        gsap.to(etat, { force: 0, duration: 1.4, ease: "elastic.out(1, 0.3)", overwrite: true });
        demarrer();
    });
}
