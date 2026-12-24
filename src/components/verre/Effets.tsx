"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { portrait } from "./gl";
import "@/lib/provenance"; // lit la campagne dans l'adresse d'arrivée, avant tout changement de page

/** Chaque image, jusqu'à ce que `lire` rende quelque chose ou que le temps soit écoulé. */
const attendre = <T,>(lire: () => T | null | undefined, ms: number) =>
  new Promise<T | null>((ok) => {
    const fin = performance.now() + ms, voir = () => { const v = lire(); if (v || performance.now() > fin) ok(v ?? null); else requestAnimationFrame(voir); };
    voir();
  });

/**
 * Posé une fois dans la page, il écoute les boutons en verre (classe « verre ») :
 * - le reflet suit le pointeur ;
 * - « Réserver un appel » lance la goutte (goutte.ts), chargée seulement quand on approche du bouton.
 * Sans WebGL, sans JavaScript ou si le visiteur a demandé moins de mouvement, le lien mène au formulaire comme n'importe quel lien.
 */
export default function Effets() {
  const router = useRouter();
  useEffect(() => {
    let goutte: Promise<typeof import("./goutte")> | null = null, occupe = false;
    const calme = matchMedia("(prefers-reduced-motion: reduce)");
    const verre = (e: Event) => (e.target instanceof Element ? e.target.closest<HTMLElement>(".verre") : null);
    const mene = (v: HTMLElement | null): v is HTMLAnchorElement => !!v?.matches('a[href$="#contact"]') && !calme.matches;
    const approcher = (e: Event) => { if (mene(verre(e))) (goutte ??= import("./goutte")).then((m) => m.preparer(), () => { goutte = null; }); };
    const eclairer = (e: PointerEvent) => {
      const v = verre(e);
      if (!v || e.pointerType === "touch") return;
      const r = v.getBoundingClientRect();
      v.style.setProperty("--x", `${e.clientX - r.left}px`);
      v.style.setProperty("--y", `${e.clientY - r.top}px`);
    };

    /** Sous le liquide, la page va au formulaire, depuis n'importe où dans le site. */
    const arriver = async () => {
      router.push("/#contact", { scroll: false });
      const section = await attendre(() => document.getElementById("contact"), 6000);
      if (!section) { location.assign("/#contact"); return () => null; }
      const bloc = portrait() ? section.lastElementChild! : section;
      const aller = () => scrollTo({ top: bloc.getBoundingClientRect().top + scrollY - (portrait() ? 84 : 0), behavior: "instant" });
      aller();
      await new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)));
      aller();
      return () => (section.querySelector("button.verre") ?? bloc).getBoundingClientRect();
    };

    const cliquer = async (e: MouseEvent) => {
      const v = verre(e);
      if (!mene(v) || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      if (occupe) return;
      occupe = true;
      const m = await Promise.race([(goutte ??= import("./goutte")).catch(() => null), new Promise<null>((ok) => setTimeout(ok, 700, null))]);
      const joue = await m?.plonger(v, arriver).catch(() => false);
      if (!joue) await arriver();
      occupe = false;
      const bouton = document.querySelector<HTMLElement>("#contact button.verre");
      if (joue) bouton?.animate([{ scale: "1.09 .9" }, { scale: ".97 1.05" }, { scale: "1" }], { duration: 420, easing: "ease-out" });
      // clavier et souris : on peut écrire tout de suite. Au doigt, on n'ouvre pas le clavier à la place du visiteur.
      const suite = document.querySelector<HTMLElement>(matchMedia("(pointer: fine)").matches ? "#contact input" : "#contact h2");
      if (suite?.matches("h2")) suite.tabIndex = -1;
      suite?.focus({ preventScroll: true });
    };

    document.addEventListener("pointerover", approcher, { passive: true });
    document.addEventListener("pointerdown", approcher, { passive: true });
    document.addEventListener("focusin", approcher);
    document.addEventListener("pointermove", eclairer, { passive: true });
    document.addEventListener("click", cliquer, true);
    return () => {
      document.removeEventListener("pointerover", approcher);
      document.removeEventListener("pointerdown", approcher);
      document.removeEventListener("focusin", approcher);
      document.removeEventListener("pointermove", eclairer);
      document.removeEventListener("click", cliquer, true);
    };
  }, [router]);
  return null;
}
