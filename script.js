const carte = document.getElementById("carte");
const fond = document.getElementById("fond");
const conteneurPoints = document.getElementById("points");
const infobulle = document.getElementById("infobulle");
const btnPlacement = document.getElementById("btn-placement");
const coords = document.getElementById("coords");

// Si la carte de fond est absente, on garde un fond de remplacement
fond.addEventListener("error", () => {
  fond.style.display = "none";
  carte.classList.add("sans-image");
});

// "Robe Fortune Teller" -> "robe-fortune-teller"
function slug(texte) {
  return texte
    .toLowerCase()
    .replace(/œ/g, "oe")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function contenuInfobulle(lieu) {
  let html = `<h2>${lieu.nom}</h2>`;
  if (lieu.energie || lieu.temps) {
    html += `<p class="infos">`;
    if (lieu.energie) html += `⚡ ${lieu.energie} `;
    if (lieu.temps) html += `⏱ ${lieu.temps}`;
    html += `</p>`;
  }
  if (lieu.objets.length === 0) {
    return html + `<p class="infos">(liste à compléter)</p>`;
  }
  html += `<ul>`;
  for (const objet of lieu.objets) {
    // Un objet est soit un simple texte (Halloween), soit { nom, image } (Noël)
    const nom = typeof objet === "string" ? objet : objet.nom;
    const image = typeof objet === "string" ? `images/items/${slug(nom)}.png` : objet.image;
    html += `<li>
      <img src="${image}" alt="${nom}" onerror="this.parentElement.classList.add('sans-image'); this.remove()">
      <span>${nom}</span>
    </li>`;
  }
  return html + `</ul>`;
}

// Délai avant de cacher l'infobulle, pour pouvoir passer du point à l'infobulle
let minuteur;

function afficher(lieu, point) {
  clearTimeout(minuteur);
  infobulle.innerHTML = contenuInfobulle(lieu);
  infobulle.hidden = false;

  const c = carte.getBoundingClientRect();
  const p = point.getBoundingClientRect();
  const t = infobulle.getBoundingClientRect();

  // À droite du point, sinon à gauche s'il n'y a pas la place
  let left = p.left - c.left + p.width + 4;
  if (left + t.width > c.width) left = p.left - c.left - t.width - 4;
  left = Math.max(0, left);

  // Centrée verticalement sur le point, sans sortir de la carte
  let top = p.top - c.top + p.height / 2 - t.height / 2;
  top = Math.max(0, Math.min(top, c.height - t.height));

  infobulle.style.left = left + "px";
  infobulle.style.top = top + "px";
}

function masquer() {
  clearTimeout(minuteur);
  minuteur = setTimeout(() => { infobulle.hidden = true; }, 250);
}

// L'infobulle reste ouverte tant que la souris est dessus
infobulle.addEventListener("mouseenter", () => clearTimeout(minuteur));
infobulle.addEventListener("mouseleave", masquer);

// Création des points
for (const lieu of lieux) {
  const point = document.createElement("button");
  point.className = "point";
  point.type = "button";
  point.style.left = lieu.x + "%";
  point.style.top = lieu.y + "%";
  point.setAttribute("aria-label", lieu.nom);

  point.addEventListener("mouseenter", () => afficher(lieu, point));
  point.addEventListener("focus", () => afficher(lieu, point));
  point.addEventListener("click", () => afficher(lieu, point));
  point.addEventListener("mouseleave", masquer);
  point.addEventListener("blur", masquer);

  conteneurPoints.appendChild(point);
}

// Mode placement : cliquer sur la carte affiche les coordonnées x / y
let modePlacement = false;
if (new URLSearchParams(location.search).has("placement")) btnPlacement.hidden = false;

btnPlacement.addEventListener("click", () => {
  modePlacement = !modePlacement;
  btnPlacement.textContent = "Mode placement : " + (modePlacement ? "ON" : "OFF");
  coords.textContent = modePlacement ? "Clique sur la carte pour lire les coordonnées." : "";
});

carte.addEventListener("click", (e) => {
  if (!modePlacement) {
    // Cliquer dans le vide ferme l'infobulle (utile sur mobile)
    if (!e.target.classList.contains("point") && !e.target.closest("#infobulle")) {
      infobulle.hidden = true;
    }
    return;
  }
  const r = carte.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width * 100).toFixed(1);
  const y = ((e.clientY - r.top) / r.height * 100).toFixed(1);
  coords.textContent = `x: ${x}, y: ${y}`;
});
// ---- Paragraphe d'introduction : fermer / masquer définitivement ----
const intro = document.querySelector(".intro");
const btnRouvrir = document.getElementById("rouvrir-intro");
const CLE_INTRO = "eldarya-maps-intro-masquee";

function lireMasquage() {
  try { return localStorage.getItem(CLE_INTRO) === "1"; } catch { return false; }
}

function ecrireMasquage(masquer) {
  try {
    if (masquer) localStorage.setItem(CLE_INTRO, "1");
    else localStorage.removeItem(CLE_INTRO);
  } catch {}
}

// Au chargement : si le visiteur l'a déjà masqué, on ne l'affiche pas
if (lireMasquage()) {
  intro.hidden = true;
  btnRouvrir.hidden = false;
}

// × : ferme pour cette visite seulement
document.getElementById("fermer-intro").addEventListener("click", () => {
  intro.hidden = true;
});

// « Ne plus afficher » : ferme et mémorise
document.getElementById("masquer-intro").addEventListener("click", () => {
  ecrireMasquage(true);
  intro.hidden = true;
  btnRouvrir.hidden = false;
});

// ⓘ : réaffiche et annule la mémorisation
btnRouvrir.addEventListener("click", () => {
  ecrireMasquage(false);
  intro.hidden = false;
  btnRouvrir.hidden = true;
});

// ---- Recherche d'objets ----
const champ = document.getElementById("champ-recherche");
const liste = document.getElementById("liste-resultats");

// "Écharpe" -> "echarpe" : sans majuscules ni accents
function simplifier(texte) {
  return texte
    .toLowerCase()
    .replace(/œ/g, "oe")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// Un objet est soit un texte (Halloween), soit { nom, image } (Noël)
function infosObjet(objet) {
  const nom = typeof objet === "string" ? objet : objet.nom;
  const image = typeof objet === "string" ? `images/items/${slug(nom)}.png` : objet.image;
  return { nom, image };
}

// Une entrée par objet et par lieu
const indexObjets = [];
lieux.forEach((lieu, numero) => {
  for (const objet of lieu.objets) {
    const { nom, image } = infosObjet(objet);
    indexObjets.push({ nom, image, lieu: lieu.nom, numero, cle: simplifier(nom) });
  }
});

let trouves = [];
let actif = -1;

function chercher() {
  const mots = simplifier(champ.value.trim()).split(/\s+/).filter(Boolean);
  if (mots.length === 0) { liste.hidden = true; return; }

  trouves = indexObjets
    .filter(e => mots.every(m => e.cle.includes(m)))
    .sort((a, b) =>
      (b.cle.startsWith(mots[0]) - a.cle.startsWith(mots[0])) || a.nom.localeCompare(b.nom))
    .slice(0, 12);

  actif = -1;
  liste.innerHTML = "";

  if (trouves.length === 0) {
    liste.innerHTML = `<li class="aucun">Aucun objet trouvé</li>`;
  }
  for (const r of trouves) {
    const li = document.createElement("li");
    li.innerHTML = `<img src="${r.image}" alt="" onerror="this.style.display='none'">
      <span>${r.nom}<span class="lieu">📍 ${r.lieu}</span></span>`;
    li.addEventListener("click", () => choisir(r));
    liste.appendChild(li);
  }
  liste.hidden = false;
}

function choisir(r) {
  liste.hidden = true;
  champ.value = r.nom;

  // Ouvre l'infobulle du lieu (les points sont dans le même ordre que lieux)
  afficher(lieux[r.numero], conteneurPoints.children[r.numero]);

  // Entoure l'objet trouvé
  for (const li of infobulle.querySelectorAll("li")) {
    if (li.querySelector("span").textContent === r.nom) {
      li.classList.add("trouve");
      li.scrollIntoView({ block: "nearest" });
    }
  }
  carte.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

champ.addEventListener("input", chercher);
champ.addEventListener("focus", chercher);

// Clavier : flèches, Entrée, Échap
champ.addEventListener("keydown", (e) => {
  const lignes = liste.querySelectorAll("li:not(.aucun)");
  if (e.key === "ArrowDown") actif = Math.min(actif + 1, lignes.length - 1);
  else if (e.key === "ArrowUp") actif = Math.max(actif - 1, 0);
  else if (e.key === "Enter") {
    const r = trouves[actif >= 0 ? actif : 0];
    if (r) choisir(r);
    return;
  }
  else if (e.key === "Escape") { liste.hidden = true; return; }
  else return;

  e.preventDefault();
  lignes.forEach((li, i) => li.classList.toggle("actif", i === actif));
  lignes[actif]?.scrollIntoView({ block: "nearest" });
});

// Un clic ailleurs ferme la liste
document.addEventListener("click", (e) => {
  if (!e.target.closest("#recherche")) liste.hidden = true;
});