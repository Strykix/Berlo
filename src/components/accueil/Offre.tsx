"use client";

import { seg, useDefile } from "./defile";

/** L'offre unique, rangée par objectif. */
const offre = [
  { t: "Être vu", items: ["Site vitrine 3D sur mesure", "Textes rédigés avec vous", "Mobile, rapide, sécurisé (HTTPS)", "Pack vidéo motion 3D pour vos réseaux", "Textes de publication prêts à poster", "Mentions légales et cookies"] },
  { t: "Être trouvé", items: ["Search Console et fiche Google", "Une page par service et par ville", "GEO : être cité par les assistants IA", "Campagnes Google Ads gérées", "Pages d'atterrissage dédiées"] },
  { t: "Être choisi", items: ["Formulaire et bouton d'appel", "Avis Google mis en avant", "Suivi des appels et des devis", "Mises à jour du site", "Bilan de fin de mois"] },
];

/** Une page web vue de face, qui bascule et se sépare en trois couches : l'image, ce que lit Google, ce qui fait appeler. */
export default function Offre() {
  const ref = useDefile<HTMLElement>((el, p) => {
    const b = seg(p, 0.02, 0.24), ecart = seg(p, 0.14, 0.34) * (1 - seg(p, 0.93, 1) * 0.25), pile = el.querySelector<HTMLElement>(".of-pile")!;
    pile.style.setProperty("--b", b.toFixed(4));
    pile.style.setProperty("--e", ecart.toFixed(4));
    pile.style.setProperty("--t", p.toFixed(4));
    el.dataset.groupe = p < 0.13 ? "-1" : p < 0.47 ? "0" : p < 0.73 ? "1" : "2";
  });
  return (
    <section id="offres" ref={ref} className="of" data-ton="nuit" data-groupe="-1">
      <div className="of-cadre">
        <h2>Tout est compris.</h2>
        <div className="of-vue" aria-hidden>
          <div className="of-pile">
            <div className="of-feuille f1"><i className="nav" /><b>Votre<br />entreprise</b><i className="photo" /></div>
            <div className="of-feuille f2"><span className="res"><small>votre-entreprise.fr</small><strong>Votre métier à Lille</strong><i /><i /></span><span className="carte"><i /></span><code>{"{ \"@type\": \"LocalBusiness\" }"}</code></div>
            <div className="of-feuille f3"><span className="avis">★★★★★<small>Avis Google</small></span><span className="appel">Appeler</span><span className="form"><i /><i /><i /></span></div>
          </div>
        </div>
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
