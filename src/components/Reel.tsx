"use client";

import { useEffect, useRef, useState } from "react";

/** Mini « Reel » vertical en motion design, entièrement en code. */
const SCENES = [
  { k: "Votre marque", t: "Votre logo, en 3D.", s: "En ouverture de chaque vidéo", a: "#7928ca", b: "#ff0080" },
  { k: "Ce mois-ci", t: "Votre offre du moment.", s: "Claire, rythmée, mémorable", a: "#FF7A45", b: "#FFD27A" },
  { k: "Nouveauté", t: "Votre produit phare.", s: "Mis en scène en 3D", a: "#007cf0", b: "#00dfd8" },
  { k: "Passez à l'action", t: "Réservez en 1 clic.", s: "Lien dans la bio", a: "#ff4d4d", b: "#f9cb28" },
];

export default function Reel() {
  const [i, setI] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Sur téléphone, les scènes ne défilent que lorsque le Reel est à l'écran.
    const small = window.innerWidth < 768;
    let inView = !small;
    const io = small ? new IntersectionObserver(([e]) => (inView = e.isIntersecting)) : null;
    if (io && rootRef.current) io.observe(rootRef.current);
    const id = window.setInterval(() => {
      if (inView) setI((v) => (v + 1) % SCENES.length);
    }, 2400);
    return () => {
      io?.disconnect();
      window.clearInterval(id);
    };
  }, []);
  const s = SCENES[i];
  return (
    <div ref={rootRef} className="relative mx-auto aspect-[9/16] w-full max-w-[300px] overflow-hidden rounded-[34px] border border-white/15 bg-black p-2 shadow-[0_40px_120px_-30px_rgba(121,40,202,.6)]">
      <div className="relative h-full w-full overflow-hidden rounded-[26px]">
        <div key={`bg${i}`} className="absolute inset-0 animate-[fadeIn_.6s_ease]" style={{ background: `radial-gradient(120% 80% at 30% 20%, ${s.a}, transparent 60%), radial-gradient(100% 70% at 80% 90%, ${s.b}, transparent 60%), #050505` }} />
        <div className="grid-bg absolute inset-0 opacity-30" />
        <div
          aria-hidden
          className="absolute left-1/2 top-[30%] size-40 -translate-x-1/2 rounded-full"
          style={{ background: `conic-gradient(from 0deg, ${s.a}, ${s.b}, ${s.a})`, animation: "blob 6s ease-in-out infinite", filter: "blur(.5px)", boxShadow: `0 0 80px ${s.a}` }}
        />
        <div key={`tx${i}`} className="absolute inset-x-5 bottom-16">
          <p className="mb-2 inline-block rounded-full bg-white px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-black animate-[rise_.5s_cubic-bezier(.2,.8,.2,1)_both]">
            {s.k}
          </p>
          <p className="text-[30px] font-semibold leading-[1] tracking-[-0.04em] animate-[rise_.6s_.08s_cubic-bezier(.2,.8,.2,1)_both]">{s.t}</p>
          <p className="mt-2 text-sm text-white/75 animate-[rise_.6s_.16s_cubic-bezier(.2,.8,.2,1)_both]">{s.s}</p>
        </div>
        <div className="absolute inset-x-5 top-4 flex gap-1">
          {SCENES.map((_, j) => (
            <span key={j} className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/25">
              <span
                key={`p${i}${j}`}
                className="block h-full origin-left bg-white"
                style={{
                  transform: j < i ? "scaleX(1)" : "scaleX(0)",
                  animation: j === i ? "grow 2.4s linear forwards" : undefined,
                }}
              />
            </span>
          ))}
        </div>
        <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-[11px] text-white/70">
          <span>@votre-entreprise</span>
          <span className="font-mono">9:16</span>
        </div>
      </div>
    </div>
  );
}
