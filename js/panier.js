/* Panier : les mêmes identifiants que ceux ajoutés depuis le catalogue. */
(function () {
  const { FORMATIONS, CATEGORIES } = window.CATALOGUE;
  const { formaterPrix, formaterDuree } = window.Utils;
  const liste = document.querySelector("#panier-liste");
  const contenu = document.querySelector("#panier-contenu");
  const vide = document.querySelector("#panier-vide");
  const compteur = document.querySelector("#panier-resultats");
  const total = document.querySelector("#panier-total");

  function afficher() {
    const formations = window.Panier.lire().map((id) => FORMATIONS.find((f) => f.id === id));
    contenu.hidden = formations.length === 0;
    vide.hidden = formations.length !== 0;
    compteur.textContent = `${formations.length} formation${formations.length > 1 ? "s" : ""} dans votre panier`;
    total.textContent = formaterPrix(formations.reduce((somme, f) => somme + f.prix, 0));
    liste.replaceChildren();

    formations.forEach((f) => {
      const ligne = document.createElement("li");
      ligne.className = "cart-item";
      // Seul le catalogue local fournit les valeurs injectées dans cette structure.
      ligne.innerHTML = `
        <div class="cover cover--${f.couleur}" aria-hidden="true"></div>
        <div class="cart-item__details">
          <p class="cart-item__meta"></p>
          <h2><a href="formation.html?id=${f.id}"></a></h2>
          <p class="cart-item__duration"></p>
        </div>
        <div class="cart-item__actions">
          <span class="price"></span>
          <button class="btn btn--plain btn--sm" type="button">Retirer</button>
        </div>`;
      ligne.querySelector(".cover").textContent = f.sigle;
      ligne.querySelector(".cart-item__meta").textContent = CATEGORIES[f.categorie];
      ligne.querySelector("h2 a").textContent = f.titre;
      ligne.querySelector(".cart-item__duration").textContent = `${formaterDuree(f.heures)} · ${f.niveau}`;
      ligne.querySelector(".price").textContent = formaterPrix(f.prix);
      const retirer = ligne.querySelector("button");
      retirer.dataset.remove = f.id;
      retirer.setAttribute("aria-label", `Retirer ${f.titre} du panier`);
      liste.append(ligne);
    });
  }

  liste.addEventListener("click", (e) => {
    const bouton = e.target.closest("[data-remove]");
    if (!bouton) return;
    const position = [...liste.querySelectorAll("button")].indexOf(bouton);
    window.Panier.retirer(bouton.dataset.remove);
    const boutons = liste.querySelectorAll("button");
    (boutons[Math.min(position, boutons.length - 1)] || vide.querySelector("a")).focus();
  });

  window.addEventListener("panier:change", afficher);
  afficher();
})();
