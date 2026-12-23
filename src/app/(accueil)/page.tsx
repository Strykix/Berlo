import type { Metadata } from "next";
import Contact from "@/components/Contact";
import JsonLd from "@/components/JsonLd";
import Scene from "@/components/accueil/Scene";
import Offre from "@/components/accueil/Offre";
import Metiers from "@/components/accueil/Metiers";
import Deroule from "@/components/accueil/Deroule";
import Faq, { faqLd } from "@/components/Faq";
import { faq, site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: { absolute: `${site.name} · Création de sites 3D, SEO et GEO · ${site.founder}` },
  description:
    "Sites vitrines et e-commerce en 3D, référencement Google et IA, Google Ads et vidéos motion 3D pour PME et indépendants. Site livré en 7 à 14 jours.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...faqLd(faq) }} />
      <Scene />
      <Offre />
      <Metiers />
      <Deroule />

      <Faq titre="On me demande souvent" questions={faq} />

      <section id="contact" className="ac-contact" data-ton="nuit">
        <div>
          <h2>Votre prochain client vous cherche déjà.</h2>
          <p>Un appel de 20 minutes, sans engagement, puis une démo dans votre métier et un prix écrit avant de commencer.</p>
        </div>
        <Contact />
      </section>
    </>
  );
}
