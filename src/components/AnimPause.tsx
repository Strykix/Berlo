"use client";

import { useEffect } from "react";

/**
 * Sur téléphone, met en pause les animations CSS en boucle des blocs hors de l'écran
 * (classe .anim-off, voir globals.css). Elles reprennent dès que le bloc approche : rien ne change à l'œil.
 */
export default function AnimPause() {
  useEffect(() => {
    if (window.innerWidth >= 768) return;
    const els = [...document.querySelectorAll<HTMLElement>("#contenu > *, footer")];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("anim-off", !e.isIntersecting)),
      { rootMargin: "200px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      els.forEach((el) => el.classList.remove("anim-off"));
    };
  }, []);
  return null;
}
