"use client";

import Link from "next/link";
import { useEffect } from "react";
import Objet from "@/components/Objet";
import { fonds, metiers } from "@/lib/metiers";
import { bords } from "@/components/bords";
import { useDefile } from "./defile";

/** Cinq métiers, un objet chacun : le suivant monte par-dessus le précédent, avec sa couleur. Rien n'est recalculé entre deux métiers. */
export default function Metiers() {
  const ref = useDefile<HTMLElement>((el, p) => {
    const actif = Math.min(metiers.length - 1, Math.floor(p * metiers.length));
    if (el.dataset.actif === String(actif)) return;
    el.dataset.actif = String(actif);
    el.dataset.ton = fonds[metiers[actif].objet].ton;
    el.dataset.teinte = fonds[metiers[actif].objet].couleur;
    bords();
    for (const x of el.querySelectorAll<HTMLElement>("[data-rang]")) x.dataset.on = +x.dataset.rang! === actif ? "1" : +x.dataset.rang! < actif ? "2" : "0";
    // la barre du haut suit, si la section est dessous
    const { top, bottom } = el.getBoundingClientRect();
    if (top <= 42 && bottom > 42) el.closest<HTMLElement>(".accueil")!.dataset.ton = el.dataset.ton;
  });
  // Le navigateur ne voit pas venir les panneaux cachés : on charge les cinq objets, l'un après l'autre, deux écrans avant la section.
  useEffect(() => {
    const el = ref.current!;
    const guet = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      guet.disconnect();
      for (const img of el.querySelectorAll("img")) { img.loading = "eager"; await img.decode().catch(() => {}); }
    }, { rootMargin: "200% 0px" });
    guet.observe(el);
    return () => guet.disconnect();
  }, [ref]);
  const etat = (i: number) => ({ "data-rang": i, "data-on": i ? "0" : "1" });
  return (
    <section id="metiers" ref={ref} className="me" data-ton={fonds[metiers[0].objet].ton} data-teinte={fonds[metiers[0].objet].couleur} data-actif="0">
      <div className="me-cadre">
        <div className="me-fonds" aria-hidden>
          {metiers.map((m, i) => (
            <div key={m.slug} {...etat(i)} style={{ background: fonds[m.objet].couleur }}>
              <Objet nom={m.objet} sizes="(max-width: 760px) 104vw, 60vw" />
            </div>
          ))}
        </div>
        <h2>Un site pensé pour votre métier</h2>
        <ul className="me-noms">
          {metiers.map((m, i) => (
            <li key={m.slug}><Link href={`/sites/${m.slug}`} prefetch={false} aria-label={m.lien} {...etat(i)}>{m.nom}</Link></li>
          ))}
        </ul>
        <div className="me-dits">
          {metiers.map((m, i) => (
            <div key={m.slug} {...etat(i)}>
              <p>{m.phrase}</p>
              <Link href={`/sites/${m.slug}`} prefetch={false} className="btn"><span>{m.bouton}</span></Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
