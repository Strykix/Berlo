"use client";

import { useEffect, useRef, useState } from "react";
import { createTower } from "./tower";
import { clamp, ease } from "@/lib/anim";

const band = (p: number, a: number, b: number, f = 0.05) =>
  ease(clamp((p - a) / f)) * (b >= 1 ? 1 : 1 - ease(clamp((p - (b - f)) / f)));

const CHAPTERS = [
  { n: "01", t: "Les fondations", d: "Sept étages posés au cœur d'un jardin arboré, à l'abri de la rue." },
  { n: "02", t: "La lumière", d: "Des appartements traversants, du T2 au T4, tous prolongés d'un balcon ou d'une terrasse." },
  { n: "03", t: "Chez vous", d: "Le soir venu, chaque fenêtre raconte une vie. Bientôt la vôtre." },
];

export function TowerSequence() {
  const wrap = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const chapters = useRef<(HTMLDivElement | null)[]>([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const c = canvas.current!;
    let tower: ReturnType<typeof createTower>;
    try {
      tower = createTower(c, { shiftRight: true, small: window.innerWidth < 768 });
    } catch {
      setFailed(true);
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onResize = () => tower.resize(c.clientWidth, c.clientHeight);
    onResize();
    window.addEventListener("resize", onResize);
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(wrap.current!);
    let raf = 0;
    let sp = 0;
    const t0 = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const r = wrap.current!.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? clamp(-r.top / total) : 0;
      sp += (p - sp) * 0.1;
      if (Math.abs(p - sp) < 0.0004) sp = p;
      if (intro.current) {
        const a = 1 - ease(clamp(sp / 0.06));
        intro.current.style.opacity = String(a);
        intro.current.style.transform = `translateY(${-(1 - a) * 40}px)`;
      }
      const ranges = [
        [0.07, 0.36],
        [0.38, 0.66],
        [0.68, 1],
      ];
      chapters.current.forEach((el, i) => {
        if (!el) return;
        const k = band(sp, ranges[i][0], ranges[i][1]);
        el.style.opacity = String(k);
        el.style.transform = `translateY(${(1 - k) * 24}px)`;
      });
      if (!visible || document.hidden) return;
      tower.update(sp, reduce ? 0 : (now - t0) / 1000);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      tower.dispose();
    };
  }, []);

  return (
    <section ref={wrap} className="relative h-[520vh]" aria-label="La résidence se construit">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-[#e9ddd0]">
        <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden />
        {failed && <div className="absolute inset-0 bg-gradient-to-b from-[#9fbcd8] to-[#f6dcc2]" />}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(8,12,22,.72)_0%,rgba(8,12,22,.25)_38%,transparent_60%)] max-lg:bg-[linear-gradient(0deg,rgba(8,12,22,.85)_0%,rgba(8,12,22,.35)_38%,transparent_60%)]" />

        <div ref={intro} className="absolute inset-0 flex items-end pb-[12vh] lg:items-center lg:pb-0">
          <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
            <p className="mb-5 text-[12px] uppercase tracking-[.32em] text-white/80">Résidence neuve · 28 appartements</p>
            <h1 className="font-[family-name:var(--font-display)] text-[clamp(52px,8.5vw,124px)] leading-[0.92] text-white">
              Les Jardins
              <br />
              <em>d&apos;Aurore</em>
            </h1>
            <p className="mt-7 flex items-center gap-3 text-sm text-white/75">
              <span className="block h-px w-10 bg-white/60" /> Faites défiler, la résidence sort de terre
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
            <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8">
              <div className="max-w-[440px]">
                <p className="font-[family-name:var(--font-display)] text-[clamp(64px,9vw,120px)] italic leading-none text-white/90">{ch.n}</p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-[clamp(34px,4.2vw,56px)] leading-tight text-white">{ch.t}</h2>
                <p className="mt-4 text-[17px] leading-relaxed text-white/80">{ch.d}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Aperçu en boucle pour la carte de la page d'accueil du studio. */
export function TowerPreview() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvas.current!;
    // La scène 3D n'est construite qu'à l'approche de la carte (300 px avant), pas au chargement de l'accueil.
    let tower: ReturnType<typeof createTower> | null = null;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onResize = () => tower?.resize(c.clientWidth, c.clientHeight);
    window.addEventListener("resize", onResize);
    let visible = false;
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (!visible || tower) return;
        try {
          tower = createTower(c, { small: true, distance: 0.92 });
          onResize();
        } catch {
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(c);
    let raf = 0;
    const t0 = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const tw = tower;
      if (!tw || !visible || document.hidden) return;
      const t = (now - t0) / 1000;
      const cyc = t % 12;
      const p = reduce ? 1 : ease(clamp(cyc / 10));
      tw.update(p, reduce ? 0 : t);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      tower?.dispose();
    };
  }, []);
  return <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden />;
}
