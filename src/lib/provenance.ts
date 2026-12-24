import { CAMPAGNE_RE } from "./contact";

/**
 * Nom de la campagne publicitaire qui a amené le visiteur, lu dans l'adresse d'arrivée (utm_campaign).
 * Gardé en mémoire le temps de la visite : ni cookie, ni stockage dans le navigateur, et aucun identifiant de clic (gclid) n'est lu.
 * Chargé dès la première page (Effets.tsx), avant que le visiteur ne change de page. Si la page est rechargée en entier
 * vers le formulaire (nouvel onglet), le nom est repris dans l'adresse de la page de Berlo d'où il vient.
 */
function lire(adresse: string): string {
  try {
    const u = new URL(adresse), nom = (u.searchParams.get("utm_campaign") ?? "").toLowerCase();
    return u.origin === location.origin && CAMPAGNE_RE.test(nom) ? nom : "";
  } catch {
    return "";
  }
}

export const campagne = typeof window === "undefined" ? "" : lire(location.href) || lire(document.referrer);
