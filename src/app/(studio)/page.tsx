import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import System from "@/components/System";
import Contact from "@/components/Contact";
import AnimPause from "@/components/AnimPause";
import Reveal, { SectionHead } from "@/components/Reveal";
import { faq, site, pillars } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import LivePreview from "@/components/LivePreview";
import LoopVideo from "@/components/LoopVideo";
import Journey from "@/components/Journey";

export const metadata: Metadata = pageMetadata({
  title: { absolute: `${site.name} · Création de sites 3D, SEO et GEO · ${site.founder}` },
  description:
    "Sites vitrines 3D sur mesure, référencement Google et IA, Google Ads et vidéos motion 3D pour PME et indépendants. Site livré en 7 à 14 jours.",
  path: "/",
});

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

/** Ce qui donne envie de parcourir et de cliquer (faits du site, sans superlatif). */
const nextGen = [
  { t: "La 3D qui réagit", d: "Votre lieu ou votre produit en relief, qui bouge quand on fait défiler la page." },
  { t: "Un récit à chaque défilement", d: "Les textes, les images et les étapes arrivent au bon moment, comme dans une appli." },
  { t: "Des boutons qu'on a envie de toucher", d: "Chaque bouton répond au survol et au doigt, et l'appel reste toujours à portée de main." },
  { t: "Rapide, même en 3D", d: "Le texte s'affiche d'abord, la 3D ensuite, allégée sur téléphone." },
];

const steps = [
  { t: "Appel découverte", d: "20 minutes pour comprendre votre métier, vos clients et vos concurrents.", m: "20 min" },
  { t: "Démo dans votre métier", d: "Vous voyez à quoi ressemblera votre site avant de vous engager.", m: "Visio" },
  { t: "Construction", d: "Design, textes, 3D, vidéo. Vous validez à chaque étape.", m: "7 à 14 j" },
  { t: "Mise en ligne et référencement", d: "Domaine à votre nom, Search Console, fiche Google, GEO, publicité si besoin.", m: "Jour J" },
  { t: "Croissance", d: "Chaque mois, un bilan clair : ce qui marche, ce qu'on fait ensuite.", m: "Chaque mois" },
];

/** L'offre unique, rangée par objectif (mêmes contenus que les trois anciennes formules). */
const offer = [
  { id: "vu", items: ["Site vitrine 3D sur mesure", "Textes rédigés avec vous", "Mobile, rapide, sécurisé (HTTPS)", "Pack vidéo motion 3D pour vos réseaux", "Textes de publication prêts à poster", "Mentions légales et cookies"] },
  { id: "trouve", items: ["Search Console et fiche Google", "Une page par service et par ville", "GEO : être cité par les assistants IA", "Campagnes Google Ads gérées", "Pages d'atterrissage dédiées"] },
  { id: "choisi", items: ["Formulaire et bouton d'appel", "Avis Google mis en avant", "Suivi des appels et des devis", "Mises à jour du site", "Bilan de fin de mois"] },
] as const;

/** Vidéos de sites clients (ajouter une ligne par client, avec son accord). */
const clients = [
  {
    name: "Brøder",
    kind: "Agence de DJs, Paris",
    video: "/videos/broder.mp4",
    poster: "/videos/broder-poster.jpg",
    label: "Refonte 3D du site de Brøder, filmée sur un écran d'ordinateur",
  },
  {
    name: "SAFE-T",
    kind: "Extincteurs design",
    video: "/videos/safe-t.mp4",
    poster: "/videos/safe-t-poster.jpg",
    label: "Site de SAFE-T, extincteurs design, filmé sur un écran d'ordinateur",
  },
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

      {/* 06 Méthode */}
      <section id="methode" data-orb="0.82,0.62,0.34,0.5,0.25,1.05" className="border-t border-white/10 py-24 sm:py-32">
        <div className="wrap">
          <SectionHead title="De l'appel à vos premiers clients, en cinq étapes." />
          <Journey steps={steps} />
        </div>
      </section>

      {/* 01 Le système */}
      <section id="systeme" className="relative py-24 sm:py-32" data-orb="0.62,0.35,0.55,0.35,0.8,0.15">
        <div className="wrap">
          <SectionHead
            title={
              <>
                Trois objectifs, un seul interlocuteur.
              </>
            }
            text="Un site seul ne suffit pas, une pub seule non plus. Je construis les trois briques qui font venir des clients, et je les fais travailler ensemble."
          />
          <System />
        </div>
      </section>

      {/* Google, assistant IA, annonce */}
      <section id="direct" className="relative border-t border-white/10 py-24 sm:py-32" data-orb="0.7,-0.25,0.75,0.5,0.75,0.3">
        <div className="wrap relative">
          <LivePreview />
        </div>
      </section>

      {/* Un site qui donne envie d'être parcouru */}
      <section id="nouvelle-generation" data-orb="-0.7,0.3,0.45,0.3,0.45,0.45" className="border-t border-white/10 py-24 sm:py-32">
        <div className="wrap grid lg:grid-cols-2 lg:gap-16">
          <SectionHead
            title="Un site qui donne envie d'être parcouru."
            text="Vos clients naviguent toute la journée sur des applis qui bougent, réagissent au doigt et racontent quelque chose à chaque geste. Votre site leur parle la même langue : on le parcourt par plaisir, et on clique."
          />
          <ul className="self-start divide-y divide-white/10 border-y border-white/10">
            {nextGen.map((n) => (
              <li key={n.t} className="py-4">
                <p className="font-medium">{n.t}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">{n.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Clients */}
      <section id="clients" data-orb="-0.55,-0.62,0.42,0.35,0.45,0.5" className="border-t border-white/10 py-24 sm:py-32">
        <div className="wrap">
          <SectionHead title="Les clients qui me font confiance." text="Leurs sites, filmés à l'écran." />
        </div>
        <div className="no-scrollbar flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 sm:scroll-px-[max(24px,calc((100vw_-_1200px)/2_+_24px))] sm:px-[max(24px,calc((100vw_-_1200px)/2_+_24px))]">
          {clients.map((c) => (
            <figure key={c.name} className="w-[240px] shrink-0 snap-start sm:w-[280px]">
              <div className="relative aspect-[9/16] overflow-hidden rounded-[28px] border border-white/15 bg-black">
                <LoopVideo src={c.video} poster={c.poster} label={c.label} />
              </div>
              <figcaption className="mt-3">
                <p className="font-medium">{c.name}</p>
                <p className="text-sm text-muted">{c.kind}</p>
              </figcaption>
            </figure>
          ))}
          <Link href="#contact" className="card card-hover flex aspect-[9/16] w-[240px] shrink-0 snap-start flex-col justify-end rounded-[28px] p-6 sm:w-[280px]">
            <p className="text-xl font-semibold tracking-tight">Votre site ici ?</p>
            <p className="mt-2 text-sm text-muted">Un appel de 20 minutes pour en parler, sans engagement.</p>
            <span className="btn btn-primary mt-5 self-start">Réserver un appel</span>
          </Link>
        </div>

      </section>

      {/* 07 Offres */}
      <section id="offres" data-orb="0,-0.28,1.05,0.7,0.75,1.2" className="border-t border-white/10 py-24 sm:py-32">
        <div className="wrap">
          <SectionHead
            title="Une seule offre, pour être vu, trouvé et choisi."
            text="Le tarif dépend de votre projet : il est annoncé après l'appel de 20 minutes, par écrit, sans surprise. Le nom de domaine est toujours à votre nom."
          />
          <div className="card glow-border rounded-2xl p-6 sm:p-9">
            <div className="grid gap-10 lg:grid-cols-3 lg:gap-8">
              {offer.map((g) => {
                const p = pillars.find((x) => x.id === g.id)!;
                return (
                  <div key={g.id}>
                    <p className={`${p.gradient} gt gt-accent text-[28px] font-semibold leading-tight tracking-[-0.04em]`}>{p.label}</p>
                    <ul className="mt-5 space-y-3 text-[15px]">
                      {g.items.map((it) => (
                        <li key={it} className="flex gap-2.5">
                          <Check className="mt-0.5 shrink-0 text-white/60" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
            <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-muted">Un premier appel de 20 minutes, sans engagement.</p>
              <Link href="#contact" className="btn btn-primary">
                Demander un devis
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 08 FAQ */}
      <section id="faq" data-orb="-0.62,-0.35,0.6,0.3,0.7,1.35" className="border-t border-white/10 py-24 sm:py-32">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHead title="Les questions qu'on me pose le plus." />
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
        <div className="wrap relative grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-start">
          <Reveal>
            <h2 className="text-[clamp(36px,5.4vw,64px)] font-semibold leading-[1] tracking-[-0.045em]">
              Votre prochain client vous cherche déjà.
              <br />
              Soyez celui qu&apos;il trouve.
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
