// Liste les marqueurs « À COMPLÉTER » qui restent dans le site, avec fichier et ligne.
// Usage : npm run verifier-marqueurs
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOTS = ["src", "public", "README.md", "finition/REGISTRE-TRAITEMENTS.md"];
const MARK = "[À COMPLÉTER";
const SKIP = new Set(["node_modules", ".next", ".git"]);

function* files(p) {
  if (!existsSync(p)) return;
  if (statSync(p).isDirectory()) {
    for (const name of readdirSync(p)) if (!SKIP.has(name)) yield* files(join(p, name));
  } else if (/\.(tsx?|mjs|js|json|md|txt|css)$/.test(p)) yield p;
}

let n = 0;
for (const root of ROOTS) {
  for (const f of files(root)) {
    readFileSync(f, "utf8")
      .split("\n")
      .forEach((line, i) => {
        if (!line.includes(MARK)) return;
        n++;
        console.log(`${f}:${i + 1}  ${line.trim().slice(0, 160)}`);
      });
  }
}
console.log(n ? `\n${n} marqueur(s) à compléter.` : "Aucun marqueur restant.");
