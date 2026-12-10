// Copie les pages HTML présentes et les ressources publiques dans dist/ pour Netlify.
import { cpSync, rmSync, mkdirSync, readdirSync } from "node:fs";

const pages = readdirSync(".", { withFileTypes: true })
  .filter((entree) => entree.isFile() && entree.name.endsWith(".html"))
  .map((entree) => entree.name);
const publics = [...pages, "css", "js", "assets"];
rmSync("dist", { recursive: true, force: true });
mkdirSync("dist");
for (const chemin of publics) cpSync(chemin, `dist/${chemin}`, { recursive: true });
console.log(`dist/ prêt : ${publics.join(", ")}`);
