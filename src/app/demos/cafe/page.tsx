import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { Fraunces } from "next/font/google";
import { CafeSequence } from "@/components/demos/CafeCanvas";
import BeanGame from "@/components/demos/BeanGame";
import Reveal from "@/components/Reveal";

const display = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-display" });

export const metadata: Metadata = pageMetadata({
  title: "Démo · Maison Ondine, torréfacteur",
  description: "Concept de site immersif pour un torréfacteur et coffee shop : séquence au scroll, carte, adresses et mini-jeu.",
  path: "/demos/cafe",
});

const menu = {
  "Les classiques": [
    ["Espresso", "2,20 €"],
    ["Cortado", "3,20 €"],
    ["Flat white", "4,00 €"],
    ["Filtre du moment", "4,50 €"],
  ],
  "Côté sucré": [
    ["Cookie noisette", "3,00 €"],
    ["Banana bread", "4,00 €"],
    ["Cheesecake vanille", "5,50 €"],
    ["Cannelé", "2,50 €"],
  ],
};

const places = [
  { n: "Le comptoir", q: "Centre-ville", h: "Tous les jours · 8h – 19h", d: "Le coffee shop : espresso, filtres et pâtisseries maison, au calme." },
  { n: "L'atelier", q: "Quartier des Halles", h: "Du mardi au samedi · 9h – 18h", d: "La torréfaction, la vente de grains au poids et les ateliers dégustation." },
];

export default function CafeDemo() {
  return (
    <div className={`${display.variable} film-grain bg-[#0c0704] text-[#f3e7d3]`}>
      <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-[#0c0704]/80 to-transparent">
        <nav className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 sm:px-8">
          <a href="#" className="font-[family-name:var(--font-display)] text-xl tracking-tight">
            Maison <em className="text-[#d8a35d]">Ondine</em>
          </a>
          <div className="hidden items-center gap-8 text-[13px] uppercase tracking-[.18em] text-[#f3e7d3]/70 md:flex">
            <a href="#adresses" className="hover:text-[#f3e7d3]">Adresses</a>
            <a href="#carte" className="hover:text-[#f3e7d3]">La carte</a>
            <a href="#jeu" className="hover:text-[#f3e7d3]">Le jeu</a>
          </div>
          <a href="#carte" className="rounded-full border border-[#d8a35d]/60 px-4 py-2 text-[13px] text-[#f3e7d3] transition-colors hover:bg-[#d8a35d] hover:text-[#1a0f07]">
            Commander
          </a>
        </nav>
      </header>

      <main id="contenu">
        <CafeSequence />

        <section id="adresses" className="mx-auto max-w-[1240px] px-5 py-28 sm:px-8 sm:py-36">
          <Reveal>
            <p className="text-[12px] uppercase tracking-[.3em] text-[#d8a35d]">Nos deux adresses</p>
            <h2 className="mt-4 max-w-[760px] font-[family-name:var(--font-display)] text-[clamp(38px,5.5vw,72px)] font-light leading-[1.02]">
              Un comptoir pour savourer, <em className="text-[#d8a35d]">un atelier pour torréfier.</em>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {places.map((p, i) => (
              <Reveal key={p.n} delay={i * 90} className="group rounded-[28px] border border-[#f3e7d3]/10 bg-gradient-to-b from-[#1d130c] to-[#120c08] p-8 transition-colors hover:border-[#d8a35d]/40 sm:p-10">
                <p className="text-[12px] uppercase tracking-[.25em] text-[#f3e7d3]/50">{p.q}</p>
                <p className="mt-3 font-[family-name:var(--font-display)] text-4xl">{p.n}</p>
                <p className="mt-4 text-[16px] leading-relaxed text-[#f3e7d3]/70">{p.d}</p>
                <p className="mt-8 flex items-center gap-3 text-[14px] text-[#d8a35d]">
                  <span className="block h-px w-8 bg-[#d8a35d]/60 transition-all group-hover:w-14" /> {p.h}
                </p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="carte" className="border-y border-[#f3e7d3]/10 bg-[#120c08]">
          <div className="mx-auto grid max-w-[1240px] gap-14 px-5 py-28 sm:px-8 sm:py-36 lg:grid-cols-[1fr_1.4fr]">
            <Reveal>
              <p className="text-[12px] uppercase tracking-[.3em] text-[#d8a35d]">La carte</p>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-[clamp(38px,5vw,64px)] font-light leading-[1.02]">
                Peu de choses, <em className="text-[#d8a35d]">bien faites.</em>
              </h2>
              <p className="mt-6 max-w-[380px] text-[16px] leading-relaxed text-[#f3e7d3]/65">Le filtre change chaque semaine selon les arrivages. Les pâtisseries sont faites le matin même.</p>
            </Reveal>
            <div className="grid gap-12 sm:grid-cols-2">
              {Object.entries(menu).map(([cat, items], i) => (
                <Reveal key={cat} delay={i * 90}>
                  <p className="font-[family-name:var(--font-display)] text-2xl italic text-[#d8a35d]">{cat}</p>
                  <ul className="mt-6 space-y-5">
                    {items.map(([n, prix]) => (
                      <li key={n} className="flex items-baseline gap-3 text-[17px]">
                        <span>{n}</span>
                        <span className="mb-1 flex-1 border-b border-dotted border-[#f3e7d3]/20" />
                        <span className="font-mono text-[14px] text-[#f3e7d3]/70">{prix}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="jeu" className="mx-auto max-w-[1100px] px-5 py-28 sm:px-8 sm:py-36">
          <Reveal className="mb-10 text-center">
            <p className="text-[12px] uppercase tracking-[.3em] text-[#d8a35d]">Une pause ?</p>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-[clamp(38px,5vw,64px)] font-light leading-[1.02]">
              Jouez, <em className="text-[#d8a35d]">le cookie est pour nous.</em>
            </h2>
          </Reveal>
          <Reveal>
            <BeanGame />
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-[#f3e7d3]/10">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-6 px-5 py-14 pb-28 sm:flex-row sm:items-end sm:justify-between sm:px-8">
          <div>
            <p className="font-[family-name:var(--font-display)] text-3xl">
              Maison <em className="text-[#d8a35d]">Ondine</em>
            </p>
            <p className="mt-2 text-sm text-[#f3e7d3]/50">Torréfacteur & coffee shop · entreprise fictive</p>
          </div>
          <div className="max-w-[360px] text-sm leading-relaxed text-[#f3e7d3]/50">
            <p>Ce site est un concept imaginé par Berlo pour montrer ce que votre site pourrait devenir.</p>
            <p className="mt-2">
              <Link href="/mentions-legales" className="hover:text-[#f3e7d3]">Mentions légales</Link> ·{" "}
              <Link href="/politique-de-confidentialite" className="hover:text-[#f3e7d3]">Confidentialité</Link> ·{" "}
              <Link href="/politique-cookies" className="hover:text-[#f3e7d3]">Cookies</Link>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
