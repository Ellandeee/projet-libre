/* ==========================================================================
   ficheAlbum.js : page album.html
   Lit l'id de l'album dans l'adresse (album.html?id=…), charge l'album et
   ses titres depuis Deezer (JSONP), puis gère le lecteur d'extraits de 30 s.
   Lancé par main.js quand <html> a la classe « page-album ».
   ========================================================================== */

export function initFicheAlbum() {
    const $ = id => document.getElementById(id);
    const audio = new Audio();
    let titres = [];     // chaque titre : [nom, durée affichée, id Deezer]
    let index = -1;

    const minutes = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");

    // --- Appel Deezer (JSONP) ---
    function deezer(url, rappel) {
      const nom = "dz" + Date.now() + Math.floor(Math.random() * 1e6);
      const s = document.createElement("script");
      window[nom] = d => { rappel(d); s.remove(); delete window[nom]; };
      s.onerror = () => rappel(null);
      s.src = url + (url.includes("?") ? "&" : "?") + "output=jsonp&callback=" + nom;
      document.body.appendChild(s);
    }

    const descriptions = {
      665788: "Le premier album de Bruno Mars mélange pop, reggae et soul des années 50. Les ballades Just the Way You Are et Grenade, toutes deux numéro 1 aux États-Unis, côtoient des titres plus légers comme The Lazy Song.",
      6157080: "Pour son deuxième album, Bruno Mars se tourne vers le funk, le rock et la pop des années 80. Locked Out of Heaven et la ballade When I Was Your Man, deux numéros 1 aux États-Unis, en sont les moments forts.",
      14581500: "Un album court et très rythmé, inspiré du funk et du R&B des années 80 et 90. Le morceau-titre 24K Magic, That’s What I Like et Versace on the Floor en font un disque pensé pour danser.",
      298400782: "Le duo Silk Sonic, formé par Bruno Mars et Anderson .Paak, signe un hommage à la soul des années 70. Leave the Door Open, Skate et Smokin Out the Window font vivre ce son chaleureux et élégant.",
      927507111: "Dix ans après 24K Magic, Bruno Mars revient avec son quatrième album solo, sorti le 27 février 2026. Il y mêle pop rétro, groove et déclarations d’amour, autour de I Just Might, Risk It All et Dance With Me.",
      1111337932: "Dance With Me est le titre qui referme l’album The Romantic : une ballade douce, portée par une guitare entêtante, qui évoque un slow de fin de soirée.",
      978722961: "Lo Arriesgo Todo est la version en espagnol de Risk It All, chanson d’amour au son de mariachi tirée de l’album The Romantic.",
      893791002: "I Just Might ouvre le retour de Bruno Mars en 2026. Ce titre funk et disco aux accents des années 70 est devenu son 10e numéro 1 au Billboard Hot 100, un record pour un début direct à la première place."
    };

    function erreur(message) {
      $("titre").textContent = message;
      $("contenu").hidden = true;
    }

    const params = new URLSearchParams(location.search);
    const id = params.get("id");
    const idSuivant = params.get("suivant");

    $("back").onclick = e => { e.preventDefault(); history.back(); };

    if (!id) {
      erreur("Aucun album choisi (ajoute ?id=… à l’adresse)");
    } else {
      deezer("https://api.deezer.com/album/" + encodeURIComponent(id), album => {
        if (!album || album.error) return erreur("Album introuvable");
        deezer("https://api.deezer.com/album/" + encodeURIComponent(id) + "/tracks?limit=100", liste => {
          remplir(album, liste && liste.data ? liste.data : []);
        });
      });
    }

    function remplir(a, pistes) {
      document.title = a.title + " – " + a.artist.name;
      $("titre").textContent = a.title;
      $("tag").textContent = "Album, " + a.release_date.slice(0, 4);
      $("infos").textContent = a.artist.name + ", " + a.nb_tracks + " titres, " + Math.round(a.duration / 60) + " min";
      const date = new Date(a.release_date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
      $("sortie").textContent = "Sortie le " + date + (a.label ? " chez " + a.label : "");

      const texte = descriptions[id];
      $("description").textContent = texte || "";
      $("description").hidden = !texte;

      const img = document.createElement("img");
      img.src = a.cover_xl || a.cover_big;
      img.alt = "Pochette de l’album " + a.title;
      $("cover").appendChild(img);
      $("thumb").src = a.cover_small || a.cover_medium;

      $("spotify").href = "https://open.spotify.com/search/" + encodeURIComponent(a.title + " " + a.artist.name);

      titres = pistes.map(t => [t.title, minutes(t.duration), t.id]);
      titres.forEach(([nom, duree, tid], i) => {
        const li = document.createElement("li");
        li.innerHTML = '<button class="tr"><span class="n"></span><span></span><span></span></button>';
        const b = li.firstChild;
        b.children[1].textContent = nom;
        b.children[2].textContent = duree;
        b.onclick = () => jouer(i);
        $("list").appendChild(li);
      });

      $("contenu").hidden = false;
      afficher();
      // if (idSuivant) chargerSuivant(idSuivant);   (section album suivant pas encore codée)
    }


    // --- Lecture : l'extrait est demandé au clic (les liens expirent) ---
    function jouer(i) {
      index = i;
      $("pt").textContent = titres[i][0].split(" (")[0];
      afficher();
      deezer("https://api.deezer.com/track/" + titres[i][2], t => {
        if (index !== i) return;                       // l'utilisateur a changé de titre entre-temps
        if (!t || !t.preview) { $("pt").textContent += " (extrait introuvable)"; return; }
        audio.src = t.preview;
        audio.play();
      });
    }

    // --- Affichage : liste, bouton lecture, disque ---
    function afficher() {
      document.querySelectorAll(".tr").forEach((b, i) => {
        const actif = i === index;
        b.setAttribute("aria-current", actif);
        b.children[0].textContent = actif && !audio.paused ? "▶" : String(i + 1).padStart(2, "0");
      });
      $("pp").textContent = audio.paused ? "▶" : "❚❚";
      $("disc").classList.toggle("spin", !audio.paused);
    }

    audio.onplay = audio.onpause = afficher;
    audio.onended = () => jouer((index + 1) % titres.length);
    audio.ontimeupdate = () => {
      $("fill").style.width = (audio.currentTime / 30 * 100) + "%";
      $("cur").textContent = "0:" + String(Math.floor(audio.currentTime)).padStart(2, "0");
    };

    // --- Boutons du lecteur ---
    $("pp").onclick = () => index < 0 ? jouer(0) : (audio.paused ? audio.play() : audio.pause());
    $("prev").onclick = () => jouer((index + titres.length - 1) % titres.length);
    $("nxt").onclick = () => jouer((index + 1) % titres.length);
    $("mute").onclick = () => { audio.muted = !audio.muted; $("mute").textContent = audio.muted ? "🔇" : "🔊"; };
}
