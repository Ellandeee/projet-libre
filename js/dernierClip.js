// Dernier clip (étape 10) : le curseur (ou le doigt) gomme le rouge et révèle le clip derrière

import { mm } from "./gsapSetup.js";

export function initDernierClip() {
    const section = document.querySelector(".dernier-clip");
    if (!section) {
        return;
    }

    const lien = section.querySelector(".clip-lien");
    const video = section.querySelector(".clip-video");
    const canvas = section.querySelector(".clip-gomme");
    const dessin = canvas.getContext("2d");

    let dernierPoint = null; // où était le curseur juste avant
    let debutClic = null;    // où on a appuyé sur la souris
    let debutDoigt = null;   // où on a posé le doigt
    let modeDoigt = "";      // "attente", "gomme" ou "defile"
    let minuteur = null;

    // peint tout le canvas en rouge et prépare la gomme
    function peindreEnRouge() {
        canvas.width = section.offsetWidth;
        canvas.height = section.offsetHeight;

        dessin.fillStyle = getComputedStyle(section).backgroundColor;
        dessin.fillRect(0, 0, canvas.width, canvas.height);

        // à partir d'ici, ce qu'on dessine efface le rouge
        dessin.globalCompositeOperation = "destination-out";
        dessin.lineWidth = Math.max(120, canvas.width * 0.16); // taille de la gomme
        dessin.lineCap = "round";
        dessin.lineJoin = "round";
    }

    // gomme entre l'ancienne position et la nouvelle
    // (souris = l'événement, téléphone = le doigt)
    function gommer(souris) {
        const cadre = canvas.getBoundingClientRect();
        const point = { x: souris.clientX - cadre.left, y: souris.clientY - cadre.top };
        const depart = dernierPoint || point;

        dessin.beginPath();
        dessin.moveTo(depart.x, depart.y);
        dessin.lineTo(point.x, point.y);
        dessin.stroke();

        dernierPoint = point;
    }

    // on lève la gomme : le prochain trait repart d'ailleurs
    function leverGomme() {
        dernierPoint = null;
    }

    // au début, et quand la section change de taille
    peindreEnRouge();
    new ResizeObserver(peindreEnRouge).observe(section);

    // souris
    section.addEventListener("mousemove", gommer);
    section.addEventListener("mouseleave", leverGomme);

    // doigt : un glissé rapide vers le haut ou le bas fait défiler la page,
    // mais si on reste appuyé ou si on part sur le côté, on gomme
    section.addEventListener("touchstart", (e) => {
        debutDoigt = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        modeDoigt = "attente";
        leverGomme();
        gommer(e.touches[0]); // un rond sous le doigt, pour montrer que ça s'efface

        clearTimeout(minuteur);
        minuteur = setTimeout(() => {
            modeDoigt = "gomme";
        }, 150);
    }, { passive: true });

    section.addEventListener("touchmove", (e) => {
        const doigt = e.touches[0];

        if (modeDoigt === "attente") {
            const ecartX = Math.abs(doigt.clientX - debutDoigt.x);
            const ecartY = Math.abs(doigt.clientY - debutDoigt.y);

            if (ecartX < 8 && ecartY < 8) {
                return; // le doigt tremble juste un peu
            }
            clearTimeout(minuteur);
            modeDoigt = ecartX > ecartY ? "gomme" : "defile";
        }

        if (modeDoigt === "defile") {
            return;
        }

        if (e.cancelable) {
            e.preventDefault(); // empêche la page de défiler pendant qu'on gomme
        }
        gommer(doigt);
    }, { passive: false });

    function leverDoigt() {
        clearTimeout(minuteur);
        leverGomme();
    }
    section.addEventListener("touchend", leverDoigt);
    section.addEventListener("touchcancel", leverDoigt);

    // si on gomme en gardant le bouton appuyé, ça ne doit pas ouvrir YouTube
    lien.addEventListener("mousedown", (e) => {
        debutClic = { x: e.clientX, y: e.clientY };
    });
    lien.addEventListener("click", (e) => {
        if (debutClic && Math.hypot(e.clientX - debutClic.x, e.clientY - debutClic.y) > 10) {
            e.preventDefault();
        }
        debutClic = null;
    });

    // pas de vidéo qui tourne si l'utilisateur a demandé moins d'animations
    mm.add("(prefers-reduced-motion: no-preference)", () => {

        // la vidéo ne tourne que quand la section est visible
        ScrollTrigger.create({
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            onToggle: (self) => {
                if (self.isActive) {
                    video.play().catch(() => {}); // pas grave si la vidéo ne se lance pas
                } else {
                    video.pause();
                }
            }
        });
    });
}
