"use client";

import { useEffect, useRef } from "react";

/* Maquettes du pilier « Être choisi ». Décoratives (cachées aux lecteurs d'écran dans la carte),
   sur une entreprise d'exemple : Maison Lumière, restaurant à Lille. Aucun chiffre. */

const PHONE_ICON =
  "M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8Z";

function Phone({ className = "" }: { className?: string }) {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d={PHONE_ICON} />
    </svg>
  );
}

/** Un téléphone : la page défile, la barre « Appeler maintenant » reste en bas, un doigt appuie, l'appel part. */
export function CallMock() {
  const loop = "9s ease-in-out infinite";
  return (
    <div className="absolute inset-0 grid place-items-center">
      <div className="relative h-[236px] w-[150px] rounded-[26px] border border-white/15 bg-[#0b0b0d] p-1.5 shadow-[0_30px_80px_-30px_rgba(255,77,77,.45)]">
        <div className="relative h-full w-full overflow-hidden rounded-[20px] bg-[#121214]">
          {/* La page du restaurant, qui défile */}
          <div className="absolute inset-x-0 top-0" style={{ animation: `call-scroll ${loop}` }}>
            <div className="flex items-center justify-between px-3 pt-3">
              <span className="text-[9px] font-semibold tracking-tight">Maison Lumière</span>
              <span className="h-1 w-4 rounded bg-white/30" />
            </div>
            <div className="mx-3 mt-2 h-16 rounded-lg" style={{ background: "linear-gradient(135deg,#ff7a45,#ffd27a)" }} />
            <div className="mx-3 mt-2 flex items-center gap-1 text-[9px]">
              <span className="tracking-[1px] text-[#f9cb28]">★★★★★</span>
              <span className="text-white/60">Avis Google</span>
            </div>
            <div className="mx-3 mt-2 space-y-1">
              <span className="block h-1 w-full rounded bg-white/15" />
              <span className="block h-1 w-4/5 rounded bg-white/15" />
            </div>
            <div className="mx-3 mt-3 rounded-lg border border-white/10 p-2">
              <p className="text-[8px] font-semibold">Votre devis en 3 champs</p>
              {["Nom", "Téléphone", "Date"].map((f) => (
                <span key={f} className="mt-1.5 flex h-4 items-center rounded bg-white/[.06] px-1.5 text-[7px] text-white/45">
                  {f}
                </span>
              ))}
              <span className="mt-1.5 flex h-4 items-center justify-center rounded text-[7px] font-semibold text-black" style={{ background: "linear-gradient(90deg,#ff7a45,#ffd27a)" }}>
                Envoyer
              </span>
            </div>
            <div className="mx-3 mt-3 h-14 rounded-lg bg-white/[.05]" />
            <div className="mx-3 mt-2 space-y-1 pb-16">
              <span className="block h-1 w-full rounded bg-white/15" />
              <span className="block h-1 w-3/5 rounded bg-white/15" />
            </div>
          </div>

          {/* La barre d'appel, toujours visible */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#121214] via-[#121214]/95 to-transparent px-2 pb-2 pt-7">
            <div className="relative flex h-8 items-center justify-center overflow-hidden rounded-full bg-white text-[10px] font-semibold text-black">
              <span className="absolute inset-0 bg-[#3ddc84]" style={{ animation: `call-on ${loop}` }} />
              <span className="relative flex items-center gap-1" style={{ animation: `call-off ${loop}` }}>
                <Phone /> Appeler maintenant
              </span>
              <span className="absolute inset-0 flex items-center justify-center gap-1" style={{ animation: `call-on ${loop}` }}>
                <Phone /> Appel en cours…
              </span>
            </div>
            <span
              className="pointer-events-none absolute bottom-2.5 left-1/2 -ml-4 size-8 rounded-full bg-white/60"
              style={{ animation: `call-tap ${loop}` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

const BILAN = [
  { k: "Ce qui a progressé", v: "la page « Privatisation » sort sur Google pour « privatiser un restaurant à Lille ».", c: "#3ddc84" },
  { k: "Ce qui a amené des contacts", v: "le bouton d'appel et la fiche Google.", c: "#f9cb28" },
  { k: "Le mois prochain", v: "une page pour les repas d'entreprise.", c: "#8fd3ff" },
];

/** Le message de bilan mensuel : les trois lignes arrivent l'une après l'autre quand la carte apparaît. */
export function BilanMock() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Sans JavaScript, ou déjà à l'écran au chargement : tout reste affiché, sans animation.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add("bilan-wait");
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.classList.add("bilan-play");
        io.disconnect();
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="absolute inset-0 flex items-center justify-center p-4">
      <div className="w-full max-w-[360px] rounded-2xl border border-white/10 bg-white/[.03] p-3.5 text-left">
        <div className="flex items-center gap-2.5">
          <span className="grid size-7 shrink-0 place-items-center rounded-full text-[11px] font-bold text-black" style={{ background: "linear-gradient(135deg,#f9cb28,#ff4d4d)" }}>
            L
          </span>
          <div className="min-w-0 leading-tight">
            <p className="text-[12px] font-semibold">Loïc, Berlo</p>
            <p className="truncate text-[10.5px] text-dim">Bilan de novembre : Maison Lumière (exemple)</p>
          </div>
        </div>
        <ul className="mt-3 space-y-2">
          {BILAN.map((b, i) => (
            <li key={b.k} className="bilan-row flex gap-2 text-[11.5px] leading-snug" style={{ animationDelay: `${0.25 + i * 0.45}s` }}>
              <span className="mt-[5px] size-1.5 shrink-0 rounded-full" style={{ background: b.c }} />
              <span className="text-white/75">
                <strong className="font-semibold text-white">{b.k} :</strong> {b.v}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
