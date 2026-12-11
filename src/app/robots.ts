import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Aucun robot n'est bloqué, y compris ceux des assistants IA (recherche et entraînement) :
// choix par défaut pour être cité. Pour refuser l'entraînement seulement, ajouter une règle
// pour GPTBot, ClaudeBot, CCBot et Applebot-Extended (jamais pour leurs robots de recherche).
// Ne jamais ajouter /demos ici : leur « noindex » ne serait plus lu.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
