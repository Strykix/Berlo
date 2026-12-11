import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { Instrument_Serif } from "next/font/google";
import { TowerSequence } from "@/components/demos/TowerCanvas";
import FloorPicker from "@/components/demos/FloorPicker";
import Reveal from "@/components/Reveal";

const display = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-display" });

export const metadata: Metadata = pageMetadata({
  title: "Démo · Les Jardins d'Aurore, résidence neuve",
  description: "Concept de site immersif pour un programme immobilier neuf : résidence 3D qui se construit au scroll, choix de l'étage et typologies.",
  path: "/demos/immobilier",
});

const types = [
  { t: "T2", s: "dès 44 m²", d: "Séjour ouvert sur balcon, une chambre, cuisine équipée." },
  { t: "T3", s: "dès 64 m²", d: "Traversant, deux chambres, rangements généreux." },
  { t: "T4", s: "dès 84 m²", d: "Trois chambres, double exposition, grand balcon." },
  { t: "Attique", s: "dès 98 m²", d: "Dernier étage, terrasse plein ciel de 35 à 50 m²." },
];

export default function ImmoDemo() {
  return (
    <div className={`${display.variable} bg-[#0b111d] text-white`}>
      <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-[#0b111d]/85 via-[#0b111d]/40 to-transparent">
        <nav className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 sm:px-8">
          <a href="#" className="font-[family-name:var(--font-display)] text-[22px] leading-none text-white drop-shadow">
            Les Jardins <em>d&apos;Aurore</em>
          </a>
          <div className="hidden items-center gap-8 rounded-full border border-white/15 bg-black/25 px-6 py-2.5 text-[13px] text-white/85 backdrop-blur-md md:flex">
            <a href="#etages" className="hover:text-white">Les étages</a>
            <a href="#appartements" className="hover:text-white">Appartements</a>
            <a href="#rdv" className="hover:text-white">Rendez-vous</a>
          </div>
          <a href="#rdv" className="rounded-full bg-white px-4 py-2 text-[13px] font-medium text-[#0b111d]">
            Visiter
          </a>
        </nav>
      </header>

      <main id="contenu">
        <TowerSequence />

        <section id="etages" className="mx-auto max-w-[1280px] px-5 py-28 sm:px-8 sm:py-36">
          <Reveal className="mb-14 max-w-[720px]">
            <p className="text-[12px] uppercase tracking-[.3em] text-[#e8c9a0]">Choisissez votre étage</p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-[clamp(42px,6vw,80px)] leading-[0.98]">
              Du jardin <em className="text-[#e8c9a0]">au plein ciel.</em>
            </h2>
          </Reveal>
          <Reveal>
            <FloorPicker />
          </Reveal>
        </section>

        <section id="appartements" className="border-y border-white/10 bg-[#0e1524]">
          <div className="mx-auto max-w-[1280px] px-5 py-28 sm:px-8 sm:py-36">
            <Reveal className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h2 className="max-w-[640px] font-[family-name:var(--font-display)] text-[clamp(42px,6vw,80px)] leading-[0.98]">
                Quatre façons <em className="text-[#e8c9a0]">d&apos;habiter.</em>
              </h2>
              <p className="max-w-[340px] text-[15px] leading-relaxed text-white/60">Prix et plans sur demande. Frais de notaire réduits, logement neuf aux dernières normes énergétiques.</p>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {types.map((ty, i) => (
                <Reveal key={ty.t} delay={i * 80} className="group rounded-[24px] border border-white/10 bg-white/[.03] p-7 transition-colors hover:border-[#e8c9a0]/50">
                  <p className="font-[family-name:var(--font-display)] text-6xl">{ty.t}</p>
                  <p className="mt-2 text-[14px] text-[#e8c9a0]">{ty.s}</p>
                  <p className="mt-6 text-[15px] leading-relaxed text-white/65">{ty.d}</p>
                  <p className="mt-8 text-[13px] text-white/45 transition-colors group-hover:text-white">Voir les plans →</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="rdv" className="relative overflow-hidden">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_80%_at_70%_100%,rgba(255,194,124,.25),transparent_70%)]" />
          <div className="relative mx-auto max-w-[1280px] px-5 py-28 text-center sm:px-8 sm:py-40">
            <Reveal>
              <p className="text-[12px] uppercase tracking-[.3em] text-[#e8c9a0]">Espace de vente</p>
              <h2 className="mx-auto mt-4 max-w-[900px] font-[family-name:var(--font-display)] text-[clamp(46px,7vw,104px)] leading-[0.95]">
                Venez voir <em className="text-[#e8c9a0]">la lumière en vrai.</em>
              </h2>
              <p className="mx-auto mt-6 max-w-[520px] text-[17px] leading-relaxed text-white/65">Visite de l&apos;appartement témoin sur rendez-vous, du mardi au samedi.</p>
              <a href="#rdv" className="mt-10 inline-flex rounded-full bg-white px-8 py-4 text-[15px] font-medium text-[#0b111d] transition-transform hover:scale-[1.03]">
                Prendre rendez-vous
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-5 py-14 pb-28 sm:flex-row sm:items-end sm:justify-between sm:px-8">
          <div>
            <p className="font-[family-name:var(--font-display)] text-3xl">
              Les Jardins <em>d&apos;Aurore</em>
            </p>
            <p className="mt-2 text-sm text-white/45">Programme immobilier fictif</p>
          </div>
          <div className="max-w-[360px] text-sm leading-relaxed text-white/45">
            <p>Ce site est un concept imaginé par Berlo pour montrer ce que votre site pourrait devenir.</p>
            <p className="mt-2">
              <Link href="/mentions-legales" className="hover:text-white">Mentions légales</Link> ·{" "}
              <Link href="/politique-de-confidentialite" className="hover:text-white">Confidentialité</Link> ·{" "}
              <Link href="/politique-cookies" className="hover:text-white">Cookies</Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
