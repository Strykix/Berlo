import type { MetadataRoute } from "next";
import { articles } from "@/lib/blog";
import { metiers } from "@/lib/metiers";
import { services, site } from "@/lib/site";
import lastmod from "@/lib/lastmod.json";

/** Date réelle de dernière modification (tirée de git par scripts/lastmod.mjs), ou aucune. */
const dated = (url: string, key: string): MetadataRoute.Sitemap[number] => {
  const d = (lastmod as Record<string, string>)[key];
  return d ? { url, lastModified: new Date(d) } : { url };
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    dated(site.url, "/"),
    ...services.map((s) => dated(`${site.url}/services/${s.slug}`, "/services")),
    ...metiers.map((m) => dated(`${site.url}/sites/${m.slug}`, "/sites")),
    { url: `${site.url}/blog`, lastModified: new Date(articles.map((a) => a.modifie).sort().at(-1)!) },
    ...articles.map((a) => ({ url: `${site.url}/blog/${a.slug}`, lastModified: new Date(a.modifie) })),
    dated(`${site.url}/creation-site-internet-douai`, "/creation-site-internet-douai"),
    dated(`${site.url}/loic-berger`, "/loic-berger"),
    dated(`${site.url}/mentions-legales`, "/mentions-legales"),
    dated(`${site.url}/politique-de-confidentialite`, "/politique-de-confidentialite"),
    dated(`${site.url}/politique-cookies`, "/politique-cookies"),
  ];
}
