"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { site } from "@/lib/site";

const links = [
  { href: "/#systeme", label: "Le système" },
  { href: "/#direct", label: "Votre site en direct" },
  { href: "/#experiences", label: "Expériences" },
  { href: "/#studio", label: "Vidéo 3D" },
  { href: "/#offres", label: "Offres" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Menu mobile ouvert : page bloquée derrière, contenu derrière rendu inerte (clavier et lecteurs d'écran),
  // fermeture par Échap avec retour du focus sur le bouton. Tout est défait à la fermeture ou au démontage.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const behind = Array.from(document.querySelectorAll("main, footer"));
    behind.forEach((el) => el.setAttribute("inert", ""));
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      behind.forEach((el) => el.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-white/10 bg-black/70 backdrop-blur-xl backdrop-saturate-150" : "border-b border-transparent"
      }`}
    >
      <nav className="wrap flex h-16 items-center justify-between gap-6" aria-label="Navigation principale">
        <Link href="/" className="flex items-center gap-2.5 font-medium tracking-tight" onClick={() => setOpen(false)}>
          <Logo />
          <span className="whitespace-nowrap">{site.name}</span>
        </Link>
        <ul className="hidden items-center gap-7 text-sm text-muted lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="transition-colors hover:text-white">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <Link href="/#contact" className="btn btn-primary hidden !h-9 !px-4 text-sm sm:inline-flex">
            Réserver un appel
          </Link>
          <button
            ref={toggle}
            type="button"
            className="grid size-10 place-items-center rounded-full border border-white/15 lg:hidden"
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 h-px w-4 bg-white transition-transform ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-4 bg-white transition-transform ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </nav>
      {open && (
        <div id="menu-mobile" className="wrap h-[calc(100svh-64px)] pb-10 pt-4 lg:hidden">
          <ul className="flex flex-col divide-y divide-white/10 border-y border-white/10">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="flex items-center justify-between py-4 text-lg">
                  {l.label}
                  <span className="text-dim">→</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/#contact" onClick={() => setOpen(false)} className="btn btn-primary mt-6 w-full">
            Réserver un appel
          </Link>
        </div>
      )}
    </header>
  );
}

export function Logo({ size = 26 }: { size?: number }) {
  // Identifiant unique par logo : le logo apparaît deux fois par page (menu et pied de page).
  const gradient = `lg${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#00dfd8" />
          <stop offset=".5" stopColor="#7928ca" />
          <stop offset="1" stopColor="#ff0080" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill="#fff" />
      <path d="M16 6 27 25H5L16 6Z" fill={`url(#${gradient})`} />
      <path d="M16 13.5 21.2 22.5H10.8L16 13.5Z" fill="#fff" />
    </svg>
  );
}
