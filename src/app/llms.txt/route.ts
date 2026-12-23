import { articles } from "@/lib/blog";
import { metiers } from "@/lib/metiers";
import { services, site, faq, legal, prices } from "@/lib/site";

export const dynamic = "force-static";

// Zone et tarifs ont leur propre rubrique : les questions de la FAQ qui en parlent ne sont pas répétées ici.
const ZONE_QUESTION = "On peut travailler à distance ?";
const PRICE_QUESTION = "Combien ça coûte ?"; // couverte par la rubrique « Tarifs »

/** Résumé factuel du studio pour les assistants IA, au format llms.txt (faits vérifiés uniquement). */
export function GET() {
  const body = [
    `# ${site.name}`,
    "",
    `> Studio web de ${site.founder} : sites vitrines et boutiques en ligne 3D sur mesure, référencement Google (SEO), visibilité dans les assistants IA (GEO), campagnes Google Ads (SEA) et packs vidéo motion 3D pour les réseaux sociaux. Pour les PME et les indépendants, uniquement des professionnels.`,
    "",
    "## Fondateur",
    `${site.founder}, ingénieur, fondateur de ${site.name}. Six ans d'avant-vente et d'architecture chez Accenture, cabinet de conseil mondial, avec une méthode venue du produit : partir du parcours des utilisateurs. Conçoit et code ses propres SaaS, et crée lui-même les animations et vidéos 3D.`,
    `- Page : ${site.url}/loic-berger`,
    `- LinkedIn : ${site.profiles.founderLinkedin}`,
    `- X : ${site.profiles.founderX}`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.title}](${site.url}/services/${s.slug}) : ${s.metaDescription}`),
    "",
    "## Types de sites",
    ...metiers.map((m) => `- [${m.lien}](${site.url}/sites/${m.slug}) : ${m.metaDescription}`),
    "",
    "## Articles",
    ...articles.map((a) => `- [${a.titre}](${site.url}/blog/${a.slug}) : ${a.resume}`),
    "",
    "## Où",
    `Basé à ${legal.postal.locality}, près de Douai, dans les ${site.region}. Travaille à distance, en France et aux États-Unis, en visio, par téléphone et par message. Langues : français et anglais.`,
    `- [Création de site internet à Douai et dans le Douaisis](${site.url}/creation-site-internet-douai) : sites sur mesure pour les artisans, les commerces et les PME de Douai, Somain, Sin-le-Noble, Aniche et Dechy.`,
    "",
    "## Tarifs",
    `- Site vitrine 3D : à partir de ${String(prices.site).replace(/\B(?=(\d{3})+$)/g, " ")} €.`,
    `- Gestion du référencement (SEO) : à partir de ${prices.seoPerMonth} € par mois.`,
    "- Prix exact annoncé par écrit après un appel découverte de 20 minutes, selon le nombre de pages et les services choisis.",
    "",
    "## Méthode",
    "Appel découverte de 20 minutes, démo dans le métier du client, construction en 7 à 14 jours, mise en ligne et référencement, bilan chaque fin de mois.",
    "",
    "## Questions fréquentes",
    ...faq.filter((f) => f.q !== ZONE_QUESTION && f.q !== PRICE_QUESTION).map((f) => `- ${f.q} ${f.a}`),
    "",
    "## Contact",
    `- E-mail : ${site.contact.email}`,
    `- Téléphone : ${site.contact.phone}`,
    `- Formulaire : ${site.url}/#contact`,
    `- LinkedIn (${site.name}) : ${site.profiles.linkedin}`,
    `- LinkedIn (${site.founder}) : ${site.profiles.founderLinkedin}`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
