import type { Metadata } from "next";
import Link from "next/link";
import Cadre from "@/components/clair/Cadre";
import JsonLd from "@/components/JsonLd";
import Objet from "@/components/Objet";
import { articles } from "@/lib/blog";
import { fonds } from "@/lib/metiers";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const description = "Prix d'un site, vitesse sur mobile, présence dans ChatGPT : ce que j'apprends en construisant des sites, avec mes mesures et mes sources.";

export const metadata: Metadata = pageMetadata({ title: "Blog : sites internet, Google et assistants IA", description, path: "/blog" });

export default function Blog() {
  const [une, ...suite] = articles;
  const ld = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `Le blog de ${site.name}`,
    description,
    url: `${site.url}/blog`,
    inLanguage: "fr-FR",
    publisher: { "@id": `${site.url}/#studio` },
    blogPost: articles.map((a) => ({ "@type": "BlogPosting", headline: a.titre, url: `${site.url}/blog/${a.slug}`, datePublished: a.publie, dateModified: a.modifie, author: { "@id": `${site.url}/#loic` } })),
  };
  return (
    <Cadre ton="clair">
      <JsonLd data={ld} />
      <section className="bl-titre" data-ton="clair" data-haut="#fff">
        <h1>Le blog</h1>
        <p>Ce que j&apos;apprends en construisant des sites, avec mes prix, mes mesures et mes sources.</p>
      </section>
      <Link href={`/blog/${une.slug}`} className="bl-une" data-ton={fonds[une.objet].ton} style={{ background: fonds[une.objet].couleur }}>
        <div><h2>{une.titre}</h2><p>{une.resume}</p></div>
        <Objet nom={une.objet} sizes="(max-width: 760px) 100vw, 56vw" tout_de_suite />
      </Link>
      <div className="bl-deux" data-ton="clair">
        {suite.map((a) => (
          <Link key={a.slug} href={`/blog/${a.slug}`} style={{ background: fonds[a.objet].couleur }}>
            <h2>{a.titre}</h2><p>{a.resume}</p>
            <Objet nom={a.objet} sizes="(max-width: 760px) 100vw, 48vw" />
          </Link>
        ))}
      </div>
    </Cadre>
  );
}
