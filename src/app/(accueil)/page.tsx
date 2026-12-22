import type { Metadata } from "next";
import Contact from "@/components/Contact";
import JsonLd from "@/components/JsonLd";
import Scene from "@/components/accueil/Scene";
import Offre from "@/components/accueil/Offre";
import Deroule from "@/components/accueil/Deroule";
import { faq, site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: { absolute: `${site.name} · Création de sites 3D, SEO et GEO · ${site.founder}` },
  description:
    "Sites vitrines 3D sur mesure, référencement Google et IA, Google Ads et vidéos motion 3D pour PME et indépendants. Site livré en 7 à 14 jours.",
  path: "/",
});

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Home() {
  return (
    <>
      <JsonLd data={faqLd} />
      <Scene />
      <Offre />
      <Deroule />

      <section id="faq" className="ac-faq" data-ton="clair">
        <h2>On me demande souvent</h2>
        <div>
          {faq.map((f) => (
            <details key={f.q} name="questions">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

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
