/* ==========================================================================
   ficheAlbum.js : page fiche album + carte B du Figma

   Lit l'album dans l'adresse (album.html?id=doo-wops-hooligans), remplit la
   page avec les données de albums.js (titre, infos, album suivant) et la
   liste des titres.

   CARTE B · Ouverture de la fiche
   Déclencheur : clic sur une tuile de la grille (accueil ou bibliothèque).
   Ce qui bouge : Flip.getState(pochette), on affiche la fiche, puis
   Flip.from(state, { duration: 0.7, ease: "power3.inOut", absolute: true }) :
   la pochette vole jusqu'à sa place. Ensuite le vinyle sort (xPercent
   0 → 50) et les titres arrivent en cascade (stagger 0,04).
   Retour à la bibliothèque : le même Flip à l'envers.
   Outils : Flip.

   Sélecteurs : #ficheTitre, .fiche__pochette, .fiche__vinyle, #pistes,
   #albumSuivant
   ========================================================================== */

import { getAlbum, getAlbumSuivant } from "./albums.js";

export function initFicheAlbum() {
    const titre = document.querySelector("#ficheTitre");
    if (!titre) return;

    const id = new URLSearchParams(window.location.search).get("id");
    const album = getAlbum(id);
    if (!album) return;

    const suivant = getAlbumSuivant(id);
    document.title = album.titre + " · Bruno Mars experience";
    titre.textContent = album.titre;
    // TODO : remplir pochette, infos, description, lien Spotify
    // TODO : remplir #albumSuivant avec `suivant`
    // TODO : créer un <li> par titre dans #pistes (API Spotify)
    // TODO : carte B (Flip + vinyle qui sort + titres en cascade)
}
