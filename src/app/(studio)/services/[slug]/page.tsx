import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { approfondir } from "@/lib/approfondir";
import { articles } from "@/lib/blog";
import { metiers } from "@/lib/metiers";
import { services, site } from "@/lib/site";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import AnimPause from "@/components/AnimPause";
import { pageMetadata } from "@/lib/seo";

// Seules les pages de service de site.ts existent : toute autre adresse donne une vraie 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return pageMetadata({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const plus = approfondir[s.slug];
  const lectures = articles.filter((a) => a.service.slug === s.slug);
  const lien = "underline decoration-white/30 underline-offset-4 hover:text-white";
  const others = services.filter((x) => x.slug !== s.slug);

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: s.title,
        description: s.metaDescription,
        serviceType: s.title,
        url: `${site.url}/services/${s.slug}`,
        provider: { "@id": `${site.url}/#studio` },
        areaServed: [
          { "@type": "Country", name: "France" },
          { "@type": "Country", name: "United States" },
        ],
        // Prix de départ, affiché aussi dans la FAQ de la page.
        ...(s.priceFrom
          ? {
              offers: {
                "@type": "Offer",
                priceCurrency: "EUR",
                priceSpecification: {
                  "@type": s.priceFrom.perMonth ? "UnitPriceSpecification" : "PriceSpecification",
                  minPrice: s.priceFrom.amount,
                  priceCurrency: "EUR",
                  ...(s.priceFrom.perMonth ? { unitText: "mois", referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" } } : {}),
                },
              },
            }
          : {}),
      },
      {
        "@type": "FAQPage",
        mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: site.url },
          { "@type": "ListItem", position: 2, name: s.title, item: `${site.url}/services/${s.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={ld} />
      <AnimPause />
      <section className="relative overflow-hidden pb-20 pt-36 sm:pt-44" data-orb="0.62,0.05,0.8,0.4,0.85,0.2">
        <div aria-hidden className="grid-bg mask-radial pointer-events-none absolute inset-0 opacity-60" />
        <div className="wrap relative">
          <nav aria-label="Fil d'Ariane" className="mb-8 font-mono text-xs text-dim">
            <Link href="/" className="hover:text-white">Accueil</Link>
            <span className="mx-2">/</span>
            <span className="text-muted">{s.title}</span>
          </nav>
          <h1 className="max-w-[900px] text-[clamp(40px,7vw,80px)] font-semibold leading-[0.98] tracking-[-0.045em]">{s.h1}</h1>
          <p className="mt-7 max-w-[680px] text-lg leading-relaxed text-muted">{s.lead}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/#contact" className="btn verre">
              Réserver un appel
            </Link>
          </div>
          <p className="mt-6 text-sm text-muted">{s.promise}</p>
        </div>
      </section>

      <section className="border-t border-white/10 py-20 sm:py-28" data-orb="-0.62,0.2,0.6,0.3,0.7,0.5">
        <div className="wrap">
          <h2 className="mb-10 text-2xl font-semibold tracking-tight sm:text-3xl">{s.titres.contenu}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {s.deliverables.map((d, i) => (
              <Reveal key={d.title} delay={i * 60} className="card cross p-6 sm:p-7">
                <h3 className="text-xl font-semibold tracking-tight">{d.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{d.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 py-20 sm:py-28">
        <div className="wrap">
          <h2 className="max-w-[820px] text-[clamp(28px,4vw,44px)] font-semibold leading-tight tracking-[-0.04em]">{plus.titre}</h2>
          {plus.images && (
            <div className={`mt-10 grid gap-4 ${plus.images.length > 1 ? "sm:grid-cols-2" : "max-w-[560px]"}`}>
              {plus.images.map((i) => (
                // eslint-disable-next-line @next/next/no-img-element -- images déjà compressées dans public/
                <img key={i.src} src={i.src} alt={i.alt} width={i.l} height={i.h} loading="lazy" decoding="async" className="h-auto w-full rounded-2xl" />
              ))}
            </div>
          )}
          <div className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {plus.points.map((p) => (
              <div key={p.t}>
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{p.t}</h3>
                <p className="mt-3 max-w-[540px] text-[17px] leading-relaxed text-muted">{p.d}</p>
                {p.lien && (
                  <p className="mt-3 text-[17px] text-muted">
                    {p.lien.href.startsWith("/") ? (
                      <Link href={p.lien.href} className={lien}>{p.lien.texte}</Link>
                    ) : (
                      <a href={p.lien.href} className={lien} target="_blank" rel="noopener">{p.lien.texte}</a>
                    )}
                  </p>
                )}
              </div>
            ))}
          </div>
          {plus.tableau && (
            <div className="mt-20">
              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{plus.tableau.titre}</h3>
              <p className="mt-3 max-w-[680px] text-[17px] leading-relaxed text-muted">{plus.tableau.intro}</p>
              <table className="mt-8 w-full border-collapse text-left text-[15px] sm:text-[17px]">
                <thead className="max-sm:sr-only">
                  <tr className="border-b border-white/25">
                    {plus.tableau.colonnes.map((c) => (
                      <th key={c} scope="col" className="py-3 pr-6 font-semibold">{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {plus.tableau.lignes.map(([avant, apres, raison]) => (
                    <tr key={avant} className="border-b border-white/10 align-top max-sm:block max-sm:py-4">
                      <td className="py-4 pr-6 text-muted max-sm:block max-sm:py-0"><span className="sm:hidden">Avant&nbsp;: </span>{avant}</td>
                      <td className="py-4 pr-6 font-medium max-sm:block max-sm:py-1"><span className="sm:hidden">Après&nbsp;: </span>{apres}</td>
                      <td className="py-4 text-muted max-sm:block max-sm:py-0">{raison}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-white/10 py-20 sm:py-28" data-orb="0.65,-0.2,0.6,0.5,0.7,0.8">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-[clamp(28px,4vw,44px)] font-semibold leading-tight tracking-[-0.04em]">{s.titres.etapes}</h2>
            <ol className="mt-8 space-y-5">
              {s.steps.map((st, i) => (
                <Reveal as="li" key={st} delay={i * 60} className="flex gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/15 font-mono text-xs">{i + 1}</span>
                  <p className="pt-1.5 leading-relaxed">{st}</p>
                </Reveal>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="text-[clamp(28px,4vw,44px)] font-semibold leading-tight tracking-[-0.04em]">{s.titres.questions}</h2>
            <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {s.faq.map((f) => (
                <details key={f.q} className="py-1">
                  <summary className="flex items-center justify-between gap-6 py-4 font-medium">
                    {f.q}
                    <span className="faq-icon grid size-7 shrink-0 place-items-center rounded-full border border-white/15 text-muted transition-transform">+</span>
                  </summary>
                  <p className="pb-5 leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 py-20 sm:py-28" data-orb="0,-0.3,0.9,0.7,0.75,1.1">
        <div className="wrap">
          <h2 className="mb-8 text-2xl font-semibold tracking-tight sm:text-3xl">Ça marche encore mieux avec</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}`} className="card card-hover group p-5 sm:max-lg:last:odd:col-span-2">
                <p className="font-mono text-xs text-dim">{o.short}</p>
                <p className="mt-2 font-medium">{o.title}</p>
              </Link>
            ))}
          </div>
          <h2 className="mb-6 mt-16 text-2xl font-semibold tracking-tight sm:text-3xl">Pour votre métier</h2>
          <ul className="flex flex-wrap gap-x-7 gap-y-3 text-lg text-muted">
            {metiers.map((m) => (
              <li key={m.slug}><Link href={`/sites/${m.slug}`} className="underline decoration-white/30 underline-offset-4 hover:text-white">{m.lien}</Link></li>
            ))}
          </ul>
          {lectures.length > 0 && (
            <>
              <h2 className="mb-6 mt-14 text-2xl font-semibold tracking-tight sm:text-3xl">À lire sur le blog</h2>
              <ul className="space-y-3 text-lg text-muted">
                {lectures.map((a) => (
                  <li key={a.slug}><Link href={`/blog/${a.slug}`} className="underline decoration-white/30 underline-offset-4 hover:text-white">{a.titre}</Link></li>
                ))}
              </ul>
            </>
          )}
          <div className="card glow-border mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl p-7 sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="text-2xl font-semibold tracking-tight sm:text-3xl">On en parle 20 minutes ?</p>
              <p className="mt-2 text-muted">Une démo dans votre métier, un prix clair, sans engagement.</p>
            </div>
            <Link href="/#contact" className="btn verre">
              Réserver un appel
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
