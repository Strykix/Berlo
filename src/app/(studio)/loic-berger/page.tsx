import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: { absolute: `${site.founder}, fondateur de ${site.name} : sites 3D, SEO et GEO` },
  description: `${site.founder}, ingénieur et fondateur de ${site.name}. Six ans chez Accenture, une méthode venue du produit : partir du parcours de vos clients pour construire un site qui les fait appeler.`,
  path: "/loic-berger",
});

const parcours = [
  {
    t: "Six ans chez Accenture",
    d: "Accenture est un cabinet de conseil présent dans le monde entier. J'y ai passé six ans en avant-vente et en architecture, sur des projets numériques pour de grandes entreprises.",
  },
  {
    t: "Penser produit, partir de l'utilisateur",
    d: "J'y ai appris une méthode : avant de construire quoi que ce soit, comprendre qui va s'en servir, ce qu'il cherche, où il bloque et ce qui le décide. Chaque écran sert une étape de son parcours.",
  },
  {
    t: "La même méthode pour votre site",
    d: "Qui sont vos clients, comment ils vous cherchent sur Google ou auprès d'une IA, ce qui les fait appeler : je construis votre site autour de ce parcours, puis je regarde chaque mois ce qui marche.",
  },
  {
    t: "Aujourd'hui",
    d: "J'évalue les réponses de modèles d'IA de pointe avec des grilles d'experts, je conçois et je code mes propres logiciels en ligne, et je crée moi-même les animations et les vidéos 3D, du site jusqu'à vos réseaux.",
  },
];

export default function LoicBergerPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${site.url}/loic-berger`,
    mainEntity: { "@id": `${site.url}/#loic` },
  };
  return (
    <>
      <JsonLd data={ld} />
      <section className="relative pb-16 pt-32 sm:pt-40" data-orb="0.7,0.1,0.55,0.35,0.6,0.6">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[360px_1fr] lg:gap-16">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/loic-berger.webp"
            alt={`${site.founder}, fondateur de ${site.name}`}
            width={800}
            height={800}
            className="aspect-square w-full max-w-[320px] rounded-[28px] border border-white/15 object-cover lg:max-w-none"
          />
          <div>
            <h1 className="text-[clamp(40px,7vw,80px)] font-semibold leading-[0.98] tracking-[-0.045em]">{site.founder}</h1>
            <p className="mt-6 max-w-[620px] text-lg leading-relaxed text-muted">
              Ingénieur, fondateur de {site.name}. Je crée des sites 3D pour les PME et les indépendants, et je fais en sorte qu&apos;on les trouve sur Google et dans les réponses des IA.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.profiles.founderLinkedin} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Mon profil LinkedIn
              </a>
              <Link href="/#contact" className="btn btn-ghost">
                Réserver un appel
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 py-20 sm:py-28" data-orb="-0.6,0.2,0.5,0.4,0.5,0.9">
        <div className="wrap">
          <h2 className="text-[clamp(30px,4.4vw,50px)] font-semibold leading-[1.04] tracking-[-0.04em]">Mon parcours</h2>
          <div className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {parcours.map((p) => (
              <div key={p.t}>
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{p.t}</h3>
                <p className="mt-3 max-w-[520px] text-[17px] leading-relaxed text-muted">{p.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-10 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[560px] text-lg">Un seul interlocuteur, du premier appel au bilan de chaque mois.</p>
            <Link href="/#contact" className="btn btn-primary">
              Parlons de votre projet
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
