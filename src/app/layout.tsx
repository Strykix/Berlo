import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site, services, legal, prices } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import Effets from "@/components/verre/Effets";

// Aperçus Vercel (VERCEL_ENV = preview) : jamais indexés. Absente (local, autre hébergeur) : production.
const isPreview = !!process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · Sites 3D, SEO, SEA, GEO et vidéo motion 3D`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  // Pas de canonique ici : chaque page déclare la sienne (src/lib/seo.ts), sinon elle hériterait de « / ».
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: `${site.name} · Votre site devient votre meilleur commercial`,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  ...(isPreview ? { robots: { index: false, follow: false } } : {}),
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      // Entreprise de services, basée à Somain, qui travaille aussi à distance en France et aux États-Unis.
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${site.url}/#studio`,
      name: site.name,
      url: site.url,
      legalName: `${legal.person} (EI)`,
      knowsLanguage: ["fr", "en"],
      vatID: legal.vatNumber,
      address: {
        "@type": "PostalAddress",
        streetAddress: legal.postal.street,
        postalCode: legal.postal.postalCode,
        addressLocality: legal.postal.locality,
        addressCountry: legal.postal.country,
      },
      logo: `${site.url}/apple-icon`,
      image: `${site.url}/opengraph-image`,
      priceRange: `À partir de ${prices.site} €`,
      description: site.description,
      slogan: "Votre site devient votre meilleur commercial.",
      areaServed: [
        { "@type": "Country", name: "France" },
        { "@type": "Country", name: "United States" },
      ],
      founder: { "@id": `${site.url}/#loic` },
      knowsAbout: [
        "Création de site web",
        "Site web 3D",
        "Référencement naturel (SEO)",
        "Google Ads (SEA)",
        "Generative Engine Optimization (GEO)",
        "Vidéo motion 3D",
        "Motion design",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, url: `${site.url}/services/${s.slug}` },
        })),
      },
      email: site.contact.email,
      telephone: site.contact.phone,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: site.contact.email,
        telephone: site.contact.phone,
        areaServed: ["FR", "US"],
        availableLanguage: ["fr", "en"],
      },
      // Profils de l'entreprise elle-même (le profil LinkedIn personnel est relié au fondateur ci-dessus).
      sameAs: [site.profiles.linkedin, ...site.profiles.studioOther],
    },
    {
      // Le fondateur, présenté dans la section « Qui est derrière » de l'accueil : relie les recherches
      // sur son nom au site, à Berlo et à ses profils publics.
      "@type": "Person",
      "@id": `${site.url}/#loic`,
      name: site.founder,
      url: `${site.url}/loic-berger`,
      image: `${site.url}/loic-berger.jpg`,
      jobTitle: `Fondateur de ${site.name}`,
      worksFor: { "@id": `${site.url}/#studio` },
      knowsLanguage: ["fr", "en"],
      sameAs: [site.profiles.founderLinkedin, site.profiles.founderX, ...site.profiles.founderOther],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "fr-FR",
      publisher: { "@id": `${site.url}/#studio` },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <JsonLd data={jsonLd} />
        {/* Sans JavaScript, les blocs à apparition progressive restent visibles et la barre du haut garde un fond sombre. */}
        <noscript>
          <style>{".reveal{opacity:1;transform:none;filter:none}.nb .nb-fond{background:#17171a}[data-ton] > .nb{--nb-encre:#fff!important}"}</style>
        </noscript>
        <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] btn btn-primary">
          Aller au contenu
        </a>
        {children}
        <Effets />
      </body>
    </html>
  );
}
