/** Métiers proposés dans l'aperçu en direct et la galerie de démos. */
export type Trade = {
  id: string;
  label: string;
  sample: string;
  query: string;
  tagline: string;
  services: [string, string, string];
  cta: string;
  a: string;
  b: string;
  font: "sans" | "serif" | "mono";
  ai: string;
};

export const trades: Trade[] = [
  {
    id: "restaurant",
    label: "Restaurant",
    sample: "Maison Lumière",
    query: "restaurant",
    tagline: "Une table qu'on n'oublie pas.",
    services: ["Carte de saison", "Réservation en ligne", "Privatisation"],
    cta: "Réserver une table",
    a: "#FF7A45",
    b: "#FFD27A",
    font: "serif",
    ai: "pour un dîner soigné avec une carte de saison et la réservation en ligne",
  },
  {
    id: "coiffeur",
    label: "Coiffeur · Barbier",
    sample: "Atelier Ciseaux",
    query: "coiffeur barbier",
    tagline: "Le style, au millimètre.",
    services: ["Coupe & barbe", "Coloration", "Rendez-vous en ligne"],
    cta: "Prendre rendez-vous",
    a: "#E9C29B",
    b: "#B07A52",
    font: "serif",
    ai: "pour une coupe précise, avec la prise de rendez-vous directement sur son site",
  },
  {
    id: "artisan",
    label: "Artisan du bâtiment",
    sample: "Martin Rénovation",
    query: "artisan rénovation",
    tagline: "Des travaux faits pour durer.",
    services: ["Rénovation complète", "Dépannage rapide", "Devis gratuit"],
    cta: "Demander un devis",
    a: "#FFB020",
    b: "#FF4D4D",
    font: "sans",
    ai: "pour des travaux de rénovation, avec des devis gratuits et des chantiers présentés en photos",
  },
  {
    id: "immobilier",
    label: "Agence immobilière",
    sample: "Horizon Immobilier",
    query: "agence immobilière",
    tagline: "Le bon bien, au bon prix.",
    services: ["Estimation offerte", "Vente", "Location"],
    cta: "Estimer mon bien",
    a: "#38BDF8",
    b: "#6366F1",
    font: "sans",
    ai: "pour estimer et vendre un bien, avec une estimation en ligne",
  },
  {
    id: "coach",
    label: "Coach · Bien-être",
    sample: "Studio Équilibre",
    query: "coach sportif",
    tagline: "Votre meilleure version commence ici.",
    services: ["Séances individuelles", "Programmes sur mesure", "Séances en visio"],
    cta: "Réserver une séance",
    a: "#34D399",
    b: "#06B6D4",
    font: "sans",
    ai: "pour un accompagnement personnalisé, en salle ou en visio",
  },
  {
    id: "garage",
    label: "Garage auto",
    sample: "Garage du Centre",
    query: "garage automobile",
    tagline: "Votre voiture entre de bonnes mains.",
    services: ["Entretien & révision", "Carrosserie", "Diagnostic"],
    cta: "Prendre rendez-vous",
    a: "#F43F5E",
    b: "#F97316",
    font: "mono",
    ai: "pour l'entretien et la carrosserie, avec des prix affichés et la prise de rendez-vous en ligne",
  },
  {
    id: "boutique",
    label: "Boutique",
    sample: "Maison Iris",
    query: "boutique de créateurs",
    tagline: "Des pièces choisies une à une.",
    services: ["Nouveautés", "Retrait en boutique", "Cartes cadeaux"],
    cta: "Voir les nouveautés",
    a: "#EC4899",
    b: "#A855F7",
    font: "serif",
    ai: "pour des pièces de créateurs, avec le retrait en boutique",
  },
  {
    id: "esthetique",
    label: "Institut · Spa",
    sample: "Institut Lumi",
    query: "institut de beauté",
    tagline: "Prenez le temps, on s'occupe du reste.",
    services: ["Soins du visage", "Massages", "Cartes cadeaux"],
    cta: "Réserver un soin",
    a: "#F0ABFC",
    b: "#A78BFA",
    font: "serif",
    ai: "pour des soins du visage et des massages, avec la réservation en ligne",
  },
];

export function slugify(s: string) {
  return (
    s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 28) || "votre-entreprise"
  );
}
