import type { ComponentType } from "react";
import ApparaitreDansChatgpt from "./apparaitre-dans-chatgpt";
import PrixSiteVitrine from "./prix-site-vitrine";
import Site3dRapideMobile from "./site-3d-rapide-mobile";

/** Le texte de chaque article, par adresse. Les fiches sont dans src/lib/blog.ts. */
export const textes: Record<string, ComponentType> = {
  "apparaitre-dans-chatgpt": ApparaitreDansChatgpt,
  "prix-site-vitrine": PrixSiteVitrine,
  "site-3d-rapide-mobile": Site3dRapideMobile,
};
