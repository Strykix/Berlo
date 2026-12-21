"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { clamp, ease } from "@/lib/anim";

/** 0 → 1 → 0 sur la plage [a,b] avec des fondus de largeur f */
const band = (p: number, a: number, b: number, f = 0.07) =>
  ease(clamp((p - a) / f)) * (b >= 1 ? 1 : 1 - ease(clamp((p - (b - f)) / f)));

/** Les trois messages du haut de page, pilotés par le scroll. */
export default function Hero() {
  const wrapRef = useRef<HTMLElement>(null);
  const s1 = useRef<HTMLDivElement>(null);
  const s2 = useRef<HTMLDivElement>(null);
  const s3 = useRef<HTMLDivElement>(null);
  const words = useRef<(HTMLSpanElement | null)[]>([]);
  const bar = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current!;
    let raf = 0;
    let lastP = -1;

    const progress = () => {
      const r = wrap.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      return total > 0 ? clamp(-r.top / total) : 0;
    };

    const applyText = (p: number) => {
      const a1 = band(p, -1, 0.28);
      const a2 = band(p, 0.3, 0.66);
      const a3 = band(p, 0.68, 1);
      if (s1.current) {
        s1.current.style.opacity = String(a1);
        s1.current.style.transform = `translateY(${(1 - a1) * -30}px)`;
        s1.current.style.pointerEvents = a1 > 0.5 ? "auto" : "none";
      }
      if (s2.current) {
        s2.current.style.opacity = String(a2);
        s2.current.style.pointerEvents = a2 > 0.5 ? "auto" : "none";
      }
      words.current.forEach((el, i) => {
        if (!el) return;
        const k = ease(clamp((p - (0.33 + i * 0.07)) / 0.06));
        el.style.opacity = String(0.12 + 0.88 * k);
        el.style.filter = `blur(${(1 - k) * 8}px)`;
        el.style.transform = `translateY(${(1 - k) * 18}px)`;
      });
      if (s3.current) {
        s3.current.style.opacity = String(a3);
        s3.current.style.transform = `translateY(${(1 - a3) * 30}px)`;
        s3.current.style.pointerEvents = a3 > 0.5 ? "auto" : "none";
      }
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      if (hint.current) hint.current.style.opacity = String(1 - clamp(p / 0.06));
    };

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const p = progress();
      if (p === lastP) return;
      lastP = p;
      applyText(p);
    };
    // Sur téléphone, on ne recalcule qu'au défilement ou au redimensionnement, au lieu de 60 fois par seconde.
    const small = window.innerWidth < 768;
    const update = () => {
      raf = 0;
      const p = progress();
      if (p === lastP) return;
      lastP = p;
      applyText(p);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    if (small) {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      update();
    } else {
      raf = requestAnimationFrame(frame);
    }

    // Clavier : un lien qui reçoit le focus dans une étape encore invisible amène le défilement
    // jusqu'à cette étape, pour que le focus soit toujours visible (aucun effet à la souris).
    const onFocus = (e: FocusEvent) => {
      const t = e.target as Node;
      const at = s1.current?.contains(t) ? 0 : s3.current?.contains(t) ? 0.84 : null;
      if (at === null || Math.abs(progress() - at) < 0.05) return;
      const r = wrap.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + r.top + at * (r.height - window.innerHeight), behavior: "instant" });
    };
    wrap.addEventListener("focusin", onFocus);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      wrap.removeEventListener("focusin", onFocus);
    };
  }, []);

  const triple = ["Être vu.", "Être trouvé.", "Être choisi."];
  const grads = ["g-1", "g-2", "g-3"];

  return (
    <section ref={wrapRef} className="relative h-[280vh]" aria-label="Présentation" data-orb-hero>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Grille (la boule 3D est dans <Orb />, fixée derrière tout le site) */}
        <div aria-hidden className="grid-bg mask-radial pointer-events-none absolute inset-0 opacity-70" />

        {/* Étape 1 */}
        <div ref={s1} className="absolute inset-0 flex items-end pb-[max(9vh,76px)] lg:items-center lg:pb-0">
          <div className="wrap">
            <div className="max-w-[640px]">
              <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/50 px-3.5 py-1.5 text-[13px] text-muted backdrop-blur">
                <span className="pulse-dot" /> Studio web · SEO · motion 3D pour PME et indépendants
              </p>
              <h1 className="text-[clamp(40px,7.4vw,84px)] font-semibold leading-[0.98] tracking-[-0.045em]">
                Votre site devient
                <br />
                <span className="g-2 gt">votre meilleur commercial.</span>
              </h1>
              <p className="mt-6 max-w-[520px] text-[17px] leading-relaxed text-muted sm:text-lg">
                Sites 3D nouvelle génération, référencement <strong className="font-medium text-white">SEO · SEA · GEO</strong> et vidéos motion 3D pour vos réseaux. Un seul interlocuteur, un seul objectif : vous amener de nouveaux clients.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="#direct" className="btn btn-primary">
                  Voir votre site en direct <span aria-hidden>→</span>
                </Link>
                <Link href="#contact" className="btn btn-ghost">
                  Réserver un appel
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Étape 2 */}
        <div ref={s2} className="pointer-events-none absolute inset-0 grid place-items-center opacity-0" aria-hidden>
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_60%_48%_at_50%_50%,rgba(0,0,0,.78),rgba(0,0,0,.35)_55%,transparent_80%)]" />
          <div className="wrap relative text-center [text-shadow:0_4px_40px_rgba(0,0,0,.55)]">
            <p className="eyebrow mb-6">La méthode en trois mots</p>
            <p className="text-[clamp(44px,10vw,132px)] font-semibold leading-[0.95] tracking-[-0.05em]">
              {triple.map((t, i) => (
                <span key={t} ref={(el) => { words.current[i] = el; }} className={`${grads[i]} gt gt-accent block will-change-transform`}>
                  {t}
                </span>
              ))}
            </p>
          </div>
        </div>

        {/* Étape 3 */}
        <div ref={s3} className="pointer-events-none absolute inset-0 grid place-items-center opacity-0">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_60%_48%_at_50%_50%,rgba(0,0,0,.78),rgba(0,0,0,.35)_55%,transparent_80%)]" />
          <div className="wrap relative text-center [text-shadow:0_4px_40px_rgba(0,0,0,.6)]">
            <p className="text-[clamp(34px,5.6vw,68px)] font-semibold leading-[1.02] tracking-[-0.04em]">
              Pas un site de plus.
              <br />
              <span className="text-white/75">Un système qui ramène des clients.</span>
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href="#systeme" className="btn btn-primary">
                Découvrir le système
              </Link>
              <Link href="#contact" className="btn btn-ghost">
                Parler de mon projet
              </Link>
            </div>
          </div>
        </div>

        {/* Indication de scroll + progression */}
        <div ref={hint} className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-muted lg:flex">
          <span className="eyebrow !text-[11px]">Faites défiler</span>
          <span className="block h-8 w-px animate-pulse bg-gradient-to-b from-white/70 to-transparent" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-px bg-white/5">
          <div ref={bar} className="h-px origin-left scale-x-0 bg-gradient-to-r from-[#007cf0] via-[#ff0080] to-[#f9cb28]" />
        </div>
      </div>
    </section>
  );
}
