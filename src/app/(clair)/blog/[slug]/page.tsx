import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cadre from "@/components/clair/Cadre";
import Faq, { faqLd } from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import Objet from "@/components/Objet";
import { textes } from "@/content/blog";
import { articles, enClair } from "@/lib/blog";
import { fonds } from "@/lib/metiers";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) return {};
  return pageMetadata({ title: a.metaTitle, description: a.resume, path: `/blog/${a.slug}`, image: { url: `/metiers/${a.objet}-partage.jpg`, alt: a.alt }, article: a });
}

export default async function PageArticle({ params }: Props) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();
  const Texte = textes[a.slug], fond = fonds[a.objet], url = `${site.url}/blog/${a.slug}`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: a.titre,
        description: a.resume,
        url,
        mainEntityOfPage: url,
        image: `${site.url}/metiers/${a.objet}-partage.jpg`,
        datePublished: a.publie,
        dateModified: a.modifie,
        inLanguage: "fr-FR",
        author: { "@type": "Person", "@id": `${site.url}/#loic`, name: site.founder, url: `${site.url}/loic-berger` },
        publisher: { "@id": `${site.url}/#studio` },
        citation: a.sources.map((s) => s.url),
      },
      faqLd(a.faq),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: site.url },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
          { "@type": "ListItem", position: 3, name: a.titre, item: url },
        ],
      },
    ],
  };

  return (
    <Cadre ton={fond.ton}>
      <JsonLd data={ld} />
      <header className="cl-tete cl-tete-article" data-ton={fond.ton} data-haut={fond.couleur} style={{ background: fond.couleur }}>
        <div>
          <nav aria-label="Fil d'Ariane"><ol className="cl-fil"><li><Link href="/">Accueil</Link></li><li><Link href="/blog">Blog</Link></li></ol></nav>
          <h1>{a.titre}</h1>
          <p className="lead">{a.resume}</p>
          <div className="cl-signature">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/loic-berger.webp" alt="" width={800} height={800} />
            <p>
              <Link href="/loic-berger">{site.founder}</Link>, fondateur de {site.name}<br />
              <time dateTime={a.publie}>{enClair(a.publie)}</time>{a.modifie !== a.publie && <>, mis à jour le <time dateTime={a.modifie}>{enClair(a.modifie)}</time></>}, {a.minutes} minutes de lecture
            </p>
          </div>
        </div>
        <Objet nom={a.objet} alt={a.alt} sizes="(max-width: 760px) 100vw, 56vw" tout_de_suite />
      </header>

      <article className="cl-article" data-ton="clair">
        <Texte />
        <p><Link href={`/services/${a.service.slug}`} className="btn" style={{ textDecoration: "none", color: "#fff" }}>{a.service.texte}</Link></p>
        <h2>Sources</h2>
        <ul className="sources">
          {a.sources.map((s) => <li key={s.url}><a href={s.url} rel="noopener" target="_blank">{s.nom}<span className="sr-only"> (nouvelle fenêtre)</span></a></li>)}
        </ul>
      </article>

      <Faq titre="Vos questions" questions={a.faq} />

      <nav className="bl-deux" data-ton="clair" aria-label="Autres articles">
        {articles.filter((x) => x.slug !== a.slug).map((x) => (
          <Link key={x.slug} href={`/blog/${x.slug}`} style={{ background: fonds[x.objet].couleur }}>
            <h2>{x.titre}</h2>
            <Objet nom={x.objet} sizes="(max-width: 760px) 100vw, 48vw" />
          </Link>
        ))}
      </nav>

      <section className="cl-appel" data-ton="nuit">
        <h2>Et pour votre entreprise ?</h2>
        <p>Vingt minutes au téléphone ou en visio suffisent pour savoir ce qui vous serait utile, et ce qui peut attendre.</p>
        <Link href="/#contact" className="btn verre">Réserver un appel</Link>
      </section>
    </Cadre>
  );
}
