/* Comportements communs : menu, panier, notifications, pages à créer. */
(function () {
  const CLE_PANIER = "formadev-panier";
  const { FORMATIONS } = window.CATALOGUE;

  function chargerPanier() {
    try {
      const valeur = JSON.parse(localStorage.getItem(CLE_PANIER));
      return Array.isArray(valeur)
        ? [...new Set(valeur)].filter((id) => FORMATIONS.some((f) => f.id === id))
        : [];
    } catch { return []; }
  }

  let memoire = chargerPanier();
  const lirePanier = () => [...memoire];

  function ecrirePanier(panier) {
    memoire = panier;
    try { localStorage.setItem(CLE_PANIER, JSON.stringify(panier)); } catch { /* stockage indisponible */ }
    window.dispatchEvent(new Event("panier:change"));
  }

  let minuteur;
  function notifier(message) {
    const zone = document.querySelector(".toast");
    zone.textContent = message;
    zone.classList.add("is-visible");
    clearTimeout(minuteur);
    minuteur = setTimeout(() => zone.classList.remove("is-visible"), 4000);
  }

  function majCompteur() {
    const n = lirePanier().length;
    document.querySelectorAll("[data-cart-count]").forEach((el) => (el.textContent = n));
  }

  function ajouterAuPanier(id) {
    const formation = FORMATIONS.find((f) => f.id === id);
    if (!formation) return;
    const panier = lirePanier();
    if (panier.includes(id)) return notifier("Cette formation est déjà dans votre panier.");
    ecrirePanier([...panier, id]);
    notifier(`« ${formation.titre} » ajoutée au panier.`);
  }

  function retirerDuPanier(id) {
    ecrirePanier(lirePanier().filter((element) => element !== id));
    notifier("Formation retirée du panier.");
  }

  window.Panier = { lire: lirePanier, retirer: retirerDuPanier };

  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  function fermerMenu() {
    nav.classList.remove("is-open");
    menu.setAttribute("aria-expanded", "false");
  }
  menu.addEventListener("click", () => {
    const ouvert = nav.classList.toggle("is-open");
    menu.setAttribute("aria-expanded", String(ouvert));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { fermerMenu(); menu.focus(); }
  });

  document.addEventListener("click", (e) => {
    const ajout = e.target.closest("[data-add]");
    if (ajout) ajouterAuPanier(ajout.dataset.add);

    const aCreer = e.target.closest("[data-todo]");
    if (aCreer) {
      e.preventDefault();
      notifier(`Page « ${aCreer.dataset.todo} » : à créer pendant le cours.`);
    }
    if (e.target.closest(".nav a")) fermerMenu();
  });

  window.addEventListener("panier:change", majCompteur);
  window.addEventListener("storage", (e) => {
    if (e.key !== CLE_PANIER && e.key !== null) return;
    memoire = chargerPanier();
    window.dispatchEvent(new Event("panier:change"));
  });
  majCompteur();
})();
