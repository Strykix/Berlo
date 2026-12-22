"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { homographie, type Quad } from "./quad";
import places from "./places.json";

/** Moments où la page s'arrête quand le visiteur a demandé moins d'animations. */
const ARRETS = [0, 2, 3.15, 5, 6.95, 7.6, 8.8];
const LONG = 9; // hauteurs d'écran à défiler
const N = 96; // photos de l'ouverture
const EC = 1512, EH = 982, BARRE = 37, SITE = EH - BARRE; // l'écran d'un MacBook Pro 14 pouces, en points
const MOT = "Irrésistible";
/** Les sites clients sont filmés dans sept formats : [forme minimale de la fenêtre, largeur / hauteur ; nom]. Rien n'est coupé sur les côtés. */
const FORMATS: [number, string][] = [[1.93, "ruban"], [1.7, "large"], [1.52, "moyen"], [1.37, "paysage"], [1.05, "carre"], [0.66, "tablette"], [0, "m"]];
const ROUGE = { e: 0.8, y: 0.19, eP: 1.06, yP: 0.08 }; // l'ordinateur sur la scène rouge : taille et hauteur, en large et en portrait

const borne = (x: number) => Math.min(1, Math.max(0, x));
const doux = (x: number) => { const t = borne(x); return t * t * t * (t * (6 * t - 15) + 10); };
const mel = (a: number, b: number, t: number) => a + (b - a) * t;

/** Un site client filmé en ligne, tel qu'on le voit sur l'écran de l'ordinateur. La version plein écran est choisie dans mesurer(). */
function Film({ nom, titre }: { nom: string; titre: string }) {
  return (
    <video poster={`/accueil/${nom}.webp`} muted loop playsInline controls preload="none" aria-label={titre}>
      <source media="(max-width: 759px)" src={`/accueil/${nom}-s.mp4`} type="video/mp4" />
      <source src={`/accueil/${nom}.mp4`} type="video/mp4" />
    </video>
  );
}

/**
 * L'ouverture : un MacBook Pro photographié (tools/objet/objets.py), que le défilement ouvre, traverse et déplace.
 * L'appareil photo et le châssis ne bougent jamais : seul le capot s'ouvre. La photo et l'écran posé dessus sont dans
 * le même bloc et se déplacent d'un seul geste, donc rien ne tremble. Aucun calcul 3D dans le navigateur.
 */
export default function Scene() {
  const boite = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = boite.current!, $ = <T extends HTMLElement>(s: string) => el.querySelector<T>(s)!;
    const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const page = document.querySelector<HTMLElement>(".accueil")!;
    const mac = $(".sc-mac"), nuit = $<HTMLCanvasElement>(".sc-nuit"), ctx = nuit.getContext("2d")!, ecran = $(".sc-ecran"), barre = $(".sc-barre"), iphone = $(".sc-iphone"), ecranT = $(".sc-ecran-tel");
    const titre = $(".sc-titre"), mot = $(".sc-mot"), lettres = [...mot.children] as HTMLElement[], clair = $(".sc-clair"), ambre = $(".sc-ambre"), rouge = $(".sc-rouge"), pleine = $(".sc-pleine");
    const [v0, v1] = [...ecran.querySelectorAll("video")], [m0, m1] = [...pleine.querySelectorAll("video")];
    const recherche = $(".sc-recherche"), requete = $(".rq-texte"), ia = $(".rq-ia"), rangs = [...el.querySelectorAll<HTMLElement>(".rq-rang")];
    const textes = [...el.querySelectorAll<HTMLElement>("[data-de]")].map((e) => ({ e, a: +e.dataset.de!, b: +e.dataset.a! }));
    const ligne = requete.dataset.texte!;
    // les boutons de lecture ne servent que sans JavaScript, ou en plein écran quand le visiteur a demandé moins d'animations
    v0.controls = v1.controls = false;
    if (calme) { pleine.removeAttribute("aria-hidden"); [m0, m1].forEach((m, i) => { m.controls = true; m.setAttribute("aria-label", [v0, v1][i].getAttribute("aria-label")!); }); }

    let mort = false, vw = 0, vh = 0, L = 0, H = 0, portrait = false, petit = false, s = -1, cible = 0, raf = 0, visible = true, avantS = 0, vise = 0, demandee = false, dernier = "", format = "";
    const fichiers: (Blob | undefined)[] = Array(N), images: (ImageBitmap | undefined)[] = Array(N), encours = new Set<number>();
    const ecrit = new Map<HTMLElement, string>();
    /** N'écrit une position que si elle a changé : ce qui est posé reste parfaitement immobile. */
    const pose = (e: HTMLElement, t: string) => { if (ecrit.get(e) !== t) { ecrit.set(e, t); e.style.transform = t; } };

    /** Prépare les photos autour de celle qu'on regarde et libère les autres ; une sur huit reste prête. */
    const preparer = () => {
      const utile = (k: number) => k % 8 === 0 || k === N - 1 || (s < 3.6 && Math.abs(k - vise) <= 9);
      for (let k = 0; k < N; k++) {
        if (!utile(k)) { images[k]?.close(); images[k] = undefined; continue; }
        const f = fichiers[k];
        if (!f || images[k] || encours.has(k)) continue;
        encours.add(k);
        createImageBitmap(f).then((im) => {
          encours.delete(k);
          if (mort) return im.close();
          images[k] = im;
          dernier = "";
          if (!raf) raf = requestAnimationFrame(tour);
        }, () => encours.delete(k));
      }
    };
    /** Charge l'ouverture : d'abord une photo sur huit, puis les autres, pour que le défilement réponde tout de suite. */
    const charger = async () => {
      if (demandee) return;
      demandee = true;
      const rang = (k: number) => (k % 8 ? (k % 4 ? (k % 2 ? 3 : 2) : 1) : 0), file = [...Array(N).keys()].sort((a, b) => rang(a) - rang(b) || a - b).values();
      await Promise.all([...Array(6)].map(async () => {
        for (const k of file) {
          if (mort) return;
          try {
            const r = await fetch(`/accueil/mac${petit ? "-m" : ""}/${String(k).padStart(3, "0")}.webp`);
            if (!r.ok) continue;
            fichiers[k] = await r.blob();
            preparer();
          } catch { /* une photo manquante est remplacée par sa voisine */ }
        }
      }));
    };
    const voisine = (k: number) => { for (let d = 0; d < N; d++) { if (images[k - d]) return k - d; if (images[k + d]) return k + d; } return -1; };

    const mesurer = () => {
      vw = innerWidth; vh = $(".sc-cadre").clientHeight; portrait = vw / vh < 0.8; petit = vw < 760;
      L = Math.round(portrait ? Math.min(vw * 1.36, vh * 0.8) : Math.min(vw, vh * 1.6)); H = L / 1.6;
      nuit.width = Math.min(petit ? 900 : 1600, Math.round(L * Math.min(devicePixelRatio, 2))); nuit.height = nuit.width / 1.6;
      mac.style.width = L + "px"; mac.style.height = H + "px";
      const ht = vh * (portrait ? 0.46 : 0.68), lt = ht * 0.75, c = places.tel[0];
      iphone.style.width = lt + "px"; iphone.style.height = ht + "px";
      pose(ecranT, homographie(402, 874, [0, 1, 2, 3].map((i) => [c[i * 2] * lt, c[i * 2 + 1] * ht]) as Quad));
      // le grand mot flotte juste au-dessus de l'ordinateur de la scène rouge, entier, sans toucher la barre du haut
      const haut = vh * (0.5 + (portrait ? ROUGE.yP : ROUGE.y)) + (portrait ? ROUGE.eP : ROUGE.e) * (places.jour[0][1] - 0.515) * H;
      mot.style.fontSize = "";
      const corps = Math.min(parseFloat(getComputedStyle(mot).fontSize), (haut - 64) / 0.855);
      mot.style.fontSize = corps.toFixed(1) + "px";
      mot.style.top = (haut - corps).toFixed(1) + "px";
      // plein écran : le film qui a la forme de la fenêtre, en haute définition
      const f = FORMATS.find(([min]) => vw / vh >= min)![1];
      if (f !== format) {
        format = f;
        [m0, m1].forEach((m, i) => {
          const nom = `/accueil/${["dj", "feu"][i]}`, sources = [[`${nom}-${f}.hevc.mp4`, 'video/mp4; codecs="hvc1.2.4.L150.B0"'], [`${nom}-${f}.av1.mp4`, 'video/mp4; codecs="av01.0.12M.10"'], [`${nom}.mp4`, "video/mp4"]];
          m.poster = `${nom}-${f}.webp`;
          m.replaceChildren(...sources.map(([src, type]) => Object.assign(document.createElement("source"), { src, type })));
          m.load();
        });
      }
      dernier = "";
    };

    /** Tout l'état de la scène au moment s (en hauteurs d'écran défilées). */
    const placer = () => {
      const seg = (a: number, b: number) => doux((s - a) / (b - a)), lin = (a: number, b: number) => borne((s - a) / (b - a));
      const jour = s > 3.6;
      // le capot : entre deux photos on les fond l'une dans l'autre, à l'arrêt on finit pile sur l'une d'elles
      let k = lin(0.12, 1.75) * (N - 1);
      k = mel(Math.round(k), k, borne(Math.abs(cible - s) / 0.03));
      let k0 = Math.floor(k), f = k - k0;
      if (!jour) {
        if (Math.round(k) !== vise) { vise = Math.round(k); preparer(); }
        if (!images[k0] || (f > 0.01 && !images[k0 + 1])) { const v = voisine(Math.round(k)); if (v >= 0) { k0 = v; f = 0; } }
        const cle = k0 + "/" + f.toFixed(2);
        if (dernier !== cle && images[k0]) {
          ctx.globalAlpha = 1; ctx.drawImage(images[k0]!, 0, 0, nuit.width, nuit.height);
          if (f > 0.01) { ctx.globalAlpha = f; ctx.drawImage(images[k0 + 1]!, 0, 0, nuit.width, nuit.height); }
          dernier = cle; el.dataset.pret = "1";
        }
      }
      const c0 = jour ? places.jour[0] : places.nuit[k0], c1 = jour ? c0 : places.nuit[Math.min(N - 1, k0 + 1)];
      const q = [0, 1, 2, 3].map((i) => [(mel(c0[i * 2], c1[i * 2], f) - 0.5) * L, (mel(c0[i * 2 + 1], c1[i * 2 + 1], f) - 0.5) * H]) as Quad;
      const qx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, qy = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4, lq = (q[1][0] - q[0][0] + q[2][0] - q[3][0]) / 2;
      // où se tient l'ordinateur : centre et taille
      const o = seg(0.3, 1.6);
      let x = 0, y = (portrait ? mel(0.13, 0.12, o) : mel(0.055, 0.175, o)) * vh, e = portrait ? 1 : mel(1, 0.8, o);
      if (jour) {
        const a = seg(5.35, 6.2), b = seg(7.75, 8.5);
        e = portrait ? ROUGE.eP + a * 0.24 - b * 0.42 : ROUGE.e - b * 0.14;
        x = portrait ? -b * 0.1 * vw : (a * 0.205 - b * 0.115) * vw;
        y = (portrait ? ROUGE.yP + a * 0.15 - b * 0.02 : ROUGE.y - a * 0.14) * vh;
      }
      // plongée dans l'écran, puis sortie
      const z = seg(2.25, 3.0) * (1 - seg(3.95, 4.65)), plein = Math.max(vw, vh * (EC / SITE)), e1 = Math.exp(mel(Math.log(e), Math.log(plein / lq), z));
      const cx = mel(x + e * qx, 0, z), cy = mel(y + e * qy, 0, z), tx = cx - e1 * qx, ty = cy - e1 * qy;
      pose(mac, `translate(-50%, -50%) translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${e1.toFixed(5)})`);
      const nom = jour ? "jour" : "nuit";
      if (el.dataset.prise !== nom) { el.dataset.prise = nom; preparer(); }
      // l'écran : collé à la photo, il ne s'en détache que pour devenir la page entière
      const m = doux((z - 0.55) / 0.45), p1 = vw / EC, R: Quad = [[-vw / 2, -vh / 2 - BARRE * p1], [vw / 2, -vh / 2 - BARRE * p1], [vw / 2, vh / 2], [-vw / 2, vh / 2]];
      const Q = q.map(([a, b], i) => [mel(a, (R[i][0] - tx) / e1, m) + L / 2, mel(b, (R[i][1] - ty) / e1, m) + H / 2]) as Quad;
      const face = (Q[1][0] - Q[0][0]) * (Q[3][1] - Q[0][1]) - (Q[1][1] - Q[0][1]) * (Q[3][0] - Q[0][0]), allume = jour ? 1 : seg(0.3, 0.62);
      ecran.style.visibility = face > 400 && allume > 0 ? "visible" : "hidden";
      ecran.style.opacity = String(allume);
      pose(ecran, homographie(EC, EH, Q));
      // les deux sites se suivent comme une seule page
      const passe = seg(3.25, 3.85), rech = seg(5.45, 5.85), entier = z > (vw / vh > 1.62 ? 0.92 : 0.16);
      pose(v0, `translateY(${(-passe * 100).toFixed(3)}%)`); pose(v1, `translateY(${((1 - passe) * 100).toFixed(3)}%)`);
      pose(m0, `translateY(${(-passe * 100).toFixed(3)}%)`); pose(m1, `translateY(${((1 - passe) * 100).toFixed(3)}%)`);
      pose(recherche, `translateY(${((1 - rech) * SITE).toFixed(2)}px) scale(1.4)`);
      pleine.toggleAttribute("data-la", entier);
      if (z > 0) {
        // la version plein écran naît dans l'écran de l'ordinateur, à sa largeur, puis grandit avec lui jusqu'à remplir la fenêtre
        // (fenêtre plus large que l'écran : elle prend le relais à la fin, quand les deux ont la même forme). Le relais dure 0,14 s, où que le visiteur s'arrête
        const g = Math.max(Q[0][0], Q[3][0]), d = Math.min(Q[1][0], Q[2][0]), h0 = Q[0][1] + (Q[3][1] - Q[0][1]) * (BARRE / EH);
        const large = e1 * (d - g), ech = Math.min(1, large / vw), haut = vh / 2 + ty + e1 * (h0 - H / 2), hauteur = (e1 * (Q[3][1] - h0)) / ech;
        pose(pleine, `translate(${(vw / 2 + tx + e1 * ((g + d) / 2 - L / 2) - (vw * ech) / 2).toFixed(2)}px, ${haut.toFixed(2)}px) scale(${ech.toFixed(5)})`);
        pleine.style.height = Math.max(vh, hauteur).toFixed(1) + "px";
        pleine.style.clipPath = `inset(0 0 ${Math.max(0, vh - hauteur - 1).toFixed(1)}px 0)`;
      }

      // fonds : le rouge se pose pendant que le site couvre tout ; le clair et l'ambre partent de l'écran et du téléphone
      rouge.style.opacity = jour ? "1" : "0";
      const rayon = Math.hypot(vw, vh), f1 = seg(5.35, 5.95), f2 = seg(7.75, 8.35);
      clair.style.clipPath = `circle(${(f1 * rayon).toFixed(0)}px at ${vw / 2 + cx}px ${vh / 2 + cy}px)`;
      ambre.style.clipPath = `circle(${(f2 * rayon * 1.1).toFixed(0)}px at ${portrait ? 70 : 82}% 62%)`;
      // le grand mot sort de derrière l'ordinateur, lettre après lettre
      mot.style.visibility = jour && f1 < 1 ? "visible" : "hidden";
      lettres.forEach((l, i) => { const d = Math.abs(i - (lettres.length - 1) / 2) * 0.045; pose(l, `translateY(${((1 - seg(4.12 + d, 4.78 + d)) * 145).toFixed(2)}%)`); });

      // la recherche : la question se tape, le bon résultat monte, puis l'assistant répond
      const n = Math.round(lin(5.95, 6.45) * ligne.length);
      if (requete.textContent!.length !== n) requete.textContent = ligne.slice(0, n);
      const res = lin(6.4, 6.6), monte = seg(6.6, 7.05), chat = seg(7.2, 7.45);
      rangs.forEach((r, i) => {
        const y = i === 3 ? 354 * (1 - monte) : i * 118 + monte * 148;
        pose(r, `translateY(${y.toFixed(2)}px)` + (i === 3 ? ` scale(${(1 + 0.03 * Math.sin(Math.PI * monte)).toFixed(4)})` : ""));
        r.style.opacity = String(borne(res * 4 - i * 0.6));
      });
      pose(ia, `translateY(${((1 - chat) * 100).toFixed(3)}%)`);
      barre.dataset.ton = s < 3.6 || chat > 0.96 ? "sombre" : "clair";

      // le téléphone entre, se pose et ne bouge plus
      const arrive = seg(7.85, 8.5);
      iphone.style.visibility = arrive > 0 ? "visible" : "hidden";
      pose(iphone, `translate(-50%, -50%) translate(${((portrait ? 0.24 : 0.375) * vw).toFixed(2)}px, ${(mel(1.05, portrait ? 0.22 : 0.1, arrive) * vh).toFixed(2)}px)`);

      // textes
      pose(titre, `translateY(${(-seg(0.12, 0.75) * 46).toFixed(2)}svh)`);
      titre.style.opacity = String(1 - lin(0.35, 0.72));
      titre.style.visibility = s > 0.75 ? "hidden" : "";
      for (const t of textes) t.e.dataset.on = s >= t.a && s < t.b ? "1" : s >= t.b ? "2" : "0";
      page.dataset.plein = z > 0.8 && visible ? "1" : "0";
      el.dataset.ton = s > 5.62 ? "clair" : "nuit";

      // l'écran et le plein écran montrent le même instant du film ; chaque site reprend à son début quand il prend toute la place
      const franchit = (x: number) => avantS < x && s >= x && s < x + 0.7;
      if (franchit(2.3)) v0.currentTime = m0.currentTime = 0;
      if (franchit(3.3)) m1.currentTime = 0;
      if (franchit(3.95)) v1.currentTime = m1.currentTime;
      avantS = s;

      // on ne lit que ce qu'on voit, et on charge un peu avant
      const joue = (v: HTMLVideoElement, charge: boolean, on: boolean) => { if (charge && visible && v.preload === "none") v.preload = "auto"; if (on && visible && !calme) { if (v.paused) v.play().catch(() => {}); } else if (!v.paused) v.pause(); };
      joue(v0, s > 0.3, s > 0.3 && s < 2.9);
      joue(m0, s > 1.3 && s < 4, s > 2.25 && s < 3.9);
      joue(m1, s > 2.4 && s < 4.8, s > 3.2 && s < 4.6);
      joue(v1, s > 3.2 && s < 6, s > 4 && s < 5.95);
      if (s > 0.02) charger();
    };

    const lire = () => {
      const q = el.getBoundingClientRect();
      visible = q.bottom > 0 && q.top < innerHeight;
      cible = Math.min(LONG, Math.max(0, -q.top / vh));
      if (calme) cible = ARRETS.reduce((a, b) => (Math.abs(b - cible) < Math.abs(a - cible) ? b : a));
      if (!raf && visible) raf = requestAnimationFrame(tour);
      // la barre du haut prend la couleur qui va avec ce qui passe dessous
      const dessous = [...document.querySelectorAll<HTMLElement>("main > [data-ton]")].find((x) => { const r = x.getBoundingClientRect(); return r.top <= 32 && r.bottom > 32; });
      page.dataset.ton = dessous?.dataset.ton ?? "nuit";
    };
    let avant = 0;
    const tour = (t: number) => {
      raf = 0;
      if (mort) return;
      const dt = Math.min(0.05, (t - avant) / 1000 || 0.016), s0 = s;
      avant = t;
      s = s < 0 || calme || Math.abs(cible - s) > 2.5 ? cible : s + (cible - s) * (1 - Math.exp(-dt * 8));
      if (Math.abs(cible - s) < 0.0005) s = cible;
      placer();
      if (visible && s !== s0) raf = requestAnimationFrame(tour);
      if (s !== s0) page.dataset.ton = visible && el.getBoundingClientRect().bottom > 32 ? el.dataset.ton! : page.dataset.ton;
    };
    const surTaille = () => { mesurer(); lire(); placer(); };
    mesurer();
    lire();
    addEventListener("scroll", lire, { passive: true });
    addEventListener("resize", surTaille);
    // après le premier affichage, on charge l'ouverture
    const attente = setTimeout(charger, 300);
    if (process.env.NODE_ENV !== "production" || location.hash === "#mesure") (window as unknown as { __sc: unknown }).__sc = { etat: () => ({ s, cible, dernier }) };
    return () => {
      mort = true;
      clearTimeout(attente);
      cancelAnimationFrame(raf);
      removeEventListener("scroll", lire);
      removeEventListener("resize", surTaille);
      delete page.dataset.plein;
      images.forEach((i) => i?.close());
    };
  }, []);

  return (
    <section ref={boite} className="sc" data-ton="nuit" data-prise="nuit" style={{ height: `${(LONG + 1) * 100}svh` }}>
      <span id="systeme" className="sc-ancre" style={{ top: `${1.95 * 100}svh` }} />
      <span id="clients" className="sc-ancre" style={{ top: `${3.05 * 100}svh` }} />
      <div className="sc-cadre">
        <div className="sc-fond sc-rouge" />
        <p className="sc-mot" role="img" aria-label={MOT}>{[...MOT].map((l, i) => <span key={i} aria-hidden>{l}</span>)}</p>
        <div className="sc-fond sc-clair" />
        <div className="sc-fond sc-ambre" />

        <div className="sc-mac">
          <picture className="sc-affiche">
            <source media="(max-width: 759px)" srcSet="/accueil/mac-m/000.webp" />
            <img src="/accueil/mac/000.webp" alt="" fetchPriority="high" width={1600} height={1000} />
          </picture>
          <canvas className="sc-nuit" aria-hidden />
          <picture className="sc-jour">
            <source media="(max-width: 759px)" srcSet="/accueil/macbook-m.webp" />
            <img src="/accueil/macbook.webp" alt="" fetchPriority="low" decoding="sync" width={2400} height={1500} />
          </picture>
          <div className="sc-ecran">
            <div className="sc-site">
              <Film nom="dj" titre="Site d’une agence de DJs, créé par Berlo" />
              <Film nom="feu" titre="Boutique en ligne d’extincteurs design, créée par Berlo" />
              <div className="sc-recherche" aria-hidden>
                <div className="rq-champ"><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg><span className="rq-texte" data-texte="café torréfacteur Lille" /><i /><em>Exemple</em></div>
                <div className="rq-liste">
                  {[62, 74, 55].map((l) => <div key={l} className="rq-rang"><b style={{ width: `${l - 22}%` }} /><s style={{ width: `${l + 14}%` }} /><s style={{ width: `${l}%` }} /></div>)}
                  <div className="rq-rang rq-vous"><small>Maison Ondine</small><strong>Café et torréfacteur à Lille</strong><span>Ouvert tous les jours dès 8&nbsp;h. Pâtisseries maison.</span></div>
                </div>
                {/* Maison Ondine : le café fictif de /demos/cafe, avec ses horaires et ses produits */}
                <div className="rq-ia">
                  <p>Où boire un bon café à Lille samedi matin ?</p>
                  <div>Allez chez <strong>Maison Ondine</strong>, en centre-ville. Ils&nbsp;torréfient leur café eux-mêmes, font leurs pâtisseries et ouvrent dès 8&nbsp;h le samedi.</div>
                  <div className="rq-fiche"><i /><span><b>Maison Ondine</b>Infos trouvées sur son site</span><u>Voir le site</u></div>
                  <em>Exemple de réponse d’une IA</em>
                </div>
              </div>
            </div>
            <div className="sc-barre"><i /></div>
          </div>
        </div>

        <div className="sc-pleine" aria-hidden>
          <video muted loop playsInline preload="none" />
          <video muted loop playsInline preload="none" />
        </div>

        <div className="sc-iphone" aria-hidden>
          <img src="/accueil/iphone.webp" alt="" fetchPriority="low" decoding="sync" width={1125} height={1500} />
          <div className="sc-ecran-tel">
            <div className="tl-etat"><b>9:41</b><i /><svg viewBox="0 0 78 14" width="78" height="14" fill="currentColor"><path d="M0 9.500h3V13H0zM5 7h3v6H5zM10 4h3v9h-3zM15 1h3v12h-3zM33 3.200c2.700 0 5.100 1.100 6.900 2.800l1.300-1.400A11.700 11.700 0 0 0 33 1.300c-3.200 0-6.100 1.300-8.200 3.300L26.100 6A10 10 0 0 1 33 3.200Zm0 4.300c1.500 0 2.900.6 4 1.600l1.300-1.400A7.700 7.700 0 0 0 33 5.600c-2 0-3.900.8-5.300 2.100L29 9.100a5.800 5.800 0 0 1 4-1.600Zm2.400 3.200A3.600 3.600 0 0 0 33 9.800c-.9 0-1.800.3-2.400.9L33 13z" /><rect x="50.500" y="1.500" width="22" height="11" rx="3.500" fill="none" stroke="currentColor" strokeOpacity=".45" /><rect x="52.300" y="3.300" width="18.400" height="7.400" rx="2" /><path d="M74.200 5v4c.9-.3 1.500-1.100 1.500-2s-.6-1.700-1.500-2Z" fillOpacity=".5" /></svg></div>
            <p>Appel entrant</p><strong>Nouveau client</strong><span>depuis votre site</span>
            <div className="tl-boutons"><u><i className="non" />Refuser</u><u><i className="oui" />Accepter</u></div>
          </div>
        </div>

        <div className="sc-titre">
          <h1>Votre site devient votre meilleur commercial.</h1>
          <p>Sites en 3D, référencement sur Google et dans les IA, publicité et vidéos pour vos réseaux.</p>
          <Link href="/#contact" className="btn btn-primary">Réserver un appel</Link>
        </div>

        <div className="sc-texte sc-haut" data-de="1.2" data-a="2.2">
          <h2><span>Être vu.</span></h2>
          <p><span>Un site qu’on a envie de faire défiler. En voici deux, signés Berlo.</span></p>
        </div>
        <div className="sc-texte sc-gauche" data-de="5.8" data-a="7.8">
          <h2><span>Être</span><span>trouvé.</span></h2>
          <p><span>Sur Google, dans les annonces et dans les réponses des IA.</span></p>
        </div>
        <div className="sc-texte sc-gauche" data-de="8.02" data-a="99">
          <h2><span>Être</span><span>choisi.</span></h2>
          <p><span>Un bouton d’appel toujours sous le pouce, et le téléphone sonne.</span></p>
        </div>
      </div>
    </section>
  );
}
