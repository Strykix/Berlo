import type { ComponentType } from "react";
import ApparaitreDansChatgpt from "./apparaitre-dans-chatgpt";
import CreerFicheGoogle from "./creer-fiche-google";
import EtreVisibleSurGoogle from "./etre-visible-sur-google";
import PrixSiteVitrine from "./prix-site-vitrine";
import Site3dRapideMobile from "./site-3d-rapide-mobile";

/** Le texte de chaque article, par adresse. Les fiches sont dans src/lib/blog.ts. */
export const textes: Record<string, ComponentType> = {
  "apparaitre-dans-chatgpt": ApparaitreDansChatgpt,
  "creer-fiche-google": CreerFicheGoogle,
  "etre-visible-sur-google": EtreVisibleSurGoogle,
  "prix-site-vitrine": PrixSiteVitrine,
  "site-3d-rapide-mobile": Site3dRapideMobile,
};
