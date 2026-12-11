import Link from "next/link";
import Reveal from "./Reveal";
import { CafePreview } from "./demos/CafeCanvas";
import { TowerPreview } from "./demos/TowerCanvas";

const items = [
  {
    href: "/demos/cafe",
    kind: "Torréfacteur · Coffee shop",
    name: "Maison Ondine",
    text: "Du grain à la tasse, la séquence se dévoile au scroll. En bas de page, un mini-jeu offre un cookie.",
    tags: ["Séquence au scroll", "Mini-jeu de marque"],
    Preview: CafePreview,
  },
  {
    href: "/demos/immobilier",
    kind: "Promoteur · Agence immobilière",
    name: "Les Jardins d'Aurore",
    text: "La résidence sort de terre étage par étage, puis la nuit tombe et les fenêtres s'allument.",
    tags: ["Scène 3D", "Jour → nuit", "Choix de l'étage"],
    Preview: TowerPreview,
  },
];

const features = [
  { t: "Séquence au scroll", d: "Une histoire qui se dévoile image par image pendant que le visiteur descend." },
  { t: "Scène 3D", d: "Votre lieu ou votre produit en relief, éclairé comme au cinéma." },
  { t: "Mini-jeu de marque", d: "Le visiteur joue, gagne une réduction, et vient la dépenser chez vous." },
];

export default function Experiences() {
  return (
    <>
      <div className="grid gap-5 lg:grid-cols-2">
        {items.map(({ href, kind, name, text, tags, Preview }, i) => (
          <Reveal key={href} delay={i * 90}>
            <Link href={href} className="group block overflow-hidden rounded-2xl border border-white/12 bg-black transition-colors hover:border-white/30">
              <div className="relative aspect-[16/11] overflow-hidden">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03]">
                  <Preview />
                </div>
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/50 px-3 py-1 font-mono text-[11px] text-white/80 backdrop-blur">Démo en direct</span>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-[12px] uppercase tracking-[.22em] text-white/60">{kind}</p>
                  <p className="mt-1 font-serif text-[clamp(28px,3.4vw,40px)] italic leading-tight">{name}</p>
                </div>
              </div>
              <div className="flex flex-col gap-4 border-t border-white/10 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6">
                <div>
                  <p className="max-w-[420px] text-[14.5px] leading-relaxed text-muted">{text}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {tags.map((t) => (
                      <span key={t} className="rounded-full border border-white/12 px-2.5 py-1 font-mono text-[11px] text-white/70">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="btn btn-primary shrink-0 !h-10 text-sm">
                  Ouvrir la démo <span aria-hidden className="transition-transform group-hover:translate-x-0.5">↗</span>
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
      <Reveal className="card mt-5 grid gap-6 p-6 sm:grid-cols-3 sm:p-7">
        {features.map((f, i) => (
          <div key={f.t}>
            <p className="font-mono text-xs text-dim">0{i + 1}</p>
            <p className="mt-2 font-medium">{f.t}</p>
            <p className="mt-1 text-[14px] leading-relaxed text-muted">{f.d}</p>
          </div>
        ))}
      </Reveal>
    </>
  );
}
