import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, site, pillars } from "@/lib/site";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import AnimPause from "@/components/AnimPause";
import { pageMetadata } from "@/lib/seo";

// Seules les 5 pages de service existent : toute autre adresse donne une vraie 404.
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
  const pillar = pillars.find((p) => p.id === s.pillar)!;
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
        <div aria-hidden className={`${pillar.gradient} pointer-events-none absolute left-1/2 top-24 h-72 w-[680px] -translate-x-1/2 rounded-full opacity-25 blur-[110px]`} />
        <div className="wrap relative">
          <nav aria-label="Fil d'Ariane" className="mb-8 font-mono text-xs text-dim">
            <Link href="/" className="hover:text-white">Accueil</Link>
            <span className="mx-2">/</span>
            <span className="text-muted">{s.title}</span>
          </nav>
          <p className={`${pillar.gradient} gt mb-4 inline-block text-sm font-semibold`}>
            {pillar.label.replace(".", "")} · {s.short}
          </p>
          <h1 className="max-w-[900px] text-[clamp(40px,7vw,80px)] font-semibold leading-[0.98] tracking-[-0.045em]">{s.h1}</h1>
          <p className="mt-7 max-w-[680px] text-lg leading-relaxed text-muted">{s.lead}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/#contact" className="btn btn-primary">
              Réserver un appel <span aria-hidden>→</span>
            </Link>
            <Link href="/#direct" className="btn btn-ghost">
              Voir mon site en direct
            </Link>
          </div>
          <p className="mt-6 inline-flex items-center gap-2 text-sm text-muted">
            <span className="pulse-dot" /> {s.promise}
          </p>
        </div>
      </section>

      <section className="border-t border-white/10 py-20 sm:py-28" data-orb="-0.62,0.2,0.6,0.3,0.7,0.5">
        <div className="wrap">
          <h2 className="eyebrow mb-10">Ce que vous obtenez</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {s.deliverables.map((d, i) => (
              <Reveal key={d.title} delay={i * 60} className="card cross p-6 sm:p-7">
                <p className="font-mono text-xs text-dim">0{i + 1}</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">{d.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{d.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 py-20 sm:py-28" data-orb="0.65,-0.2,0.6,0.5,0.7,0.8">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-[clamp(28px,4vw,44px)] font-semibold leading-tight tracking-[-0.04em]">Comment ça se passe</h2>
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
            <h2 className="text-[clamp(28px,4vw,44px)] font-semibold leading-tight tracking-[-0.04em]">Questions fréquentes</h2>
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
          <h2 className="eyebrow mb-8">Ça marche encore mieux avec</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}`} className="card card-hover group p-5">
                <p className="font-mono text-xs text-dim">{o.short}</p>
                <p className="mt-2 font-medium">{o.title}</p>
                <span className="mt-3 inline-block text-sm text-muted transition-transform group-hover:translate-x-1">→</span>
              </Link>
            ))}
          </div>
          <div className="card glow-border mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl p-7 sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="text-2xl font-semibold tracking-tight sm:text-3xl">On en parle 20 minutes ?</p>
              <p className="mt-2 text-muted">Une démo dans votre métier, un prix clair, sans engagement.</p>
            </div>
            <Link href="/#contact" className="btn btn-primary">
              Réserver un appel →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
