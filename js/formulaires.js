/* Validation locale : aucun envoi réseau ni stockage des informations saisies. */
(function () {
  document.querySelectorAll("[data-validation]").forEach((formulaire) => {
    const champs = [...formulaire.querySelectorAll("[required]")];
    const statut = formulaire.querySelector("[data-form-status]");

    function valider(champ) {
      let erreur = "";
      if (!champ.value.trim()) {
        erreur = champ.dataset.errorRequired;
      } else if (champ.type === "email" && (!window.Utils.emailValide(champ.value) || champ.validity.typeMismatch)) {
        erreur = "Saisissez une adresse e-mail valide, par exemple prenom@domaine.fr.";
      } else if (champ.validity.tooLong) {
        erreur = `Limitez ce champ à ${champ.maxLength} caractères.`;
      }
      document.getElementById(`${champ.id}-erreur`).textContent = erreur;
      champ.setAttribute("aria-invalid", String(Boolean(erreur)));
      return !erreur;
    }

    champs.forEach((champ) => {
      champ.addEventListener("blur", () => valider(champ));
      champ.addEventListener("input", () => {
        statut.textContent = "";
        if (champ.hasAttribute("aria-invalid")) valider(champ);
      });
    });

    formulaire.addEventListener("submit", (e) => {
      e.preventDefault();
      const invalides = champs.filter((champ) => !valider(champ));
      statut.className = `form-msg ${invalides.length ? "is-error" : "is-ok"}`;
      statut.textContent = invalides.length
        ? "Vérifiez les champs signalés avant de continuer."
        : formulaire.dataset.success;
      if (invalides.length) invalides[0].focus();
      else formulaire.querySelectorAll('[type="password"]').forEach((champ) => { champ.value = ""; });
    });

    formulaire.querySelector('[type="submit"]').disabled = false;
  });
})();
