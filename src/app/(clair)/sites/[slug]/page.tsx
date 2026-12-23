import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cadre from "@/components/clair/Cadre";
import Film from "@/components/clair/Film";
import Faq, { faqLd } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import Objet from "@/components/Objet";
import { articles } from "@/lib/blog";
import { fonds, metiers } from "@/lib/metiers";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

// Seuls ces métiers existent : toute autre adresse donne une vraie 404.
export const dynamicParams = false;
export const generateStaticParams = () => metiers.map((m) => ({ slug: m.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const m = metiers.find((x) => x.slug === slug);
  if (!m) return {};
  return pageMetadata({ title: m.metaTitle, description: m.metaDescription, path: `/sites/${m.slug}`, image: { url: `/metiers/${m.objet}-partage.jpg`, alt: m.alt } });
}

export default async function PageMetier({ params }: Props) {
  const { slug } = await params;
  const m = metiers.find((x) => x.slug === slug);
  if (!m) notFound();
  const fond = fonds[m.objet], article = articles.find((a) => a.slug === m.article)!, url = `${site.url}/sites/${m.slug}`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: m.metaTitle,
        description: m.metaDescription,
        serviceType: m.lien,
        url,
        image: `${site.url}/metiers/${m.objet}-partage.jpg`,
        provider: { "@id": `${site.url}/#studio` },
        areaServed: [{ "@type": "Country", name: "France" }, { "@type": "Country", name: "United States" }],
      },
      faqLd(m.faq),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: site.url },
          { "@type": "ListItem", position: 2, name: m.lien, item: url },
        ],
      },
    ],
  };

  return (
    <Cadre ton={fond.ton}>
      <JsonLd data={ld} />
      <section className="cl-tete" data-ton={fond.ton} data-haut={fond.couleur} style={{ background: fond.couleur }}>
        <div>
          <nav aria-label="Fil d'Ariane">
            <ol className="cl-fil"><li><Link href="/">Accueil</Link></li><li aria-current="page">{m.lien}</li></ol>
          </nav>
          <h1>{m.h1}</h1>
          <p className="lead">{m.lead}</p>
          <Link href="/#contact" className="btn verre">Réserver un appel</Link>
        </div>
        <Objet nom={m.objet} alt={m.alt} sizes="(max-width: 760px) 100vw, 56vw" tout_de_suite />
      </section>

      <section className="cl-gestes" data-ton="clair">
        <h2>Ce que vos clients pourront faire</h2>
        <dl>
          {m.gestes.map((g) => (
            <div key={g.t}><dt>{g.t}</dt><dd>{g.d}</dd></div>
          ))}
        </dl>
      </section>

      {m.exemple && (
        <section className="cl-exemple" data-ton="nuit">
          <div><h2>{m.exemple.titre}</h2><p>{m.exemple.texte}</p></div>
          <Film nom={m.exemple.film} titre={m.exemple.texte} />
        </section>
      )}

      <Faq titre="Vos questions" questions={m.faq} />

      <section className="cl-suite" data-ton="clair">
        <h2>Et pour qu&apos;on trouve ce site</h2>
        <p>
          Un beau site a besoin de visiteurs. Je peux aussi m&apos;occuper de votre <Link href="/services/referencement-seo">référencement sur Google</Link>, de votre <Link href="/services/geo-referencement-ia">présence dans les réponses de ChatGPT</Link> et de vos <Link href="/services/google-ads-sea">annonces Google Ads</Link>. Pour comprendre comment un site est construit, lisez la page <Link href="/services/creation-site-web-3d">création de site web 3D</Link>.
        </p>
        <p>À lire aussi sur le blog : <Link href={`/blog/${article.slug}`}>{article.titre}</Link></p>
      </section>

      <nav className="cl-bandes" data-ton="clair" aria-label="Sites pour d'autres métiers">
        {metiers.filter((x) => x.slug !== m.slug).map((x) => (
          <Link key={x.slug} href={`/sites/${x.slug}`} data-ton={fonds[x.objet].ton} style={{ background: fonds[x.objet].couleur }}>
            <strong>{x.lien.replace("e-c", "e-\u2060c")}</strong>
            <Objet nom={x.objet} sizes="(max-width: 760px) 60vw, 30vw" />
          </Link>
        ))}
      </nav>

      <section className="cl-appel" data-ton="nuit">
        <h2>On en parle vingt minutes ?</h2>
        <p>Vous me racontez votre métier, je vous montre une démo, et vous recevez un prix écrit avant de commencer.</p>
        <Link href="/#contact" className="btn verre">Réserver un appel</Link>
      </section>
    </Cadre>
  );
}
