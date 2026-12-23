"use client";

import { useEffect } from "react";
import { bords } from "@/components/bords";

/** La barre du haut prend le ton (clair ou nuit) de la section qui passe dessous. */
export default function Ton() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>(".cl");
    if (!page) return;
    let guet: IntersectionObserver;
    const poser = () => {
      guet?.disconnect();
      // une ligne à mi-hauteur de la barre : la section qui la touche donne le ton
      guet = new IntersectionObserver((x) => { for (const e of x) if (e.isIntersecting) page.dataset.ton = (e.target as HTMLElement).dataset.ton; }, { rootMargin: `-42px 0px ${43 - innerHeight}px 0px` });
      page.querySelectorAll("main > [data-ton], footer").forEach((s) => { if (s.tagName === "FOOTER") (s as HTMLElement).dataset.ton = "nuit"; guet.observe(s); });
    };
    poser();
    bords();
    addEventListener("scroll", bords, { passive: true });
    addEventListener("resize", poser);
    return () => { guet.disconnect(); removeEventListener("scroll", bords); removeEventListener("resize", poser); };
  }, []);
  return null;
}
