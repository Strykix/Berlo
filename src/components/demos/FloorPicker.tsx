"use client";

import { useState } from "react";

const FLOORS = [
  { n: "Rez-de-jardin", lots: 4, typo: "T2 · T3", surf: "45 à 68 m²", ext: "Jardin privatif de 30 à 60 m²", vue: "Jardin intérieur" },
  { n: "1er étage", lots: 4, typo: "T2 · T3", surf: "44 à 67 m²", ext: "Balcon filant", vue: "Jardin et rue arborée" },
  { n: "2e étage", lots: 4, typo: "T3 · T4", surf: "64 à 86 m²", ext: "Balcon filant", vue: "Jardin, exposition sud-ouest" },
  { n: "3e étage", lots: 4, typo: "T3 · T4", surf: "64 à 86 m²", ext: "Balcon filant", vue: "Dégagée, sud-ouest" },
  { n: "4e étage", lots: 4, typo: "T3 · T4", surf: "65 à 87 m²", ext: "Balcon filant", vue: "Dégagée sur la ville" },
  { n: "5e étage", lots: 4, typo: "T4", surf: "84 à 88 m²", ext: "Balcon filant", vue: "Panoramique" },
  { n: "Attique", lots: 4, typo: "T4 · T5", surf: "98 à 118 m²", ext: "Terrasse de 35 à 50 m²", vue: "Panoramique, plein ciel" },
];

/** « Choisissez votre étage » : une façade cliquable. */
export default function FloorPicker() {
  const [sel, setSel] = useState(3);
  const f = FLOORS[sel];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
      <div className="mx-auto w-full max-w-[460px]">
        <div className="flex flex-col-reverse gap-1.5 rounded-[24px] border border-white/10 bg-white/[.03] p-4" role="radiogroup" aria-label="Étages de la résidence">
          {FLOORS.map((fl, i) => (
            <button
              key={fl.n}
              type="button"
              role="radio"
              aria-checked={sel === i}
              onClick={() => setSel(i)}
              className={`group relative flex h-12 items-center justify-between rounded-lg border px-4 text-left text-[13px] transition-all ${
                sel === i ? "border-[#e8c9a0] bg-[#e8c9a0]/15 text-white" : "border-white/10 text-white/60 hover:border-white/30 hover:text-white"
              }`}
            >
              <span>{fl.n}</span>
              <span className="flex gap-1">
                {Array.from({ length: 8 }).map((_, k) => (
                  <i key={k} className={`h-5 w-2 rounded-[2px] transition-colors ${sel === i ? "bg-[#ffd59a]" : "bg-white/15 group-hover:bg-white/25"}`} />
                ))}
              </span>
            </button>
          ))}
          <div className="mt-1 h-2 rounded-full bg-[#8fa774]/40" aria-hidden />
        </div>
      </div>
      <div aria-live="polite">
        <p className="text-[12px] uppercase tracking-[.3em] text-[#e8c9a0]">{f.lots} appartements disponibles</p>
        <p className="mt-3 font-[family-name:var(--font-display)] text-[clamp(44px,6vw,80px)] leading-none text-white">{f.n}</p>
        <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6 text-[15px]">
          {[
            ["Typologies", f.typo],
            ["Surfaces", f.surf],
            ["Extérieur", f.ext],
            ["Vue", f.vue],
          ].map(([k, val]) => (
            <div key={k} className="border-t border-white/10 pt-3">
              <dt className="text-[12px] uppercase tracking-[.2em] text-white/45">{k}</dt>
              <dd className="mt-1.5 text-white/90">{val}</dd>
            </div>
          ))}
        </dl>
        <a href="#rdv" className="mt-9 inline-flex rounded-full bg-[#e8c9a0] px-6 py-3 text-[15px] font-medium text-[#141a26] transition-transform hover:scale-[1.03]">
          Recevoir les plans de cet étage
        </a>
      </div>
    </div>
  );
}
