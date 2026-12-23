"use client";

import { useEffect, useRef } from "react";

/** Le film d'un site de client, au format où il a été filmé. Il ne joue que lorsqu'on le voit. */
export default function Film({ nom, titre }: { nom: "dj" | "feu"; titre: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { v.controls = true; return; }
    const guet = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => { v.controls = true; }); else v.pause(); }, { threshold: 0.35 });
    guet.observe(v);
    return () => guet.disconnect();
  }, []);
  return (
    <video ref={ref} poster={`/accueil/${nom}.webp`} width={1280} height={800} muted loop playsInline preload="none" aria-label={titre}>
      <source src={`/accueil/${nom}.mp4`} type="video/mp4" />
    </video>
  );
}
