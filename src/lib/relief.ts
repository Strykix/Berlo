/**
 * Couleurs des petites scènes 3D de l'accueil (offre vidéo motion 3D).
 * Le rendu CSS (classes Tailwind) et le rendu WebGL des PC Windows (`components/relief-gl.ts`)
 * lisent les mêmes données : changer une couleur ici change les deux rendus.
 */

/** Faces du cube : rotation CSS de la face, dégradé « vers le bas à droite ». */
export const cubeFaces = [
  { axis: "Y", deg: 0, c: "from-[#7928ca] to-[#ff0080]", from: "#7928ca", to: "#ff0080", label: "LOGO" },
  { axis: "Y", deg: 90, c: "from-[#007cf0] to-[#00dfd8]", from: "#007cf0", to: "#00dfd8", label: "" },
  { axis: "Y", deg: 180, c: "from-[#ff4d4d] to-[#f9cb28]", from: "#ff4d4d", to: "#f9cb28", label: "" },
  { axis: "Y", deg: -90, c: "from-[#00dfd8] to-[#7928ca]", from: "#00dfd8", to: "#7928ca", label: "" },
  { axis: "X", deg: 90, c: "from-[#ff0080] to-[#f9cb28]", from: "#ff0080", to: "#f9cb28", label: "" },
  { axis: "X", deg: -90, c: "from-[#007cf0] to-[#7928ca]", from: "#007cf0", to: "#7928ca", label: "" },
] as const;

/** Cartes empilées du cadre 16:9, de l'avant vers l'arrière (dégradé à 135°). */
export const pileCards = [
  { from: "#ff4d4d", to: "#f9cb28" },
  { from: "#7928ca", to: "#ff0080" },
  { from: "#007cf0", to: "#00dfd8" },
] as const;

/** Formats de la carte « Packs vidéo motion 3D » (dégradé « vers le bas à droite »). */
export const formatTiles = [
  { r: "aspect-[9/16] w-[17%]", g: "from-[#7928ca] to-[#ff0080]", from: "#7928ca", to: "#ff0080", l: "9:16", d: 0 },
  { r: "aspect-square w-[26%]", g: "from-[#007cf0] to-[#00dfd8]", from: "#007cf0", to: "#00dfd8", l: "1:1", d: 0.4 },
  { r: "aspect-video w-[38%]", g: "from-[#ff4d4d] to-[#f9cb28]", from: "#ff4d4d", to: "#f9cb28", l: "16:9", d: 0.8 },
] as const;
