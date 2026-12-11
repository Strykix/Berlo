"use client";

import { useEffect, useRef } from "react";
import { drawCafe } from "./cafeDraw";
import { clamp, ease } from "@/lib/anim";

/** Plages de défilement des trois chapitres de la séquence. */
const CHAPTER_RANGES = [
  [0.07, 0.34],
  [0.36, 0.66],
  [0.68, 1],
] as const;

const band = (p: number, a: number, b: number, f = 0.05) =>
  ease(clamp((p - a) / f)) * (b >= 1 ? 1 : 1 - ease(clamp((p - (b - f)) / f)));

const CHAPTERS = [
  { n: "01", t: "Le grain", d: "Des cafés de spécialité choisis chez les producteurs, torréfiés chaque mardi dans notre atelier." },
  { n: "02", t: "L'extraction", d: "Dix-huit grammes, neuf bars, vingt-cinq secondes. La précision d'un espresso fait ici." },
  { n: "03", t: "La signature", d: "Le geste de nos baristas, tasse après tasse. Le reste, c'est à vous de le goûter." },
];

/** Séquence cinématique pilotée par le scroll (section collante de 500vh). */
export function CafeSequence() {
  const wrap = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const chapters = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const c = canvas.current!;
    const ctx = c.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(wrap.current!);
    const t0 = performance.now();
    let sp = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const r = wrap.current!.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? clamp(-r.top / total) : 0;
      sp += (p - sp) * 0.12;
      if (Math.abs(p - sp) < 0.0005) sp = p;
      if (intro.current) {
        const a = 1 - ease(clamp(sp / 0.06));
        intro.current.style.opacity = String(a);
        intro.current.style.transform = `translateY(${-(1 - a) * 40}px)`;
      }
      chapters.current.forEach((el, i) => {
        if (!el) return;
        const k = band(sp, CHAPTER_RANGES[i][0], CHAPTER_RANGES[i][1]);
        el.style.opacity = String(k);
        el.style.transform = `translateY(${(1 - k) * 24}px)`;
      });
      if (!visible) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = c.clientWidth;
      const h = c.clientHeight;
      if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      const wide = w > 900;
      drawCafe(ctx, c.width, c.height, sp, reduce ? 0 : (now - t0) / 1000, wide ? { centerX: 0.64, centerY: 0.5, scale: 0.86 } : { centerX: 0.5, centerY: 0.38, scale: 1.05 });
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return (
    <section ref={wrap} className="relative h-[500vh]" aria-label="Du grain à la tasse">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(12,7,4,.75)_0%,rgba(12,7,4,.2)_45%,transparent_70%)] max-lg:bg-[linear-gradient(0deg,rgba(12,7,4,.92)_0%,rgba(12,7,4,.5)_35%,transparent_60%)]" />

        <div ref={intro} className="absolute inset-0 flex items-end pb-[12vh] lg:items-center lg:pb-0">
          <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
            <p className="mb-5 text-[12px] uppercase tracking-[.32em] text-[#d8a35d]">Torréfacteur · Coffee shop</p>
            <h1 className="font-[family-name:var(--font-display)] text-[clamp(46px,8vw,112px)] font-light leading-[0.95] tracking-[-0.02em] text-[#f3e7d3]">
              Torréfié ici.
              <br />
              <em className="text-[#d8a35d]">Servi avec soin.</em>
            </h1>
            <p className="mt-7 flex items-center gap-3 text-sm text-[#f3e7d3]/60">
              <span className="block h-px w-10 bg-[#d8a35d]/60" /> Faites défiler, le café se prépare
            </p>
          </div>
        </div>

        {CHAPTERS.map((ch, i) => (
          <div
            key={ch.n}
            ref={(el) => {
              chapters.current[i] = el;
            }}
            className="pointer-events-none absolute inset-0 flex items-end pb-[10vh] opacity-0 lg:items-center lg:pb-0"
          >
            <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
              <div className="max-w-[420px]">
                <p className="font-[family-name:var(--font-display)] text-[clamp(64px,9vw,120px)] font-light italic leading-none text-[#d8a35d]/90">{ch.n}</p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-[clamp(32px,4vw,52px)] leading-tight text-[#f3e7d3]">{ch.t}</h2>
                <p className="mt-4 text-[17px] leading-relaxed text-[#f3e7d3]/70">{ch.d}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Aperçu en boucle (carte de la page d'accueil du studio). */
export function CafePreview() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvas.current!;
    const ctx = c.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(c);
    const t0 = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = c.clientWidth;
      const h = c.clientHeight;
      if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      const t = (now - t0) / 1000;
      // Boucle de 10 s : 8 s de séquence, 2 s de pause sur la tasse finie
      const cyc = t % 10;
      const p = reduce ? 1 : ease(clamp(cyc / 8));
      drawCafe(ctx, c.width, c.height, p, reduce ? 0 : t, { centerX: 0.5, centerY: 0.5, scale: 0.95 });
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);
  return <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden />;
}
