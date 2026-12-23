"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { site } from "@/lib/site";

const links = [
  { href: "/#systeme", label: "Le système" },
  { href: "/#offres", label: "Offre" },
  { href: "/#metiers", label: "Métiers" },
  { href: "/blog", label: "Blog" },
  { href: "/loic-berger", label: "À propos" },
];

/**
 * La barre du haut, en verre liquide : une pilule flottante, et une goutte de verre qui glisse sous le lien survolé.
 * Adaptée de « Liquid Glass Navbar » de @deliverwebsite (21st.dev/@deliverwebsite/components/liquid-glass-navbar), sans sa
 * bibliothèque d'animation. Styles : « barre du haut » dans globals.css. Le ton (clair ou nuit) vient de data-ton sur le parent.
 */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const chemin = usePathname();
  const ici = links.findIndex((l) => !l.href.includes("#") && (chemin === l.href || chemin.startsWith(l.href + "/")));
  const toggle = useRef<HTMLButtonElement>(null), barre = useRef<HTMLElement>(null), lentille = useRef<HTMLSpanElement>(null), liste = useRef<HTMLUListElement>(null);

  /** Pose la goutte sous un lien ; sans lien, elle revient sous la page en cours, ou s'efface. */
  const viser = useCallback((i: number) => {
    const g = lentille.current, a = liste.current?.querySelectorAll("a")[i];
    if (!g) return;
    if (!a) { g.dataset.vue = "0"; return; }
    const neuve = g.dataset.vue !== "1";
    if (neuve) g.style.transition = "opacity .2s";
    g.style.width = a.offsetWidth + "px";
    g.style.transform = `translateX(${a.offsetLeft}px)`;
    if (neuve) { void g.offsetWidth; g.style.transition = ""; }
    g.dataset.vue = "1";
  }, []);
  useEffect(() => {
    const poser = () => viser(ici);
    poser();
    document.fonts?.ready.then(poser);
    addEventListener("resize", poser);
    return () => removeEventListener("resize", poser);
  }, [ici, viser]);

  // Au premier affichage, tout est posé à sa place : les transitions ne s'allument qu'ensuite (sinon Safari les joue pendant le chargement).
  useEffect(() => {
    const n = requestAnimationFrame(() => requestAnimationFrame(() => { document.documentElement.dataset.pret = "1"; }));
    return () => cancelAnimationFrame(n);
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
    const large = matchMedia("(min-width: 800px)"), onLarge = () => large.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    large.addEventListener("change", onLarge);
    return () => {
      root.style.overflow = "";
      behind.forEach((el) => el.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
      large.removeEventListener("change", onLarge);
    };
  }, [open]);

  return (
    <header className="nb" data-ouvert={open ? "1" : "0"}>
      {open && <div className="nb-voile" onClick={() => setOpen(false)} aria-hidden />}
      <nav ref={barre} className="nb-verre" aria-label="Navigation principale">
        <Refraction cible={barre} />
        <div className="nb-ligne">
          <Link href="/" className="nb-logo" onClick={() => setOpen(false)}>
            <Logo size={28} />
            {site.name}
          </Link>
          <ul ref={liste} className="nb-liens" onPointerLeave={() => viser(ici)} onBlur={() => viser(ici)}>
            {links.map((l, i) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={i === ici ? "page" : undefined} onPointerEnter={() => viser(i)} onFocus={() => viser(i)}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="nb-goutte" aria-hidden role="presentation"><span ref={lentille} /></li>
          </ul>
          <Link href="/#contact" className="nb-appel verre" onClick={() => setOpen(false)}>
            Réserver un appel
          </Link>
          <button
            ref={toggle}
            type="button"
            className="nb-bouton"
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span /><span />
          </button>
        </div>
        <div id="menu-mobile" className="nb-menu" inert={!open}>
          <div>
            <ul>
              {links.map((l, i) => (
                <li key={l.href}>
                  <Link href={l.href} aria-current={i === ici ? "page" : undefined} onClick={() => setOpen(false)}>{l.label}</Link>
                </li>
              ))}
            </ul>
            <Link href="/#contact" onClick={() => setOpen(false)} className="nb-appel verre">
              Réserver un appel
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

/**
 * Le bord du verre dévie ce qui passe dessous, comme une lentille : une carte de déviation, calculée à la taille de la barre,
 * lue par un filtre SVG. Seuls Chrome et Edge savent l'appliquer à ce qui est derrière un élément ; ailleurs, et sur les
 * téléphones, le verre reste flouté et teinté. Idée de « Liquid Glass Navbar » de Nimbus UI (21st.dev/@gughigug).
 */
function Refraction({ cible }: { cible: React.RefObject<HTMLElement | null> }) {
  const [carte, setCarte] = useState<{ image: string; l: number; h: number } | null>(null);
  useEffect(() => {
    const el = cible.current!;
    if (!("chrome" in window) || !CSS.supports("backdrop-filter", "url(#a)") || !matchMedia("(pointer: fine) and (prefers-reduced-transparency: no-preference)").matches) return;
    let attente = 0;
    const dessiner = () => {
      if (el.parentElement?.dataset.ouvert === "1") return;
      const l = el.offsetWidth, h = el.offsetHeight, c = Object.assign(document.createElement("canvas"), { width: l, height: h }), x = c.getContext("2d");
      if (!x || !l) return;
      const im = x.createImageData(l, h), r = h / 2, biseau = 17;
      for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < l; i++, k += 4) {
        // distance au bord de la pilule, et direction de ce bord
        const px = i + 0.5 - l / 2, py = j + 0.5 - h / 2, dx = Math.sign(px) * Math.max(Math.abs(px) - (l / 2 - r), 0), d = Math.hypot(dx, py), t = Math.max(0, 1 - (r - d) / biseau), force = t > 1 ? 0 : 1 - Math.sqrt(1 - t * t);
        im.data[k] = 128 - (d ? dx / d : 0) * force * 127; im.data[k + 1] = 128 - (d ? py / d : 0) * force * 127; im.data[k + 2] = 128; im.data[k + 3] = 255;
      }
      x.putImageData(im, 0, 0);
      setCarte({ image: c.toDataURL(), l, h });
      el.dataset.lentille = "1";
    };
    const surTaille = () => { clearTimeout(attente); attente = window.setTimeout(dessiner, 160); };
    dessiner();
    addEventListener("resize", surTaille);
    return () => { clearTimeout(attente); removeEventListener("resize", surTaille); };
  }, [cible]);
  return (
    <>
      {carte && (
        <svg width="0" height="0" className="absolute" aria-hidden>
          <filter id="verre-liquide" x="0" y="0" width={carte.l} height={carte.h} filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feImage href={carte.image} x="0" y="0" width={carte.l} height={carte.h} preserveAspectRatio="none" result="carte" />
            <feDisplacementMap in="SourceGraphic" in2="carte" scale="52" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
      )}
      <span className="nb-fond" aria-hidden />
    </>
  );
}

/** Le logo : un triangle blanc dans une tuile du même verre que « Réserver un appel » (globals.css, --l-haut et --l-bas) : teinté blanc sur fond sombre, noir sur fond clair. */
export function Logo({ size = 26 }: { size?: number }) {
  // Identifiants uniques par logo : il apparaît plusieurs fois par page (menu, pied de page, message d'envoi).
  const id = `lg${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}v`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--l-haut)" }} />
          <stop offset=".55" style={{ stopColor: "var(--l-bas)" }} />
          <stop offset="1" style={{ stopColor: "var(--l-haut)" }} />
        </linearGradient>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#00dfd8" />
          <stop offset=".34" stopColor="#00dfd8" stopOpacity="0" />
          <stop offset=".6" stopColor="#9650ff" stopOpacity="0" />
          <stop offset=".8" stopColor="#9650ff" />
          <stop offset="1" stopColor="#ff0080" />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".35" stopColor="#fff" stopOpacity=".28" />
          <stop offset=".65" stopColor="#fff" stopOpacity=".28" />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill={`url(#${id}v)`} />
      <rect x="2" y="2" width="28" height="28" rx="7.4" fill="none" stroke={`url(#${id}s)`} strokeWidth="1.6" opacity=".8" />
      <rect x=".65" y=".65" width="30.7" height="30.7" rx="8.4" fill="none" stroke={`url(#${id}b)`} strokeWidth="1.3" />
      <path fillRule="evenodd" d="M16 6 27 25H5L16 6ZM16 13.5 10.8 22.5H21.2L16 13.5Z" fill="#fff" />
    </svg>
  );
}
