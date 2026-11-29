/* ==========================================================================
   albums.js : données des cinq albums (partagées par la grille et la fiche)
   Les pochettes et les extraits viendront de l'API Spotify.
   Compléter les champs marqués TODO au fur et à mesure.
   ========================================================================== */

export const albums = [
    {
        id: "doo-wops-hooligans",
        titre: "Doo-Wops & Hooligans",
        annee: 2010,
        nbTitres: 10,
        duree: "35 min",
        sortie: "4 octobre 2010",
        label: "Atlantic"
    },
    {
        id: "unorthodox-jukebox",
        titre: "Unorthodox Jukebox",
        annee: 2012,
        nbTitres: 10
        // TODO : duree, sortie, label
    },
    {
        id: "24k-magic",
        titre: "24K Magic",
        annee: 2016,
        nbTitres: 9
        // TODO : duree, sortie, label
    },
    {
        id: "an-evening-with-silk-sonic",
        titre: "An Evening with Silk Sonic",
        annee: 2021,
        nbTitres: 9
        // TODO : duree, sortie, label
    },
    {
        id: "the-romantic",
        titre: "The Romantic",
        annee: 2026,
        nbTitres: 9
        // TODO : duree, sortie, label
    }
];

export function getAlbum(id) {
    return albums.find((album) => album.id === id);
}

export function getAlbumSuivant(id) {
    const index = albums.findIndex((album) => album.id === id);
    return albums[(index + 1) % albums.length];
}
