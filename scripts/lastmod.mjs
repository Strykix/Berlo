// Dates de dernière modification du plan du site (sitemap.xml), tirées de l'historique git.
// Lancé automatiquement avant chaque build (script « prebuild » de package.json).
// Sans historique git complet (envoi en ligne de commande, clone partiel sur Vercel),
// le fichier commité src/lib/lastmod.json est gardé tel quel : jamais de date inventée.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const OUT = "src/lib/lastmod.json";
// Pour chaque adresse : les fichiers qui déterminent son contenu.
const sources = {
  "/": ["src/app/(accueil)/page.tsx", "src/components", "src/lib/site.ts", "src/lib/trades.ts", "src/lib/metiers.ts"],
  "/services": ["src/app/(studio)/services/[slug]/page.tsx", "src/lib/site.ts", "src/lib/approfondir.ts"],
  "/sites": ["src/app/(clair)/sites/[slug]/page.tsx", "src/lib/metiers.ts"],
  "/creation-site-internet-douai": ["src/app/(studio)/creation-site-internet-douai/page.tsx"],
  "/loic-berger": ["src/app/(studio)/loic-berger/page.tsx", "src/lib/site.ts"],
  "/mentions-legales": ["src/app/(studio)/mentions-legales/page.tsx", "src/lib/site.ts"],
  "/politique-de-confidentialite": ["src/app/(studio)/politique-de-confidentialite/page.tsx", "src/lib/site.ts"],
  "/politique-cookies": ["src/app/(studio)/politique-cookies/page.tsx"],
};

const git = (args) => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
let usable = false;
try {
  usable = git(["rev-parse", "--is-shallow-repository"]) === "false";
} catch {
  usable = false;
}

const dates = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : {};
if (usable) {
  for (const [url, paths] of Object.entries(sources)) {
    const d = git(["log", "-1", "--format=%cI", "--", ...paths]);
    if (d) dates[url] = d;
  }
  writeFileSync(OUT, JSON.stringify(dates, null, 2) + "\n");
  console.log("lastmod : dates mises à jour depuis git");
} else {
  console.log("lastmod : historique git indisponible, dates commitées conservées");
}
