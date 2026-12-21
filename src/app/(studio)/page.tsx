import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import System from "@/components/System";
import LivePreview from "@/components/LivePreview";
import MiniSite, { BrowserFrame } from "@/components/MiniSite";
import Reel from "@/components/Reel";
import MotionPacks from "@/components/MotionPacks";
import Experiences from "@/components/Experiences";
import Contact from "@/components/Contact";
import AnimPause from "@/components/AnimPause";
import Reveal, { SectionHead } from "@/components/Reveal";
import { faq, site } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: { absolute: `${site.name} · Création de sites 3D, SEO et GEO · ${site.founder}` },
  description:
    "Sites vitrines 3D sur mesure, référencement Google et IA, Google Ads et vidéos motion 3D pour PME et indépendants. Site livré en 7 à 14 jours.",
  path: "/",
});
import { trades, slugify } from "@/lib/trades";

const skills = [
  "Sites 3D",
  "Next.js",
  "SEO local",
  "Fiche Google",
  "Search Console",
  "Google Ads",
  "GEO",
  "Données structurées",
  "llms.txt",
  "Motion design 3D",
  "Logo animé",
  "Reels & TikTok",
  "WebGL",
  "Copywriting",
];

const compare = [
  ["Première impression", "Un modèle déjà vu cent fois", "Design sur mesure, 3D et animations"],
  ["Sur mobile", "Lent, boutons minuscules", "Rapide, bouton d'appel toujours visible"],
  ["Sur Google", "Une page fourre-tout", "Une page par service, fiche Google soignée"],
  ["Dans les IA", "Invisible", "Informations structurées et citables"],
  ["Publicité", "Des clics qui finissent sur l'accueil", "Annonces reliées à des pages qui convertissent"],
  ["Réseaux sociaux", "Des photos postées quand on y pense", "Des vidéos motion 3D prêtes à publier"],
  ["Après la mise en ligne", "Plus de nouvelles", "Un bilan à chaque fin de mois"],
];

const steps = [
  { t: "Appel découverte", d: "20 minutes pour comprendre votre métier, vos clients et vos concurrents.", m: "20 min" },
  { t: "Démo dans votre métier", d: "Vous voyez à quoi ressemblera votre site avant de vous engager.", m: "Visio" },
  { t: "Construction", d: "Design, textes, 3D, vidéo. Vous validez à chaque étape.", m: "7 à 14 j" },
  { t: "Mise en ligne et référencement", d: "Domaine à votre nom, Search Console, fiche Google, GEO, publicité si besoin.", m: "Jour J" },
  { t: "Croissance", d: "Chaque mois, un bilan clair : ce qui marche, ce qu'on fait ensuite.", m: "Chaque mois" },
];

const offers = [
  {
    name: "Lancement",
    for: "Pour exister en ligne, proprement.",
    items: ["Site vitrine 3D sur mesure", "Textes rédigés avec vous", "Mobile, rapide, sécurisé (HTTPS)", "Formulaire et bouton d'appel", "Search Console et fiche Google", "Mentions légales et cookies"],
  },
  {
    name: "Croissance",
    for: "Pour remonter sur Google et dans les IA.",
    featured: true,
    items: ["Tout le pack Lancement", "Une page par service et par ville", "GEO : être cité par les assistants IA", "Avis Google mis en avant", "Mises à jour du site", "Bilan de fin de mois"],
  },
  {
    name: "Accélération",
    for: "Pour une campagne en ligne en une semaine.",
    items: ["Tout le pack Croissance", "Campagnes Google Ads gérées", "Pages d'atterrissage dédiées", "Suivi des appels et des devis", "Pack vidéo motion 3D pour vos réseaux", "Textes de publication prêts à poster"],
  },
];

const demos = [
  { id: "immobilier", name: "Horizon Immobilier", city: "Lyon", theme: "light" as const },
  { id: "esthetique", name: "Institut Lumi", city: "Paris", theme: "dark" as const },
  { id: "coach", name: "Studio Équilibre", city: "Bordeaux", theme: "light" as const },
  { id: "garage", name: "Garage du Centre", city: "Nantes", theme: "dark" as const },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

function Check({ className = "" }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className={className} aria-hidden>
      <path d="m5 12 5 5 9-10" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd data={faqLd} />
      <AnimPause />
      <Hero />

      {/* Compétences */}
      <div className="relative z-10 overflow-hidden border-y border-white/10 bg-black/60 py-5 backdrop-blur-md" aria-label="Compétences">
        <div className="marquee gap-10 pr-10 font-mono text-sm text-muted">
          {[...skills, ...skills].map((s, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap">
              {s}
              <span className="text-white/20">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* 01 Le système */}
      <section id="systeme" className="relative py-24 sm:py-32" data-orb="0.62,0.35,0.55,0.35,0.8,0.15">
        <div className="wrap">
          <SectionHead
            index="01"
            kicker="Le système"
            title={
              <>
                Trois objectifs.
                <br />
                <span className="text-muted">Un seul interlocuteur.</span>
              </>
            }
            text="Un site seul ne suffit pas, une pub seule non plus. Je construis les trois briques qui font venir des clients, et je les fais travailler ensemble."
          />
          <System />
        </div>
      </section>

      {/* 02 Votre site en direct */}
      <section id="direct" className="relative overflow-hidden border-t border-white/10 py-24 sm:py-32" data-orb="0.7,-0.25,0.75,0.5,0.75,0.3">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(0,112,243,.22),transparent)] blur-3xl" />
        <div className="wrap relative">
          <SectionHead
            index="02"
            kicker="Votre site en direct"
            title={
              <>
                Tapez votre nom.
                <br />
                <span className="g-1 gt">Regardez.</span>
              </>
            }
            text="En dix secondes, voyez votre futur site, votre place sur Google, votre nom dans la réponse d'un assistant IA et votre annonce. Les mêmes outils que ceux qui ont construit cette page."
          />
          <Reveal>
            <LivePreview />
          </Reveal>
        </div>
      </section>

      {/* 03 Avant / après */}
      <section id="comparatif" data-orb="0.68,0.3,0.5,0.2,0.7,0.45" className="border-t border-white/10 py-24 sm:py-32">
        <div className="wrap">
          <SectionHead index="03" kicker="Ce qui change" title={<>Un site classique, ou un site <span className="g-3 gt">qui travaille</span>.</>} />
          <Reveal className="card overflow-hidden">
            <div className="grid grid-cols-[1fr_1fr] border-b border-white/10 text-sm sm:grid-cols-[200px_1fr_1fr]">
              <span className="hidden p-4 sm:block" />
              <span className="p-4 text-muted">Un site classique</span>
              <span className="flex items-center gap-2 p-4 font-medium">
                <span className="size-2 rounded-full g-2" /> Avec le studio
              </span>
            </div>
            {compare.map(([k, a, b]) => (
              <div key={k} className="grid grid-cols-[1fr_1fr] border-b border-white/5 text-[14.5px] last:border-0 sm:grid-cols-[200px_1fr_1fr]">
                <span className="col-span-2 px-4 pt-4 font-mono text-[11px] uppercase tracking-wider text-dim sm:col-span-1 sm:py-4 sm:text-xs">{k}</span>
                <span className="flex items-start gap-2 p-4 text-dim">
                  <span aria-hidden className="mt-0.5">✕</span>
                  <span className="sr-only">{k}, site classique : </span>
                  {a}
                </span>
                <span className="flex items-start gap-2 p-4">
                  <Check className="mt-0.5 shrink-0 text-[#3ddc84]" />
                  <span className="sr-only">{k}, avec le studio : </span>
                  {b}
                </span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 04 Démos */}
      <section id="demos" data-orb="0.62,0.12,0.8,0.6,0.6,0.6" className="border-t border-white/10 py-24 sm:py-32">
        <div className="wrap">
          <SectionHead
            index="04"
            kicker="Démos"
            title={
              <>
                Une direction artistique
                <br />
                <span className="text-muted">par métier, jamais un modèle.</span>
              </>
            }
            text="Clair ou sombre, chic ou énergique : chaque site part de votre clientèle. Quatre démos, dessinées ici en direct."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {demos.map((d, i) => {
              const t = trades.find((x) => x.id === d.id)!;
              return (
                <Reveal key={d.id} delay={i * 70}>
                  <BrowserFrame url={`https://${slugify(d.name)}.fr`} className="transition-transform duration-500 hover:-translate-y-1">
                    <div className="aspect-[16/10]">
                      <MiniSite trade={t} name={d.name} city={d.city} theme={d.theme} />
                    </div>
                  </BrowserFrame>
                  <p className="mt-3 flex items-center justify-between text-sm text-muted">
                    <span>{t.label}</span>
                    <span className="font-mono text-xs text-dim">Démo</span>
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 05 Expériences */}
      <section id="experiences" data-orb="0.66,0.36,0.5,0.5,0.6,0.7" className="border-t border-white/10 py-24 sm:py-32">
        <div className="wrap">
          <SectionHead
            index="05"
            kicker="Expériences"
            title={
              <>
                Des sites qu&apos;on visite,
                <br />
                <span className="g-3 gt">pas qu&apos;on lit.</span>
              </>
            }
            text="Séquences cinématiques au scroll, scènes 3D, mini-jeux qui offrent une réduction : des expériences à l'image de votre marque, légères et utiles. Deux concepts imaginés pour vous, à ouvrir en plein écran."
          />
          <Experiences />
        </div>
      </section>

      {/* 06 Studio */}
      <section id="studio" className="relative overflow-hidden border-t border-white/10 py-24 sm:py-32" data-orb="0.72,0.32,0.55,0.4,0.8,0.75">
        <div aria-hidden className="pointer-events-none absolute -right-40 top-20 h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(255,0,128,.18),transparent)] blur-3xl" />
        <div className="wrap relative">
          <SectionHead
            index="06"
            kicker="Vidéo motion 3D"
            title={
              <>
                Des vidéos 3D
                <br />
                <span className="g-2 gt">qui arrêtent le scroll.</span>
              </>
            }
            text="Des packs de vidéos en motion design 3D pour votre entreprise : votre logo, vos offres et vos produits animés à vos couleurs, prêts à publier sur Instagram, TikTok, Facebook, LinkedIn et YouTube. Sans tournage, sans passer devant la caméra."
          />
          <div className="grid items-center gap-10 lg:grid-cols-[340px_1fr] lg:gap-14">
            <Reveal>
              <Reel />
              <p className="mt-4 text-center text-xs text-dim">Format vertical pour Reels, TikTok et stories. Pour vous : votre logo, votre offre, vos couleurs.</p>
            </Reveal>
            <Reveal delay={100}>
              <MotionPacks />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Qui est derrière */}
      <section id="loic" data-orb="0.55,0,0.8,0.3,0.75,0.9" className="border-t border-white/10 py-24 sm:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <Reveal>
            <p className="eyebrow mb-5">Qui est derrière</p>
            <h2 className="text-[clamp(30px,4.4vw,50px)] font-semibold leading-[1.04] tracking-[-0.04em]">
              Loïc Berger.
              <br />
              <span className="text-muted">Ingénieur avant d&apos;être créateur de sites.</span>
            </h2>
            <p className="mt-6 max-w-[520px] text-[17px] leading-relaxed text-muted">
              J&apos;ai passé des années à concevoir des systèmes pour de très grandes entreprises. Aujourd&apos;hui, je mets ces outils au service des PME et des indépendants : un site qui impressionne, qui est trouvé, et qui fait appeler. Avec une seule personne au bout du fil.
            </p>
            <Link href="#contact" className="btn btn-primary mt-8">
              Parlons de votre projet
            </Link>
          </Reveal>
          <Reveal delay={100} className="grid gap-3 sm:grid-cols-2">
            {[
              { k: "Cloud & IA", v: "6 ans d'avant-vente et d'architecture chez Accenture Industry X, pour Airbus, Renault, Schneider Electric et GRDF." },
              { k: "IA de pointe", v: "J'évalue les réponses de modèles d'IA de pointe avec des grilles d'experts." },
              { k: "Produits", v: "Je conçois et je code mes propres SaaS, de l'idée à la mise en production." },
              { k: "Motion 3D", v: "Je crée moi-même les animations et les vidéos 3D, du site jusqu'à vos réseaux." },
            ].map((f) => (
              <div key={f.k} className="card cross p-5">
                <p className="eyebrow !text-[11px]">{f.k}</p>
                <p className="mt-2 text-[15px] leading-relaxed">{f.v}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 06 Méthode */}
      <section id="methode" data-orb="0.7,0.38,0.5,0.55,0.8,1.05" className="border-t border-white/10 py-24 sm:py-32">
        <div className="wrap">
          <SectionHead index="07" kicker="Méthode" title={<>De l&apos;appel à vos premiers clients, <span className="text-muted">en cinq étapes.</span></>} />
          <ol className="relative grid gap-4 md:grid-cols-5">
            <span aria-hidden className="absolute left-0 right-0 top-[22px] hidden h-px bg-gradient-to-r from-[#007cf0] via-[#ff0080] to-[#f9cb28] opacity-50 md:block" />
            {steps.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 80} className="relative">
                <span className="relative z-10 grid size-11 place-items-center rounded-full border border-white/15 bg-black font-mono text-sm">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-dim">{s.m}</p>
                <h3 className="mt-1.5 text-lg font-semibold tracking-tight">{s.t}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{s.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 07 Offres */}
      <section id="offres" data-orb="0,-0.28,1.05,0.7,0.75,1.2" className="border-t border-white/10 py-24 sm:py-32">
        <div className="wrap">
          <SectionHead
            index="08"
            kicker="Offres"
            title={
              <>
                Choisissez votre point de départ.
                <br />
                <span className="text-muted">On grandit ensuite.</span>
              </>
            }
            text="Site à partir de 2 997 €, gestion du référencement à partir de 300 € par mois. Le tarif exact dépend de votre projet : il est annoncé après l'appel de 20 minutes, par écrit, sans surprise. Le nom de domaine est toujours à votre nom."
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {offers.map((o, i) => (
              <Reveal key={o.name} delay={i * 80} className={`card flex flex-col rounded-2xl p-6 sm:p-7 ${o.featured ? "glow-border lg:-translate-y-3" : ""}`}>
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold tracking-tight">{o.name}</h3>
                  {o.featured && <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-black">Recommandé</span>}
                </div>
                <p className="mt-2 text-muted">{o.for}</p>
                <ul className="mt-6 space-y-3 text-[14.5px]">
                  {o.items.map((it) => (
                    <li key={it} className="flex gap-2.5">
                      <Check className={`mt-0.5 shrink-0 ${o.featured ? "text-[#ff4fa3]" : "text-white/60"}`} />
                      {it}
                    </li>
                  ))}
                </ul>
                <Link href="#contact" className={`btn mt-8 ${o.featured ? "btn-primary" : "btn-ghost"}`}>
                  Demander un devis
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 08 FAQ */}
      <section id="faq" data-orb="-0.62,-0.35,0.6,0.3,0.7,1.35" className="border-t border-white/10 py-24 sm:py-32">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHead index="09" kicker="Questions" title={<>Les questions qu&apos;on me pose <span className="text-muted">le plus.</span></>} />
          <Reveal className="divide-y divide-white/10 border-y border-white/10">
            {faq.map((f) => (
              <details key={f.q} className="group py-1">
                <summary className="flex items-center justify-between gap-6 py-4 text-[17px] font-medium">
                  {f.q}
                  <span className="faq-icon grid size-7 shrink-0 place-items-center rounded-full border border-white/15 text-muted transition-transform">+</span>
                </summary>
                <p className="pb-5 pr-10 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 09 Contact */}
      <section id="contact" className="relative overflow-hidden border-t border-white/10 py-24 sm:py-32" data-orb="0.5,0,0.95,0.85,0.85,1.5">
        <div aria-hidden className="grid-bg mask-radial pointer-events-none absolute inset-0 opacity-50" />
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(121,40,202,.25),transparent)] blur-3xl" />
        <div className="wrap relative grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-start">
          <Reveal>
            <p className="eyebrow mb-5 flex items-center gap-3">
              <span className="text-white">10</span>
              <span className="h-px w-8 bg-white/20" />
              Contact
            </p>
            <h2 className="text-[clamp(36px,5.4vw,64px)] font-semibold leading-[1] tracking-[-0.045em]">
              Votre prochain client vous cherche déjà.
              <br />
              <span className="g-2 gt">Soyez celui qu&apos;il trouve.</span>
            </h2>
            <ul className="mt-8 space-y-4 text-[15.5px] text-muted">
              {["Un appel de 20 minutes, sans engagement.", "Une démo dans votre métier.", "Un prix clair, par écrit, avant de commencer."].map((t) => (
                <li key={t} className="flex gap-3">
                  <Check className="mt-1 shrink-0 text-[#3ddc84]" />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <Contact />
          </Reveal>
        </div>
      </section>
    </>
  );
}
