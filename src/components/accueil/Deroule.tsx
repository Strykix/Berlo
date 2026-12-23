"use client";

import { useDefile } from "./defile";

const etapes = [
  { m: "20 minutes", t: "Appel découverte", d: "Votre métier, vos clients, vos concurrents." },
  { m: "En visio", t: "Démo dans votre métier", d: "Vous voyez votre futur site avant de vous engager." },
  { m: "7 à 14 jours", t: "Construction", d: "Design, textes, 3D, vidéo. Vous validez à chaque étape." },
  { m: "Le jour J", t: "Mise en ligne", d: "Domaine à votre nom, fiche Google, GEO, publicité si besoin." },
  { m: "Chaque mois", t: "Bilan", d: "Ce qui marche, et ce qu'on fait ensuite." },
];

/** Cinq étapes, une à la fois, pendant qu'un site se construit dans une fenêtre. */
export default function Deroule() {
  const ref = useDefile<HTMLElement>((el, p) => {
    const etape = String(Math.min(4, Math.floor(p * 5)));
    if (el.dataset.etape !== etape) el.dataset.etape = etape;
  });
  return (
    <section id="methode" ref={ref} className="de" data-ton="clair" data-teinte="#fff" data-etape="0">
      <div className="de-cadre">
        <h2>De l’appel à vos premiers clients</h2>
        <ol>
          {etapes.map((e) => (
            <li key={e.t}>
              <strong><span>{e.m}</span></strong>
              <h3><span>{e.t}</span></h3>
              <p><span>{e.d}</span></p>
            </li>
          ))}
        </ol>
        <div className="de-fenetre" aria-hidden>
          <div className="de-barre"><span>votre-entreprise.fr</span></div>
          <div className="de-page">
            <i className="a" /><i className="b" /><i className="c" /><i className="d" /><i className="e" /><i className="f" /><i className="g" />
            <b>Votre<br />entreprise</b>
            <u>Appeler</u>
            <div className="de-bilan"><small>Appels reçus, exemple</small><s /><s /><s /><s /><s /><s /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
