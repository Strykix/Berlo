import type { Metadata } from "next";
import Link from "next/link";
import Cadre from "@/components/clair/Cadre";
import JsonLd from "@/components/JsonLd";
import Objet from "@/components/Objet";
import { fonds, type Objet as Nom } from "@/lib/metiers";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const FOND = "#2459e6";

export const metadata: Metadata = pageMetadata({
  title: { absolute: `${site.founder}, fondateur de ${site.name} : sites 3D, SEO et GEO` },
  description: `${site.founder}, ingénieur et fondateur de ${site.name}. Six ans chez Accenture, puis des sites 3D construits autour du parcours de vos clients.`,
  path: "/loic-berger",
  image: { url: "/loic-berger-partage.jpg", alt: `${site.founder}, fondateur de ${site.name}` },
});

const parcours: { t: string; d: string; objet: Nom; alt: string }[] = [
  {
    t: "Six ans chez Accenture",
    d: "Un cabinet de conseil présent dans le monde entier. J'y\u00a0ai travaillé en avant-vente et en architecture, sur des projets numériques pour de grandes entreprises.",
    objet: "badge",
    alt: "Badge d'ingénieur au nom de Loïc Berger, avec son cordon",
  },
  {
    t: "Penser produit, partir de l'utilisateur",
    d: "J'y\u00a0ai appris une méthode : avant de construire quoi que ce soit, comprendre qui va s'en servir, où il bloque et ce qui le décide.",
    objet: "croquis",
    alt: "Carnet à spirale où trois écrans sont dessinés à la main : le client cherche, il hésite, il appelle",
  },
  {
    t: "La même méthode pour votre site",
    d: "Comment vos clients vous cherchent, sur Google ou auprès d'une IA, et ce qui les fait appeler : je construis votre site autour de ce parcours, puis je regarde chaque mois ce qui marche.",
    objet: "telephone",
    alt: "Téléphone qui affiche l'appel entrant d'un nouveau client",
  },
  {
    t: "Aujourd'hui",
    d: "J'évalue les réponses de modèles d'IA de pointe avec des grilles d'experts, je code mes propres logiciels en ligne, et je crée moi-\u2060même les animations et les vidéos\u00a03D.",
    objet: "touches",
    alt: "Deux touches de clavier, « 3 » et « D »",
  },
];

export default function LoicBerger() {
  const url = `${site.url}/loic-berger`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "ProfilePage", url, mainEntity: { "@id": `${site.url}/#loic` } },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: site.url },
          { "@type": "ListItem", position: 2, name: "À propos", item: url },
        ],
      },
    ],
  };
  return (
    <Cadre ton="nuit">
      <JsonLd data={ld} />
      <section className="cl-tete ap-tete" data-ton="nuit" data-haut={FOND} style={{ background: FOND }}>
        <div>
          <nav aria-label="Fil d'Ariane">
            <ol className="cl-fil"><li><Link href="/">Accueil</Link></li><li aria-current="page">À propos</li></ol>
          </nav>
          <h1>{site.founder}</h1>
          <p className="lead">
            Ingénieur, fondateur de {site.name}. Je crée des sites 3D pour les PME et les indépendants, et je fais en sorte qu&apos;on les trouve sur Google et dans les réponses des IA.
          </p>
          <div className="ap-liens">
            <Link href="/#contact" className="btn verre">Réserver un appel</Link>
            <a href={site.profiles.founderLinkedin} target="_blank" rel="noopener noreferrer" className="btn">Mon profil LinkedIn<span className="sr-only"> (nouvelle fenêtre)</span></a>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/loic-berger-detoure.webp"
          srcSet="/loic-berger-detoure-m.webp 640w, /loic-berger-detoure.webp 952w"
          sizes="(max-width: 760px) 90vw, 44vw"
          width={952}
          height={1205}
          alt={`${site.founder}, fondateur de ${site.name}`}
          decoding="async"
          fetchPriority="high"
        />
      </section>

      <section className="bl-deux" data-ton="clair" aria-label="Mon parcours">
        {parcours.map((p) => (
          <div key={p.t} style={{ background: fonds[p.objet].couleur }}>
            <h2>{p.t}</h2><p>{p.d}</p>
            <Objet nom={p.objet} alt={p.alt} sizes="(max-width: 760px) 100vw, 48vw" />
          </div>
        ))}
      </section>

      <section className="cl-appel" data-ton="nuit">
        <h2>Un seul interlocuteur, du premier appel au bilan de chaque mois.</h2>
        <Link href="/#contact" className="btn verre">Parlons de votre projet</Link>
      </section>
    </Cadre>
  );
}
