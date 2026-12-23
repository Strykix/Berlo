"use client";

import { useEffect, useRef } from "react";
import { seg, useDefile } from "./defile";
import { charge, creerToile, densite, type Image, type Point, type Quad, type Toile } from "./toile";

/** L'offre unique, rangée par objectif. */
const offre = [
  { t: "Être vu", items: ["Site vitrine 3D sur mesure", "Textes rédigés avec vous", "Mobile, rapide, sécurisé (HTTPS)", "Pack vidéo motion 3D pour vos réseaux", "Textes de publication prêts à poster", "Mentions légales et cookies"] },
  { t: "Être trouvé", items: ["Search Console et fiche Google", "Une page par service et par ville", "GEO : être cité par les assistants IA", "Campagnes Google Ads gérées", "Pages d'atterrissage dédiées"] },
  { t: "Être choisi", items: ["Formulaire et bouton d'appel", "Avis Google mis en avant", "Suivi des appels et des devis", "Mises à jour du site", "Bilan de fin de mois"] },
];

/** Les trois feuilles, de bas en haut, puis le bouton d'appel, seul visible quand la page est encore à plat : [hauteur dans la planche, étage, groupe]. */
const FEUILLES: [number, number, number][] = [[0, -1, 0], [684, 0, 1], [1368, 1, 2], [2052, 1, 2]];

/**
 * Une page web vue de face, qui bascule et se sépare en trois couches : l'image, ce que lit Google, ce qui fait appeler.
 * Dessinée en WebGL (toile.ts) à partir de la planche offre.webp (tools/objet/ecrans.html).
 */
export default function Offre() {
  const vue = useRef<HTMLCanvasElement>(null), etat = useRef({ toile: null as Toile | null, planche: null as Image | null, l: 0, h: 0, p: 0, clarte: [1, 1, 1] });

  const dessiner = (p: number) => {
    const { toile, planche, l, h, clarte } = etat.current;
    if (!toile || !planche || !l) return;
    const portrait = innerWidth <= 760 || innerWidth / innerHeight <= 0.8, vh = h / (portrait ? 0.5 : 1);
    const b = seg(p, 0.02, 0.24), e = seg(p, 0.14, 0.34) * (1 - seg(p, 0.93, 1) * 0.25);
    const u = portrait ? Math.min(l * 0.94, vh * 0.4) : Math.min(l * 0.875, vh * 0.86), L = u * 0.86, H = u * 0.56, oeil = 1900;
    const rx = (b * 57 * Math.PI) / 180, rz = (b * (-46 + p * 22) * Math.PI) / 180, [cz, sz, cx, sx] = [Math.cos(rz), Math.sin(rz), Math.cos(rx), Math.sin(rx)];
    /** Un point d'une feuille, tourné, basculé, puis vu en perspective. */
    const projeter = (x: number, y: number, z: number): Point => {
      const x1 = x * cz - y * sz, y1 = x * sz + y * cz, y2 = y1 * cx - z * sx + (portrait ? -0.1 : 0.03) * h + e * 0.05 * vh, k = oeil / (oeil - (y1 * sx + z * cx));
      return [l / 2 + x1 * k, h / 2 + y2 * k];
    };
    toile.debut();
    for (const [i, [haut, etage, groupe]] of FEUILLES.entries()) {
      const z = e * etage * u * 0.27, q: Quad = [projeter(-L / 2, -H / 2, z), projeter(L / 2, -H / 2, z), projeter(L / 2, H / 2, z), projeter(-L / 2, H / 2, z)];
      toile.pose(planche, q, { zone: [0, haut / 2720, 1, 666.8 / 2720], alpha: clarte[groupe] * (i === 1 || i === 2 ? e : 1) });
    }
  };

  const ref = useDefile<HTMLElement>((el, p, dt) => {
    const s = etat.current, groupe = p < 0.13 ? -1 : p < 0.47 ? 0 : p < 0.73 ? 1 : 2;
    if (el.dataset.groupe !== String(groupe)) el.dataset.groupe = String(groupe);
    s.p = p;
    // la couche dont on parle reste claire, les deux autres s'effacent
    let bouge = false;
    s.clarte = s.clarte.map((c, i) => { const but = groupe < 0 || groupe === i ? 1 : 0.2, n = Math.abs(but - c) < 0.005 ? but : c + (but - c) * (1 - Math.exp(-dt * 8)); bouge ||= n !== but; return n; });
    dessiner(p);
    return bouge;
  });

  useEffect(() => {
    const c = vue.current!, s = etat.current;
    let mort = false;
    const cadrer = () => { const l = c.clientWidth, h = c.clientHeight; if (l === s.l && h === s.h) return; s.l = l; s.h = h; s.toile?.taille(l, h, densite(l, h, 1)); dessiner(s.p); };
    const planche = async () => { s.planche = await charge(`/accueil/offre${innerWidth < 760 ? "-m" : ""}.webp`, true); if (!mort) dessiner(s.p); };
    // la toile n'est créée que lorsque la section approche
    const guet = new IntersectionObserver(([x]) => {
      if (!x.isIntersecting) return;
      guet.disconnect();
      s.toile = creerToile(c, () => {}, () => { s.l = 0; cadrer(); planche(); });
      s.l = 0; cadrer(); planche();
    }, { rootMargin: "150% 0px" });
    guet.observe(c);
    addEventListener("resize", cadrer);
    return () => { mort = true; guet.disconnect(); removeEventListener("resize", cadrer); s.toile?.detruit(); s.toile = s.planche = null; };
  }, []);

  return (
    <section id="offres" ref={ref} className="of" data-ton="nuit" data-teinte="#000" data-groupe="-1">
      <div className="of-cadre">
        <h2>Tout est compris.</h2>
        <canvas ref={vue} className="of-vue" aria-hidden />
        <div className="of-listes">
          {offre.map((g) => (
            <div key={g.t}>
              <h3>{g.t}</h3>
              <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="of-prix">Une seule offre. Le prix est annoncé par écrit après l’appel, et le nom de domaine est à votre nom.</p>
      </div>
    </section>
  );
}
