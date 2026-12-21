"use client";

import { useEffect, useRef, useState } from "react";

/* Animation du pilier « Être trouvé », en 16:9 : une recherche tapée, l'annonce de l'entreprise d'exemple
   en tête des résultats, le clic, puis son site qui s'ouvre. Décorative (cachée aux lecteurs d'écran dans
   la carte), sans logo de moteur de recherche, aucun chiffre. Entreprise d'exemple : Maison Lumière, Lille. */

const QUERY = "restaurant lille centre";

/* Étapes : 1 frappe, 2 résultats, 3 survol de l'annonce, 4 clic, 5 site ouvert. */
type Step = 1 | 2 | 3 | 4 | 5;

const BOKEH = [
  { x: "12%", y: "18%", s: "16cqw", o: 0.35 },
  { x: "58%", y: "8%", s: "22cqw", o: 0.45 },
  { x: "82%", y: "34%", s: "14cqw", o: 0.3 },
  { x: "36%", y: "40%", s: "10cqw", o: 0.25 },
];

export default function SearchMock() {
  const root = useRef<HTMLDivElement>(null);
  const [typed, setTyped] = useState(0);
  const [step, setStep] = useState<Step>(1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(QUERY.length);
      setStep(3);
      return;
    }
    let timers: number[] = [];
    let running = false;
    const clear = () => {
      timers.forEach((t) => clearTimeout(t));
      timers = [];
    };
    const at = (ms: number, f: () => void) => {
      timers.push(window.setTimeout(f, ms));
    };
    const run = () => {
      clear();
      setTyped(0);
      setStep(1);
      let t = 700;
      for (let i = 1; i <= QUERY.length; i++) {
        at(t, () => setTyped(i));
        t += 60 + (i % 4) * 22;
      }
      at(t + 400, () => setStep(2));
      at(t + 1500, () => setStep(3));
      at(t + 2550, () => setStep(4));
      at(t + 2950, () => setStep(5));
      at(t + 5900, run);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !running) {
          running = true;
          run();
        } else if (!e.isIntersecting && running) {
          running = false;
          clear();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(root.current!);
    return () => {
      io.disconnect();
      clear();
    };
  }, []);

  const results = step >= 2;
  const show = (delay: number) => ({
    opacity: results ? 1 : 0,
    transform: results ? "none" : "translateY(2cqw)",
    transition: "opacity .5s, transform .5s cubic-bezier(.2,.8,.2,1)",
    transitionDelay: results ? `${delay}ms` : "0ms",
  });

  return (
    <div ref={root} className="@container absolute inset-0 overflow-hidden bg-[#131315]">
      <div className="absolute inset-x-[5%] top-[7%]">
        <div className={`flex h-[11cqw] items-center gap-[2.4cqw] rounded-full border px-[3.6cqw] transition-colors duration-300 ${step === 1 ? "border-white/30 bg-[#26262a]" : "border-white/10 bg-[#1e1e21]"}`}>
          <svg viewBox="0 0 24 24" className="size-[3.6cqw] shrink-0 text-white/50" fill="none" stroke="currentColor" strokeWidth="2.4">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <span className={`truncate text-[3.4cqw] text-white ${step === 1 ? "caret" : ""}`}>{QUERY.slice(0, typed)}</span>
        </div>

        <div className="mt-[3.6cqw] space-y-[2.6cqw]">
          <div
            className="rounded-[1.8cqw] p-[2cqw]"
            style={{
              ...show(0),
              background: step >= 3 ? "rgba(255,255,255,.06)" : "transparent",
              boxShadow: step >= 3 ? "0 0 0 1px rgba(143,211,255,.5), 0 0 40px -8px rgba(143,211,255,.6)" : "none",
            }}
          >
            <p className="text-[2.3cqw] font-semibold text-white">Sponsorisé</p>
            <p className="mt-[0.5cqw] text-[2.3cqw] text-white/55">maison-lumiere.fr</p>
            <p className={`mt-[0.3cqw] text-[3.4cqw] leading-tight text-[#8ab4f8] ${step >= 3 ? "underline underline-offset-2" : ""}`}>
              Maison Lumière | Réservez votre table ce soir
            </p>
            <p className="mt-[0.5cqw] text-[2.3cqw] text-white/45">Cuisine de saison au centre de Lille, réservation en ligne.</p>
          </div>
          {[0, 1].map((i) => (
            <div key={i} className="px-[2cqw]" style={show(160 + i * 120)}>
              <span className="block h-[1.4cqw] w-[22%] rounded bg-white/15" />
              <span className="mt-[1.2cqw] block h-[2cqw] w-[58%] rounded bg-[#8ab4f8]/35" />
              <span className="mt-[1.2cqw] block h-[1.4cqw] w-[80%] rounded bg-white/10" />
            </div>
          ))}
        </div>
      </div>

      {/* Curseur, puis onde du clic sur le titre de l'annonce */}
      <svg
        viewBox="0 0 24 24"
        className="absolute size-[5cqw] drop-shadow-[0_2px_4px_rgba(0,0,0,.7)]"
        style={{
          left: step >= 3 ? "40%" : "84%",
          top: step >= 3 ? "50%" : "94%",
          opacity: step >= 2 && step < 5 ? 1 : 0,
          transform: step === 4 ? "scale(.8)" : "none",
          transition: `left ${step === 3 ? 900 : 250}ms cubic-bezier(.4,0,.2,1), top ${step === 3 ? 900 : 250}ms cubic-bezier(.4,0,.2,1), opacity .3s, transform .15s`,
        }}
      >
        <path d="M4 2l15 9-6.5 1.5L10 19z" fill="white" stroke="black" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
      {step === 4 && (
        <span
          className="absolute size-[9cqw] rounded-full border-2 border-[#8fd3ff]"
          style={{ left: "40.5%", top: "51%", animation: "search-ripple .5s ease-out forwards" }}
        />
      )}

      {/* Le site de l'entreprise s'ouvre */}
      <div
        className="absolute inset-0 flex flex-col bg-[#0d0d10]"
        style={{
          opacity: step === 5 ? 1 : 0,
          transform: step === 5 ? "none" : "translateY(100%)",
          transition: "transform .7s cubic-bezier(.2,.8,.2,1), opacity .5s",
        }}
      >
        <div className="flex items-center gap-[1cqw] border-b border-white/10 px-[3cqw] py-[1.8cqw]">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-[1.4cqw] rounded-full bg-white/20" />
          ))}
          <span className="ml-[2cqw] rounded-full bg-white/[.06] px-[2cqw] py-[0.4cqw] font-mono text-[2cqw] text-white/55">maison-lumiere.fr</span>
        </div>
        <div className="relative flex-1 overflow-hidden p-[5cqw]" style={{ background: "linear-gradient(160deg,#3a1f12,#1a0f0b 55%,#0d0d10)" }}>
          {BOKEH.map((b) => (
            <span
              key={b.x}
              className="absolute rounded-full blur-[2cqw]"
              style={{ left: b.x, top: b.y, width: b.s, height: b.s, opacity: b.o, background: "radial-gradient(circle,#ffd27a,transparent 70%)" }}
            />
          ))}
          <div className="relative flex h-full flex-col justify-end">
            <p className="text-[2.3cqw] text-white/60">Restaurant à Lille</p>
            <p className="mt-[0.8cqw] max-w-[75%] text-[5.6cqw] font-semibold leading-[1.02] tracking-[-0.03em] text-white">Une table qu&apos;on n&apos;oublie pas.</p>
            <span className="mt-[2.4cqw] w-fit rounded-full px-[3cqw] py-[1.4cqw] text-[2.4cqw] font-semibold text-black" style={{ background: "linear-gradient(90deg,#ffd27a,#ff9f5a)" }}>
              Réserver une table
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
