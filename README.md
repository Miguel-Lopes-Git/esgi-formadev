# FormaDev

Site e-commerce **fictif** de formations au développement, support du module « Automatisation et agents / workflows IA » (ESGI Reims, Bachelor 3, 2026-2027).

HTML, CSS et JavaScript sans framework ni étape de build.

## Lancer le site

Ouvrir `index.html` dans le navigateur, ou lancer un serveur local :

```bash
npx serve .
```

## Tests

```bash
npm install
npm test
```

Les tests (Vitest, dossier `tests/`) vérifient les fonctions de `js/utils.js` et la cohérence du catalogue. Ils tournent aussi :

- dans GitHub Actions, à chaque push sur `main` ou `develop` et à chaque pull request (`.github/workflows/tests.yml`) ;
- sur Netlify avant chaque déploiement : si un test échoue, rien n'est mis en ligne (`netlify.toml`).

## Déploiement Netlify

`netlify.toml` contient toute la configuration : commande `npm test && npm run build`, dossier publié `dist/`. Dans Netlify, il suffit d'importer le dépôt et de garder `main` comme branche de production.

Une mise en production consomme des crédits du plan gratuit, contrairement aux aperçus de pull request et aux déploiements de branche. Travailler sur `develop` et dans les PR ; fusionner dans `main` seulement pour une livraison.

## Structure

| Chemin | Rôle |
|---|---|
| `index.html` | Accueil : héro, catalogue filtrable, méthode, lettre d'information |
| `formation.html?id=…` | Page produit |
| `panier.html` | Formations sélectionnées, total TTC et retrait |
| `contact.html` | Formulaire nom, e-mail et message avec validation |
| `connexion.html` | Formulaire e-mail et mot de passe avec validation |
| `css/tokens.css` | Couleurs, polices et espacements du design system |
| `css/styles.css` | Composants et mise en page (mobile d'abord) |
| `js/data.js` | Catalogue de 9 formations |
| `js/utils.js` | Fonctions pures (filtre, tri, formats, e-mail), testables avec Node |
| `js/main.js` | Menu, panier (`localStorage`), notifications |
| `js/home.js`, `js/formation.js` | Logique propre à chaque page |
| `js/panier.js`, `js/formulaires.js` | Affichage du panier et validation accessible des formulaires |
| `tests/` | Tests Vitest |
| `scripts/build.mjs` | Copie les fichiers publics dans `dist/` |
| `.github/` | Tests GitHub Actions, modèles d'issue et de pull request |
| `automatisations/` | Exports des workflows n8n |

## Pages à créer pendant le cours

Les liens portant l'attribut `data-todo` affichent un message tant que la page n'existe pas. Après création de la page, remplacer `href="#" data-todo="x.html"` par `href="x.html"`.

Pages restant à créer : `a-propos.html`, `faq.html`, `mentions-legales.html`, `cgv.html`, `accessibilite.html`.

Le panier est déjà enregistré dans `localStorage`, sous la clé `formadev-panier` (liste d'identifiants de formations).

## Partie 1 : panier, contact et connexion

Les trois pages reprennent la charte graphique, l'en-tête, le menu mobile et le pied de page existants. Elles sont incluses dans `dist/` par `npm run build`.

- Depuis le catalogue ou une fiche formation, ajouter des formations puis ouvrir le panier : la liste, le total et le compteur sont mis à jour lors d'un retrait. La sélection est conservée après rechargement si le stockage du navigateur est disponible.
- Sur Contact, vérifier les champs obligatoires (nom, e-mail, message) et le format de l'adresse e-mail. Les erreurs sont affichées sous chaque champ et le premier champ invalide reçoit le focus.
- Sur Connexion, vérifier l'adresse e-mail et la présence du mot de passe. Le mot de passe n'est ni enregistré ni envoyé.

Les formulaires valident uniquement la saisie : aucun message n'est envoyé et aucune authentification réelle n'est effectuée. Un retour explicite apparaît après validation.

Les pages sont réparties sur trois branches indépendantes, créées depuis le même commit de départ de `develop` : `feature/panier`, `feature/contact` et `feature/connexion`. Chaque branche contient sa page et les adaptations communes nécessaires à la navigation et au build. Les styles communs aux nouvelles pages sont dans `css/pages.css`. Le build copie uniquement les pages HTML présentes sur la branche courante. Les liens vers les deux autres nouvelles pages seront disponibles une fois leurs PR intégrées. Aucun push, aucune fusion dans `develop` et aucun déploiement ne sont effectués localement. Les branches sont à publier pour passer par les PR et le workflow n8n, puis vérifier les trois pages sur Netlify.

## Travailler avec Git

Dépôt : <https://github.com/EricReflop/formadev>

- `main` : version de référence
- `develop` : branche de travail

Chaque étudiant travaille sur son **fork** (décocher « copier seulement la branche `main` »), puis active les issues et GitHub Actions dans son fork.

```bash
git clone https://github.com/<votre-compte>/formadev.git
cd formadev
git switch develop
git switch -c feature/ma-page
```

Une modification passe toujours par une branche, puis une pull request vers `develop`.

## Crédits

Polices Bricolage Grotesque et Archivo, sous licence SIL Open Font License.
