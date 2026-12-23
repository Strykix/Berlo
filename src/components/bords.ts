/**
 * Safari sur iPhone colore le haut et le bas de l'écran d'après l'élément fixe qui touche le bord, et ne relit pas un élément déjà vu.
 * Deux liserés de 6 px se relaient donc à chaque bord, à la couleur de la section qui s'y trouve (data-teinte pour les sections fixes, data-haut quand seul
 * le haut de l'écran est concerné). Sur les autres navigateurs, rien ne se passe.
 */
const SAFARI = typeof CSS !== "undefined" && CSS.supports("-webkit-touch-callout", "none");

let effaces = false;
/** Le temps d'une animation plein écran, plus de liserés : elle passe elle-même derrière les barres de Safari (verre/gl.ts). */
export const effacerBords = (oui: boolean) => { effaces = oui; bords(); };

export function bords() {
  const boite = SAFARI && document.querySelector(".bords");
  if (!boite) return;
  const zones = [...document.querySelectorAll<HTMLElement>("[data-teinte], [data-haut]")].map((e) => [e.getBoundingClientRect(), e.dataset.teinte, e.dataset.haut] as const);
  [3, innerHeight - 3].forEach((y, k) => {
    const paire = boite.children[k] as HTMLElement, z = zones.find(([r]) => r.top <= y && r.bottom > y), c = effaces ? "" : z?.[1] ?? (k ? "" : z?.[2]) ?? "";
    if ((paire.dataset.c ?? "") === c) return;
    const tour = paire.dataset.tour === "1" ? 0 : 1;
    Object.assign(paire.dataset, { c, tour: String(tour) });
    ([...paire.children] as HTMLElement[]).forEach((e, i) => { e.hidden = !c || i !== tour; e.style.backgroundColor = e.hidden ? "" : c; });
  });
}
