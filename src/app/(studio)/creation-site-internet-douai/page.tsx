import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { legal, prices, site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

const chemin = "/creation-site-internet-douai";
const euros = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, "\u00a0") + "\u00a0€";

export const metadata: Metadata = pageMetadata({
  title: "Création de site internet à Douai et dans le Douaisis",
  description: `Création de site internet pour les artisans, commerces et PME de Douai, Somain et du Douaisis. Site sur mesure dès ${euros(prices.site)}, livré en 7 à 14 jours.`,
  path: chemin,
});

const points = [
  { t: "Un indépendant installé à Somain", d: `Berlo est basé à ${legal.postal.locality}, dans l'arrondissement de Douai. Vous parlez directement à la personne qui dessine, écrit et code votre site, du premier appel au bilan de chaque mois.` },
  { t: "Être trouvé dans le Douaisis", d: "Un client de Sin-le-Noble, d'Aniche ou de Dechy ne tape pas toujours le nom de sa commune. Votre site précise votre métier, vos services et votre zone d'intervention, et votre fiche Google dit la même chose." },
  { t: "Montrer votre travail", d: "Un artisan montre ses chantiers, un institut ses soins, un commerce ses rayons. Vos photos passent avant les images de banque, et la 3D sert à mettre en scène ce que vous vendez." },
  { t: "Un prix écrit avant de commencer", d: `Un site vitrine démarre à ${euros(prices.site)}. Après un appel de 20 minutes, vous recevez un montant écrit, qui dépend du nombre de pages et des fonctions. Le nom de domaine est à votre nom.` },
];
const questions = [
  { q: "Combien coûte un site internet à Douai ?", a: `Chez Berlo, à partir de ${euros(prices.site)}, comme partout ailleurs en France. Le prix exact est annoncé par écrit après l'appel.` },
  { q: "Comment se passe le travail ensemble ?", a: "En visio, par téléphone et par message. Vous validez chaque étape, et le site est livré en 7 à 14 jours selon le nombre de pages et vos retours." },
  { q: "Mon site sera-t-il premier sur Google à Douai ?", a: "Personne ne peut le garantir. Je prépare des pages claires, une fiche Google soignée et un suivi mensuel, puis on regarde ce que montrent les chiffres de la Search Console." },
];

export default function Douai() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: "Création de site internet à Douai", serviceType: "Création de site internet", url: site.url + chemin, provider: { "@id": `${site.url}/#studio` }, areaServed: ["Douai", "Somain", "Sin-le-Noble", "Aniche", "Dechy"].map((name) => ({ "@type": "City", name })) },
      { "@type": "FAQPage", mainEntity: questions.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Accueil", item: site.url }, { "@type": "ListItem", position: 2, name: "Site internet à Douai", item: site.url + chemin }] },
    ],
  };
  const lien = "underline decoration-white/30 underline-offset-4 hover:text-white";
  const h2 = "text-[clamp(28px,4vw,44px)] font-semibold leading-tight tracking-[-0.04em]";
  return (
    <>
      <JsonLd data={ld} />
      <section className="pb-20 pt-36 sm:pt-44" data-orb="0.62,0.05,0.8,0.4,0.85,0.2">
        <div className="wrap">
          <h1 className="max-w-[900px] text-[clamp(40px,7vw,80px)] font-semibold leading-[0.98] tracking-[-0.045em]">Création de site internet à Douai et dans le Douaisis.</h1>
          <p className="mt-7 max-w-[680px] text-lg leading-relaxed text-muted">Des sites sur mesure pour les artisans, les commerces et les PME du coin, conçus à Somain par {site.founder}.</p>
          <Link href="/#contact" className="btn verre mt-9">Réserver un appel</Link>
        </div>
      </section>
      <section className="border-t border-white/10 py-20 sm:py-28" data-orb="-0.62,0.2,0.6,0.3,0.7,0.5">
        <div className="wrap">
          <h2 className={h2}>Ce que je fais pour une entreprise du Douaisis</h2>
          <div className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {points.map((p) => (
              <div key={p.t}>
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{p.t}</h3>
                <p className="mt-3 max-w-[540px] text-[17px] leading-relaxed text-muted">{p.d}</p>
              </div>
            ))}
          </div>
          <p className="mt-14 max-w-[680px] text-lg leading-relaxed text-muted">
            Voyez ce que je propose pour un <Link href="/sites/artisan" className={lien}>artisan</Link>, un <Link href="/sites/centre-de-beaute" className={lien}>centre de beauté</Link> ou une <Link href="/sites/e-commerce" className={lien}>boutique en ligne</Link>, et comment fonctionne le <Link href="/services/referencement-seo" className={lien}>référencement local</Link>.
          </p>
        </div>
      </section>
      <section className="border-t border-white/10 py-20 sm:py-28">
        <div className="wrap">
          <h2 className={h2}>Vos questions sur un site à Douai</h2>
          <div className="mt-10 max-w-[760px] space-y-9">
            {questions.map((f) => (
              <div key={f.q}>
                <h3 className="text-xl font-semibold tracking-tight">{f.q}</h3>
                <p className="mt-2 text-[17px] leading-relaxed text-muted">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
