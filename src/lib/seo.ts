import type { Metadata } from "next";
import { site } from "@/lib/site";

/** Image de partage commune (générée par src/app/opengraph-image.tsx). */
const shareImage = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name} · Votre site devient votre meilleur commercial` };

/**
 * Métadonnées complètes d'une page : titre, description, canonique propre, aperçu de partage
 * (Open Graph et X) avec image. Dans Next, un `openGraph` déclaré par une page remplace
 * entièrement celui du layout : chaque page passe donc par cette fonction.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  article,
}: {
  title: string | { absolute: string };
  description: string;
  path: string;
  /** Image de partage propre à la page (1200 × 630), sinon l'image commune. */
  image?: { url: string; alt: string };
  /** Pour un article : dates ISO, reprises par les aperçus de partage. */
  article?: { publie: string; modifie: string };
}): Metadata {
  const partage = image ? { ...image, width: 1200, height: 630 } : shareImage;
  const shareTitle = typeof title === "string" ? `${title} · ${site.name}` : title.absolute;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...(article ? { type: "article" as const, publishedTime: article.publie, modifiedTime: article.modifie, authors: [`${site.url}/loic-berger`] } : { type: "website" as const }),
      locale: site.locale,
      siteName: site.name,
      url: path,
      title: shareTitle,
      description,
      images: [partage],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [partage.url] },
  };
}
