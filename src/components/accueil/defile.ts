import { useEffect, useRef } from "react";

/** Donne à une section qui reste à l'écran son avancement (0 à 1), adouci, à chaque image où il change. `suivre` répond vrai s'il lui faut encore une image. */
export function useDefile<T extends HTMLElement>(suivre: (el: T, p: number, dt: number) => boolean | void) {
  const ref = useRef<T>(null), f = useRef(suivre);
  f.current = suivre;
  useEffect(() => {
    const el = ref.current!, calme = matchMedia("(prefers-reduced-motion: reduce)").matches, vite = matchMedia("(pointer: coarse)").matches ? 18 : 10;
    let p = -1, cible = 0, raf = 0, avant = 0;
    const tour = (t: number) => {
      raf = 0;
      const dt = Math.min(0.05, (t - avant) / 1000 || 0.016);
      avant = t;
      p = p < 0 || calme ? cible : p + (cible - p) * (1 - Math.exp(-dt * vite));
      if (Math.abs(cible - p) < 0.0002) p = cible;
      const encore = f.current(el, p, calme ? 9 : dt);
      if (p !== cible || encore) raf = requestAnimationFrame(tour);
    };
    const lire = () => {
      const q = el.getBoundingClientRect(), long = q.height - innerHeight;
      if (q.bottom < -200 || q.top > innerHeight + 200) { if (p >= 0) return; }
      const c = Math.min(1, Math.max(0, -q.top / long));
      if (c === cible && p >= 0) return;
      cible = c;
      if (!raf) raf = requestAnimationFrame(tour);
    };
    lire();
    addEventListener("scroll", lire, { passive: true });
    addEventListener("resize", lire);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", lire); removeEventListener("resize", lire); };
  }, []);
  return ref;
}
export const seg = (x: number, a: number, b: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
