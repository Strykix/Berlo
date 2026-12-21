"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Step = { t: string; d: string; m: string };

/**
 * Parcours client animé au défilement : une ligne se dessine, une comète avance dessus,
 * et chaque étape s'allume avec sa petite scène quand la comète l'atteint.
 * Sans JavaScript ou avec « réduire les animations », tout est affiché d'emblée.
 */
export default function Journey({ steps }: { steps: Step[] }) {
  const root = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const track = useRef<SVGPathElement>(null);
  const line = useRef<SVGPathElement>(null);
  const glow = useRef<SVGPathElement>(null);
  const comet = useRef<HTMLSpanElement>(null);
  const nodes = useRef<(HTMLSpanElement | null)[]>([]);
  const total = steps.length + 1; // + l'arrivée
  const [lit, setLit] = useState<number>(total); // tout allumé tant que le script n'a pas pris la main

  useEffect(() => {
    const el = root.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let L = 0;
    let ys: number[] = [];
    let raf = 0;
    let last = -1;

    const build = () => {
      const box = el.getBoundingClientRect();
      const pts = nodes.current.map((n) => {
        const r = n!.getBoundingClientRect();
        return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top };
      });
      ys = pts.map((p) => p.y);
      const wide = window.innerWidth >= 1024;
      const amp = wide ? 110 : 16;
      let d = `M ${pts[0].x} ${Math.max(0, pts[0].y - 80)} L ${pts[0].x} ${pts[0].y}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const s = i % 2 ? 1 : -1;
        const dy = b.y - a.y;
        d += ` C ${a.x + s * amp} ${a.y + dy * 0.3}, ${b.x + s * amp} ${b.y - dy * 0.3}, ${b.x} ${b.y}`;
      }
      svg.current!.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
      for (const p of [track.current!, line.current!, glow.current!]) p.setAttribute("d", d);
      L = line.current!.getTotalLength();
      for (const p of [line.current!, glow.current!]) p.style.strokeDasharray = `${L}`;
      last = -1;
    };

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = reduce ? 1 : Math.min(1, Math.max(0, (window.innerHeight * 0.62 - r.top) / r.height));
      if (Math.abs(p - last) < 0.0005) return;
      last = p;
      const len = L * Math.min(1, p * 1.04);
      for (const path of [line.current!, glow.current!]) path.style.strokeDashoffset = `${L - len}`;
      const pt = line.current!.getPointAtLength(len);
      comet.current!.style.transform = `translate(${pt.x}px, ${pt.y}px)`;
      comet.current!.style.opacity = p > 0.001 && p < 0.999 ? "1" : "0";
      let n = 0;
      for (const y of ys) if (pt.y >= y - 24) n++;
      setLit(n);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    build();
    update();
    const ro = new ResizeObserver(() => {
      build();
      update();
    });
    ro.observe(el);
    let listening = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !listening) {
          window.addEventListener("scroll", onScroll, { passive: true });
          listening = true;
          onScroll();
        } else if (!e.isIntersecting && listening) {
          window.removeEventListener("scroll", onScroll);
          listening = false;
        }
      },
      { rootMargin: "50% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const visuals: ReactNode[] = [<CallScene key="c" />, <DemoScene key="d" />, <BuildScene key="b" />, <LaunchScene key="l" />, <GrowthScene key="g" />];

  return (
    <div ref={root} className="relative">
      <svg ref={svg} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <linearGradient id="journey-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffd27a" />
            <stop offset="1" stopColor="#8fd3ff" />
          </linearGradient>
        </defs>
        <path ref={track} fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round" />
        <path ref={glow} fill="none" stroke="url(#journey-grad)" strokeWidth="10" strokeLinecap="round" opacity=".18" />
        <path ref={line} fill="none" stroke="url(#journey-grad)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <span
        ref={comet}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-20 -ml-2 -mt-2 size-4 rounded-full bg-white opacity-0 shadow-[0_0_14px_4px_rgba(255,210,122,.75),0_0_40px_10px_rgba(143,211,255,.35)]"
      />

      <ol className="relative space-y-16 lg:space-y-28">
        {steps.map((s, i) => {
          const on = lit > i;
          const right = i % 2 === 1;
          return (
            <li key={s.t} className="relative grid grid-cols-[40px_1fr] gap-x-4 lg:grid-cols-[1fr_120px_1fr] lg:gap-x-0">
              <span className="relative col-start-1 row-span-2 flex justify-center lg:col-start-2 lg:row-span-1 lg:items-center">
                <span
                  ref={(n) => {
                    nodes.current[i] = n;
                  }}
                  className={`relative z-10 grid size-10 place-items-center rounded-full border font-mono text-[13px] transition-all duration-500 lg:size-12 ${
                    on ? "border-[#ffd27a] bg-[#ffd27a] text-black shadow-[0_0_30px_rgba(255,210,122,.55)]" : "border-white/15 bg-black text-white/60"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>
              <div
                className={`col-start-2 transition-all duration-700 lg:row-start-1 lg:self-center ${right ? "lg:col-start-3 lg:pl-6" : "lg:col-start-1 lg:pr-6 lg:text-right"} ${
                  on ? "opacity-100" : "opacity-40"
                }`}
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-dim">{s.m}</p>
                <h3 className="mt-1.5 text-xl font-semibold tracking-tight sm:text-2xl">{s.t}</h3>
                <p className={`mt-2 max-w-[420px] text-[15px] leading-relaxed text-muted ${right ? "" : "lg:ml-auto"}`}>{s.d}</p>
              </div>
              <div
                aria-hidden
                data-on={on ? "1" : "0"}
                className={`journey-scene col-start-2 mt-5 w-full max-w-[400px] transition-all duration-700 lg:row-start-1 lg:mt-0 lg:self-center ${
                  right ? "lg:col-start-1 lg:justify-self-end lg:pr-6" : "lg:col-start-3 lg:pl-6"
                } ${on ? "translate-y-0 scale-100 opacity-100" : "translate-y-4 scale-[.97] opacity-0"}`}
              >
                {visuals[i]}
              </div>
            </li>
          );
        })}

        {/* Arrivée */}
        <li className="relative grid grid-cols-[40px_1fr] gap-x-4 lg:grid-cols-[1fr_120px_1fr] lg:gap-x-0">
          <span className="relative col-start-1 flex justify-center lg:col-start-2 lg:items-center">
            <span
              ref={(n) => {
                nodes.current[steps.length] = n;
              }}
              className={`relative z-10 size-5 rounded-full transition-all duration-700 ${lit > steps.length ? "scale-125 bg-white shadow-[0_0_40px_12px_rgba(255,210,122,.6)]" : "bg-white/20"}`}
            />
          </span>
          <div className={`col-start-2 transition-all duration-700 lg:col-start-1 lg:col-end-4 lg:row-start-2 lg:mt-8 lg:text-center ${lit > steps.length ? "opacity-100" : "opacity-40"}`}>
            <p className="text-[clamp(30px,4.6vw,52px)] font-semibold leading-[1.02] tracking-[-0.04em]">Vos premiers clients.</p>
            <div
              aria-hidden
              data-on={lit > steps.length ? "1" : "0"}
              className={`journey-scene mt-6 inline-block w-full max-w-[340px] text-left transition-all duration-700 ${lit > steps.length ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
            >
              <IncomingCall />
            </div>
          </div>
        </li>
      </ol>
    </div>
  );
}

/* ---------- Petites scènes (décoratives) ---------- */

function Frame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`card overflow-hidden rounded-2xl p-4 ${className}`}>{children}</div>;
}

function CallScene() {
  return (
    <Frame>
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-full text-sm font-bold text-black" style={{ background: "linear-gradient(135deg,#ffd27a,#8fd3ff)" }}>
          L
        </span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="text-[14px] font-semibold">Loïc, Berlo</p>
          <p className="text-[12px] text-dim">Appel découverte</p>
        </div>
        <span className="font-mono text-[13px] text-[#ffd27a]">20:00</span>
      </div>
      <div className="mt-4 flex h-10 items-center justify-center gap-1">
        {[0.5, 0.9, 0.6, 1, 0.7, 0.4, 0.85, 0.55, 0.95, 0.6, 0.75, 0.45].map((h, i) => (
          <span key={i} className="journey-eq w-1.5 rounded-full bg-[#8fd3ff]" style={{ height: `${h * 100}%`, animationDelay: `${i * 0.09}s` }} />
        ))}
      </div>
    </Frame>
  );
}

function DemoScene() {
  return (
    <Frame className="!p-0">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2 rounded-full bg-white/20" />
        ))}
        <span className="ml-2 font-mono text-[10px] text-dim">Visio</span>
      </div>
      <div className="relative p-3">
        <div className="rounded-xl p-3" style={{ background: "linear-gradient(135deg,#1d2a3a,#3a2e1a)" }}>
          <p className="text-[10px] text-white/60">Votre entreprise</p>
          <p className="mt-1 text-[15px] font-semibold leading-tight">Votre futur site, dans votre métier.</p>
          <span className="mt-2 inline-block rounded-full px-2.5 py-1 text-[10px] font-semibold text-black" style={{ background: "linear-gradient(90deg,#ffd27a,#8fd3ff)" }}>
            Prendre rendez-vous
          </span>
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-6 rounded-md bg-white/10" />
            ))}
          </div>
        </div>
        <span className="absolute bottom-5 right-5 grid size-9 place-items-center rounded-lg border border-white/20 bg-black/70 text-[11px] font-bold">L</span>
      </div>
    </Frame>
  );
}

function BuildScene() {
  const items = ["Design", "Textes", "3D", "Vidéo"];
  return (
    <Frame>
      <ul className="space-y-2.5">
        {items.map((t, i) => (
          <li key={t} className="flex items-center gap-2.5 text-[14px]">
            <span className="journey-tick grid size-5 place-items-center rounded-full border border-white/20" style={{ transitionDelay: `${0.25 + i * 0.3}s` }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
                <path d="m5 12 5 5 9-10" />
              </svg>
            </span>
            {t}
            <span className="ml-auto text-[11px] text-dim">validé par vous</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
        <span className="journey-fill block h-full origin-left rounded-full" style={{ background: "linear-gradient(90deg,#ffd27a,#8fd3ff)" }} />
      </div>
    </Frame>
  );
}

function LaunchScene() {
  return (
    <Frame>
      <div className="flex items-center gap-2 rounded-full border border-white/12 bg-white/[.04] px-3 py-2 text-[12px]">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="text-white/60" aria-hidden>
          <rect x="5" y="11" width="14" height="9" rx="2" />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
        </svg>
        <span className="truncate">votre-entreprise.fr</span>
        <span className="ml-auto shrink-0 rounded-full bg-[#3ddc84]/15 px-2 py-0.5 text-[10px] font-semibold text-[#3ddc84]">En ligne</span>
      </div>
      <div className="journey-rise mt-4" style={{ transitionDelay: ".35s" }}>
        <p className="text-[11px] text-white/50">votre-entreprise.fr</p>
        <p className="text-[15px] text-[#8ab4f8]">Votre entreprise, votre métier dans votre ville</p>
        <div className="mt-1.5 space-y-1">
          <span className="block h-1.5 w-full rounded bg-white/12" />
          <span className="block h-1.5 w-4/5 rounded bg-white/12" />
        </div>
      </div>
    </Frame>
  );
}

function GrowthScene() {
  return (
    <Frame>
      <div className="flex items-baseline justify-between">
        <p className="text-[14px] font-semibold">Bilan du mois</p>
        <p className="text-[11px] text-dim">appels, devis, positions</p>
      </div>
      <svg viewBox="0 0 300 90" className="mt-3 h-24 w-full" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="journey-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgba(255,210,122,.3)" />
            <stop offset="1" stopColor="rgba(255,210,122,0)" />
          </linearGradient>
        </defs>
        <path className="journey-area" d="M0 80 L40 72 L80 74 L120 60 L160 54 L200 40 L240 34 L300 12 L300 90 L0 90 Z" fill="url(#journey-area)" />
        <path className="journey-draw" d="M0 80 L40 72 L80 74 L120 60 L160 54 L200 40 L240 34 L300 12" fill="none" stroke="#ffd27a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
      </svg>
    </Frame>
  );
}

function IncomingCall() {
  return (
    <Frame>
      <div className="flex items-center gap-3">
        <span className="journey-ring grid size-10 shrink-0 place-items-center rounded-full bg-[#3ddc84] text-black">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8Z" />
          </svg>
        </span>
        <div className="min-w-0 leading-tight">
          <p className="text-[14px] font-semibold">Appel entrant</p>
          <p className="text-[12px] text-dim">Un client qui vous a trouvé sur Google</p>
        </div>
      </div>
    </Frame>
  );
}
