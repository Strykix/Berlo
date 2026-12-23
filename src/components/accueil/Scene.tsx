"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { bords } from "@/components/bords";
import { charge, creerToile, densite, image, plan, type Couleur, type Image, type Point, type Quad } from "./toile";
import places from "./places.json";
import ecrans from "./ecrans.json";

/** Moments où la page s'arrête quand le visiteur a demandé moins d'animations. */
const ARRETS = [0, 2, 3.15, 5, 6.95, 7.6, 8.8];
const LONG = 9; // hauteurs d'écran à défiler
const N = 96; // photos de l'ouverture
const EC = 1512, EH = 982, BARRE = 37, SITE = EH - BARRE; // l'écran d'un MacBook Pro 14 pouces, en points
const MOT = "Irrésistible";
/** Les sites clients sont filmés dans sept formats : [forme minimale de la fenêtre, largeur / hauteur ; nom]. Rien n'est coupé sur les côtés. */
const FORMATS: [number, string][] = [[1.93, "ruban"], [1.7, "large"], [1.52, "moyen"], [1.37, "paysage"], [1.05, "carre"], [0.66, "tablette"], [0, "m"]];
const ROUGE = { e: 0.8, y: 0.19, eP: 1.06, yP: 0.08 }; // l'ordinateur sur la scène rouge : taille et hauteur, en large et en portrait
const CLAIR: Couleur = [238 / 255, 240 / 255, 242 / 255], AMBRE: Couleur = [1, 179 / 255, 71 / 255];
const DESSOUS = 42; // hauteur, en pixels, du milieu de la barre du haut

const borne = (x: number) => Math.min(1, Math.max(0, x));
const doux = (x: number) => { const t = borne(x); return t * t * t * (t * (6 * t - 15) + 10); };
const mel = (a: number, b: number, t: number) => a + (b - a) * t;
/** Une zone de la planche ecran.webp (tools/objet/ecrans.html), qui mesure 1080 x 2372 points. */
const zone = (x: number, y: number, l: number, h: number): [number, number, number, number] => [x / 1080, y / 2372, l / 1080, h / 2372];

/** Un site client filmé en ligne, tel qu'on le voit sur l'écran de l'ordinateur. La version plein écran est choisie dans mesurer(). */
function Film({ nom, titre }: { nom: string; titre: string }) {
  return (
    <video poster={`/accueil/${nom}.webp`} muted loop playsInline controls preload="none" aria-label={titre}>
      <source media="(max-width: 759px)" src={`/accueil/${nom}-s.mp4`} type="video/mp4" />
      <source src={`/accueil/${nom}.mp4`} type="video/mp4" />
    </video>
  );
}

/** Le HEVC en 10 bits quand la puce de l'appareil le décode elle-même, sinon le H.264, que toutes savent lire. */
async function hevc() {
  if (/Android/.test(navigator.userAgent)) return false;
  try {
    const r = await navigator.mediaCapabilities.decodingInfo({ type: "file", video: { contentType: 'video/mp4; codecs="hvc1.2.4.L150.B0"', width: 2560, height: 1440, bitrate: 3e6, framerate: 30 } });
    return r.supported && r.smooth && r.powerEfficient;
  } catch { return false; }
}

/**
 * L'ouverture : un MacBook Pro photographié (tools/objet/objets.py), que le défilement ouvre, traverse et déplace.
 * L'appareil photo et le châssis ne bougent jamais : seul le capot s'ouvre. Les photos, l'écran et les fonds sont dessinés
 * dans une seule toile WebGL (toile.ts) : aucune 3D en CSS, aucun grand calque à redessiner pendant le défilement.
 */
export default function Scene() {
  const boite = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = boite.current!, $ = <T extends HTMLElement>(s: string) => el.querySelector<T>(s)!;
    const calme = matchMedia("(prefers-reduced-motion: reduce)").matches, doigt = matchMedia("(pointer: coarse)").matches;
    const page = document.querySelector<HTMLElement>(".accueil")!, sections = [...document.querySelectorAll<HTMLElement>("main > [data-ton]")];
    const mac = $(".sc-mac"), iphone = $(".sc-iphone"), titre = $(".sc-titre"), mot = $(".sc-mot"), lettres = [...mot.children] as HTMLElement[], cadreEl = $(".sc-cadre"), pleine = $(".sc-pleine"), coupe = $(".sc-pleine > div");
    const [v0, v1] = [...el.querySelectorAll<HTMLVideoElement>(".sc-films video")], [m0, m1] = [...pleine.querySelectorAll("video")];
    const textes = [...el.querySelectorAll<HTMLElement>("[data-de]")].map((e) => ({ e, a: +e.dataset.de!, b: +e.dataset.a! }));
    // les boutons de lecture ne servent que sans JavaScript, ou en plein écran quand le visiteur a demandé moins d'animations
    v0.controls = v1.controls = false;
    if (calme) { pleine.removeAttribute("aria-hidden"); [m0, m1].forEach((m, i) => { m.controls = true; m.setAttribute("aria-label", [v0, v1][i].getAttribute("aria-label")!); }); }

    let mort = false, vw = 0, vh = 0, bas = 0, L = 0, H = 0, portrait = false, petit = false, s = -1, cible = 0, raf = 0, visible = true, avantS = 0, vise = 0, demandee = false, format = "", enHevc = false;
    const demande = () => { if (!raf && !mort) raf = requestAnimationFrame(tour); };

    // ---------- les images de la toile ----------
    const fichiers: (Blob | undefined)[] = Array(N), photos: (Image | undefined)[] = Array(N), encours = new Set<number>(), attente: Image[] = [];
    let jourIm: Image | null = null, planche: Image | null = null;
    const affiches: (Image | null)[] = [null, null], films = [v0, v1].map((v) => ({ v, im: image(null, 1280, 800) }));
    const toile = creerToile($<HTMLCanvasElement>(".sc-toile"), () => {}, () => { oublier(); mesurer(true); preparer(); fixes(); demande(); });
    /** Une fois sur la carte graphique, l'image n'a plus besoin de rester en mémoire. */
    const envoyer = (im: Image) => { if (!toile.webgl || !im.source || im.source instanceof HTMLVideoElement) return; toile.envoie(im); (im.source as ImageBitmap).close(); im.source = null; };
    const oublier = () => { photos.fill(undefined); attente.length = 0; jourIm = planche = null; affiches.fill(null); };
    const fixes = async () => {
      const m = petit ? "-m" : "";
      const [j, p, a, b] = await Promise.all([charge(`/accueil/macbook${m}.webp`, true), charge(`/accueil/ecran${m}.webp`, true), charge("/accueil/dj.webp"), charge("/accueil/feu.webp")]);
      if (mort) return;
      jourIm = j; planche = p; affiches[0] = a; affiches[1] = b;
      for (const im of [j, p, a, b]) if (im) attente.push(im);
      demande();
    };
    for (const f of films) {
      const vu = () => { if (mort) return; f.im.source = f.v; f.im.l = f.v.videoWidth; f.im.h = f.v.videoHeight; f.im.version++; if (visible) demande(); f.v.requestVideoFrameCallback?.(vu); };
      if ("requestVideoFrameCallback" in f.v) f.v.requestVideoFrameCallback(vu); else (f.v as HTMLVideoElement).addEventListener("timeupdate", vu);
    }
    /** Prépare les photos autour de celle qu'on regarde et libère les autres ; une sur douze reste prête. */
    const preparer = () => {
      const utile = (k: number) => k % 12 === 0 || k === N - 1 || (s < 3.6 && Math.abs(k - vise) <= 6);
      for (let k = 0; k < N; k++) {
        const im = photos[k];
        if (!utile(k)) { if (im) { toile.oublie(im); (im.source as ImageBitmap | null)?.close(); photos[k] = undefined; } continue; }
        const f = fichiers[k];
        if (!f || im || encours.has(k)) continue;
        encours.add(k);
        createImageBitmap(f).then((b) => {
          encours.delete(k);
          if (mort) return b.close();
          photos[k] = image(b, b.width, b.height);
          attente.push(photos[k]!);
          demande();
        }, () => encours.delete(k));
      }
    };
    /** Charge l'ouverture : d'abord une photo sur huit, puis les images fixes, puis les autres photos, pour que le défilement réponde tout de suite. */
    const charger = async () => {
      if (demandee) return;
      demandee = true;
      const rang = (k: number) => (k % 12 ? (k % 4 ? (k % 2 ? 3 : 2) : 1) : 0), file = [...Array(N).keys()].sort((a, b) => rang(a) - rang(b) || a - b);
      const lot = async (ks: number[]) => {
        const suite = ks.values();
        await Promise.all([...Array(6)].map(async () => {
          for (const k of suite) {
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
      await lot(file.filter((k) => rang(k) === 0));
      await fixes();
      await lot(file.filter((k) => rang(k) > 0));
    };
    const voisine = (k: number) => { for (let d = 0; d < N; d++) { if (photos[k - d]) return k - d; if (photos[k + d]) return k + d; } return -1; };

    // ---------- la page ----------
    const ecrit = new Map<HTMLElement, Record<string, string>>();
    /** N'écrit un réglage que s'il a changé : ce qui est posé reste parfaitement immobile, et ne coûte rien. */
    const regle = (e: HTMLElement, cle: "transform" | "opacity" | "visibility", v: string) => { const d = ecrit.get(e) ?? {}; if (d[cle] === v) return; d[cle] = v; ecrit.set(e, d); e.style[cle] = v; };
    const pose = (e: HTMLElement, t: string) => regle(e, "transform", t);
    const note = (e: HTMLElement, cle: string, v: string) => { if (e.dataset[cle] !== v) e.dataset[cle] = v; };

    let frein = 1, essai = 0, compte = 0, somme = 0, avantEssai = 0;
    const cadrer = () => toile.taille(vw, bas, densite(vw, bas, frein));
    /** Appareil lent : on essaie une toile un peu moins fine et une barre du haut sans déviation, et on ne les garde que si le défilement y gagne vraiment. */
    const surveiller = (ms: number) => {
      if (essai > 1 || ms > 200) return;
      somme += ms;
      if (++compte < 45) return;
      const moyenne = somme / compte;
      compte = somme = 0;
      if (essai === 0 && moyenne > 21) { avantEssai = moyenne; essai = 1; frein = 0.7; document.documentElement.dataset.leger = "1"; cadrer(); }
      else if (essai === 1) { essai = 2; if (moyenne > avantEssai * 0.87) { frein = 1; delete document.documentElement.dataset.leger; cadrer(); } }
    };

    const mesurer = (force = false) => {
      // bas : toute la fenêtre, barre d'adresse rangée ; vh : ce qui en reste quand la barre est là, c'est lui qui place les objets
      const l = innerWidth, b = cadreEl.clientHeight, h = Math.round((el.clientHeight - b) / LONG);
      // sur téléphone, la barre d'adresse qui se range n'est pas un changement de taille
      if (!force && l === vw && h === vh && b === bas) return false;
      vw = l; vh = h; bas = b; portrait = vw / vh < 0.8; petit = vw < 760;
      L = Math.round(portrait ? Math.min(vw * 1.36, vh * 0.8) : Math.min(vw, vh * 1.6)); H = L / 1.6;
      cadrer();
      mac.style.width = L + "px"; mac.style.height = H + "px";
      const ht = vh * (portrait ? 0.46 : 0.68);
      iphone.style.width = ht * 0.75 + "px"; iphone.style.height = ht + "px";
      // le grand mot flotte juste au-dessus de l'ordinateur de la scène rouge, entier, sans toucher la barre du haut
      const haut = vh * (0.5 + (portrait ? ROUGE.yP : ROUGE.y)) + (portrait ? ROUGE.eP : ROUGE.e) * (places.jour[0][1] - 0.515) * H;
      mot.style.fontSize = "";
      const corps = Math.min(parseFloat(getComputedStyle(mot).fontSize), (haut - 84) / 0.855);
      mot.style.fontSize = corps.toFixed(1) + "px";
      mot.style.top = (haut - corps).toFixed(1) + "px";
      choisir();
      return true;
    };
    /** Plein écran : le film qui a la forme de la fenêtre. */
    const choisir = () => {
      const f = FORMATS.find(([min]) => vw / bas >= min)![1] + (enHevc ? "+" : "");
      if (f === format) return;
      format = f;
      [m0, m1].forEach((m, i) => {
        const nom = `/accueil/${["dj", "feu"][i]}-${f.replace("+", "")}`;
        const sources = [...(enHevc ? [[`${nom}.hevc.mp4`, 'video/mp4; codecs="hvc1.2.4.L150.B0"']] : []), [`${nom}.mp4`, "video/mp4"]];
        m.poster = `${nom}.webp`;
        m.replaceChildren(...sources.map(([src, type]) => Object.assign(document.createElement("source"), { src, type })));
        m.load();
      });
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
        if (!photos[k0] || (f > 0.01 && !photos[k0 + 1])) { const v = voisine(Math.round(k)); if (v >= 0) { k0 = v; f = 0; } }
      }
      const nom = jour ? "jour" : "nuit";
      if (el.dataset.prise !== nom) { el.dataset.prise = nom; preparer(); }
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
      const z = seg(2.25, 3.0) * (1 - seg(3.95, 4.65)), plein = Math.max(vw, bas * (EC / SITE)), e1 = Math.exp(mel(Math.log(e), Math.log(plein / lq), z));
      const cx = mel(x + e * qx, 0, z), cy = mel(y + e * qy, 0, z), tx = cx - e1 * qx, ty = cy - e1 * qy;
      // l'écran : collé à la photo, il ne s'en détache que pour devenir la page entière
      const m = doux((z - 0.55) / 0.45), p1 = vw / EC, R: Quad = [[-vw / 2, -vh / 2 - BARRE * p1], [vw / 2, -vh / 2 - BARRE * p1], [vw / 2, bas - vh / 2], [-vw / 2, bas - vh / 2]];
      const Q = q.map(([a, b], i) => [mel(a, (R[i][0] - tx) / e1, m) + L / 2, mel(b, (R[i][1] - ty) / e1, m) + H / 2]) as Quad;
      const face = (Q[1][0] - Q[0][0]) * (Q[3][1] - Q[0][1]) - (Q[1][1] - Q[0][1]) * (Q[3][0] - Q[0][0]), allume = jour ? 1 : toile.webgl ? seg(0.3, 0.62) : lin(1.6, 1.75);
      const passe = seg(3.25, 3.85), rech = seg(5.45, 5.85), entier = z > (vw / vh > 1.62 ? 0.92 : 0.16);
      const rayon = Math.hypot(vw, bas), f1 = seg(5.35, 5.95), f2 = seg(7.75, 8.35);

      // ---------- la toile ----------
      if (z < 1) {
        const P = (a: number, b: number): Point => [vw / 2 + tx + e1 * (a - L / 2), vh / 2 + ty + e1 * (b - H / 2)], cadre: Quad = [P(0, 0), P(L, 0), P(L, H), P(0, H)];
        toile.debut();
        // le clair part de l'écran, l'ambre du téléphone
        toile.disque(CLAIR, vw / 2 + cx, vh / 2 + cy, f1 * rayon);
        toile.disque(AMBRE, vw * (portrait ? 0.7 : 0.82), vh * 0.62, f2 * rayon * 1.1);
        const photo = jour ? jourIm : photos[k0];
        if (photo) {
          toile.pose(photo, cadre, jour ? {} : { avec: photos[k0 + 1], melange: f > 0.01 ? f : 0, fondu: true });
          if (!jour) note(el, "pret", "1");
        }
        if (photo && face > 400 && allume > 0) {
          const E = plan(EC, EH, Q.map(([a, b]) => P(a, b)) as Quad);
          /** Un morceau de la page affichée à l'écran, coupé net aux bords de cet écran. */
          const couche = (im: Image | null, X: number, Y: number, l: number, h: number, [zx, zy, zl, zh]: [number, number, number, number] = [0, 0, 1, 1], alpha = 1) => {
            const a = Math.max(Y, BARRE), b = Math.min(Y + h, EH);
            if (im && b > a) toile.pose(im, E(X, a, l, b - a), { zone: [zx, zy + ((a - Y) / h) * zh, zl, ((b - a) / h) * zh], alpha: alpha * allume });
          };
          // les deux sites se suivent comme une seule page
          if (rech < 1) films.forEach((g, i) => couche(g.im.source ? g.im : affiches[i], 0, BARRE + (i - passe) * SITE, EC, SITE));
          const chat = seg(7.2, 7.45);
          if (rech > 0 && planche) {
            // la recherche : la question se tape, le bon résultat monte, puis l'assistant répond
            const Y = BARRE + (1 - rech) * SITE, r = (a: number, b: number, l: number, h: number, w: [number, number, number, number], alpha = 1) => couche(planche, a * 1.4, Y + b * 1.4, l * 1.4, h * 1.4, w, alpha);
            if (chat < 1) {
              r(0, 0, 1080, 675, zone(0, 0, 1080, 675));
              const large = ecrans.pas[Math.round(lin(5.95, 6.45) * (ecrans.pas.length - 1))], res = lin(6.4, 6.6), monte = seg(6.6, 7.05);
              if (large) r(ecrans.x, ecrans.y - 25, large, 50, zone(0, 1880, large, 50));
              r(ecrans.x + large + 4, ecrans.y - 20, 3, 40, zone(1048, 1890, 3, 30));
              for (let i = 0; i < 4; i++) {
                const b = 162 + (i === 3 ? 354 * (1 - monte) : i * 118 + monte * 148), h = i === 3 ? 134 : 108, g = i === 3 ? 0.03 * Math.sin(Math.PI * monte) : 0;
                r(60 - 480 * g, b - (h / 2) * g, 960 * (1 + g), h * (1 + g), zone(60, 1382 + i * 118, 960, h), borne(res * 4 - i * 0.6));
              }
            }
            if (chat > 0) r(0, (1 - chat) * 675, 1080, 675, zone(0, 691, 1080, 675));
          }
          if (planche) {
            toile.pose(planche, E(0, 0, EC, 37.8), { zone: zone(0, s < 3.6 || chat > 0.96 ? 1980 : 1940, 1080, 27), alpha: allume });
            toile.pose(planche, E(0, 0, EC, EH), { zone: zone(1, 2021, 538, 348), alpha: allume });
          }
        }
      }
      // en attendant la toile, la première photo suit le mouvement
      if (el.dataset.pret !== "1") pose(mac, `translate(-50%, -50%) translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${e1.toFixed(5)})`);

      // ---------- le plein écran ----------
      pose(m0, `translateY(${(-passe * 100).toFixed(3)}%)`); pose(m1, `translateY(${((1 - passe) * 100).toFixed(3)}%)`);
      if (entier !== pleine.hasAttribute("data-la")) pleine.toggleAttribute("data-la", entier);
      if (z > 0) {
        // la version plein écran naît dans l'écran de l'ordinateur, à sa largeur, puis grandit avec lui jusqu'à remplir la fenêtre
        // (fenêtre plus large que l'écran : elle prend le relais à la fin, quand les deux ont la même forme). Le relais dure 0,14 s, où que le visiteur s'arrête
        const g = Math.max(Q[0][0], Q[3][0]), d = Math.min(Q[1][0], Q[2][0]), h0 = Q[0][1] + (Q[3][1] - Q[0][1]) * (BARRE / EH);
        const large = e1 * (d - g), ech = Math.min(1, large / vw), haut = vh / 2 + ty + e1 * (h0 - H / 2), c = Math.max(0, bas - (e1 * (Q[3][1] - h0)) / ech - 1);
        // le bas est coupé par deux glissements opposés : le cadre remonte, le film redescend d'autant, rien n'est redessiné
        pose(pleine, `translate(${(vw / 2 + tx + e1 * ((g + d) / 2 - L / 2) - (vw * ech) / 2).toFixed(2)}px, ${(haut - c * ech).toFixed(2)}px) scale(${ech.toFixed(5)})`);
        pose(coupe, `translateY(${c.toFixed(2)}px)`);
      }

      // le rouge se pose pendant que le site couvre tout ; le grand mot monte, lettre après lettre
      // le cadre porte lui-même la couleur de la scène (sous la toile quand elle a tout recouvert)
      note(cadreEl, "fond", !jour ? "nuit" : f2 >= 1 ? "ambre" : f1 >= 1 ? "clair" : "rouge");
      const teinte = z > 0.8 ? "#0b0a09" : !jour ? "#000" : f2 > 0.7 ? "#ffb347" : f1 > 0.7 ? "#eef0f2" : "#c4141d";
      if (el.dataset.teinte !== teinte) { el.dataset.teinte = teinte; bords(); }
      regle(mot, "visibility", jour && f1 < 1 ? "visible" : "hidden");
      lettres.forEach((l, i) => { const d = Math.abs(i - (lettres.length - 1) / 2) * 0.045; pose(l, `translateY(${((1 - seg(4.12 + d, 4.78 + d)) * 145).toFixed(2)}%)`); });

      // le téléphone entre, se pose et ne bouge plus
      const arrive = seg(7.85, 8.5);
      regle(iphone, "visibility", arrive > 0 ? "visible" : "hidden");
      pose(iphone, `translate(-50%, -50%) translate(${((portrait ? 0.24 : 0.375) * vw).toFixed(2)}px, ${(mel(1.05, portrait ? 0.22 : 0.1, arrive) * vh).toFixed(2)}px)`);

      // textes
      pose(titre, `translateY(${(-seg(0.12, 0.75) * 46).toFixed(2)}svh)`);
      regle(titre, "opacity", String(1 - lin(0.35, 0.72)));
      regle(titre, "visibility", s > 0.75 ? "hidden" : "visible");
      for (const t of textes) note(t.e, "on", s >= t.a && s < t.b ? "1" : s >= t.b ? "2" : "0");
      note(page, "plein", z > 0.8 && visible ? "1" : "0");
      note(el, "ton", s > 5.62 ? "clair" : "nuit");

      // l'écran et le plein écran montrent le même instant du film ; chaque site reprend à son début quand il prend toute la place
      const franchit = (x: number) => avantS < x && s >= x && s < x + 0.7;
      if (franchit(2.3)) { m0.currentTime = 0; if (!portrait) v0.currentTime = 0; }
      if (franchit(3.3)) m1.currentTime = 0;
      if (franchit(3.95) && !portrait) v1.currentTime = m1.currentTime;
      avantS = s;

      // on ne lit que ce qu'on voit, et on charge un peu avant. En portrait (téléphones), un seul film est décodé à la fois
      const joue = (v: HTMLVideoElement, tot: boolean, on: boolean) => { if (tot && visible && v.preload === "none") v.preload = "auto"; if (on && visible && !calme) { if (v.paused) v.play().catch(() => {}); } else if (!v.paused) v.pause(); };
      const pres = z > (portrait ? 0.1 : 0);
      joue(v0, s > 0.3, s > 0.3 && s < 2.9 && !(portrait && entier));
      joue(m0, s > 1.3 && s < 4, pres && passe < 0.5);
      joue(m1, s > 2.4 && s < 4.8, pres && passe >= 0.5);
      joue(v1, s > 3.2 && s < 6, s > 4 && s < 5.95 && !(portrait && entier));
      if (s > 0.02) charger();
    };

    const lire = () => {
      const r = el.getBoundingClientRect();
      visible = r.bottom > 0 && r.top < innerHeight;
      cible = Math.min(LONG, Math.max(0, -r.top / vh));
      if (calme) cible = ARRETS.reduce((a, b) => (Math.abs(b - cible) < Math.abs(a - cible) ? b : a));
      if (visible && s !== cible) demande();
      // la barre du haut prend la couleur qui va avec ce qui passe dessous
      const dessous = r.bottom > DESSOUS ? el : sections.find((x) => { const b = x.getBoundingClientRect(); return b.top <= DESSOUS && b.bottom > DESSOUS; });
      note(page, "ton", dessous?.dataset.ton ?? "nuit");
      if (!visible) note(page, "plein", "0");
      bords();
    };
    let avant = 0, suite = false;
    const tour = (t: number) => {
      raf = 0;
      if (mort) return;
      const dt = Math.min(0.05, (t - avant) / 1000 || 0.016), s0 = s;
      if (suite) surveiller(t - avant);
      avant = t;
      // au doigt, la page suit de très près ; à la molette, les crans sont lissés
      s = s < 0 || calme || Math.abs(cible - s) > 2.5 ? cible : s + (cible - s) * (1 - Math.exp(-dt * (doigt ? 18 : 9)));
      if (Math.abs(cible - s) < 0.0005) s = cible;
      // une image par tour au plus part vers la carte graphique, la plus proche de ce qu'on regarde
      const im = attente.pop();
      if (im) envoyer(im);
      placer();
      suite = visible && s !== s0;
      if (suite || attente.length) demande();
      if (suite && el.getBoundingClientRect().bottom > DESSOUS) note(page, "ton", el.dataset.ton!);
    };
    const surTaille = () => { const change = mesurer(); lire(); if (change) placer(); };
    mesurer();
    lire();
    hevc().then((oui) => { if (oui && !mort) { enHevc = true; choisir(); } });
    addEventListener("scroll", lire, { passive: true });
    addEventListener("resize", surTaille);
    // après le premier affichage, on charge l'ouverture
    const depart = setTimeout(charger, 300);
    if (process.env.NODE_ENV !== "production" || location.hash === "#mesure") (window as unknown as { __sc: unknown }).__sc = { etat: () => ({ s, cible, webgl: toile.webgl, frein, essai }) };
    return () => {
      mort = true;
      clearTimeout(depart);
      cancelAnimationFrame(raf);
      removeEventListener("scroll", lire);
      removeEventListener("resize", surTaille);
      delete page.dataset.plein;
      photos.forEach((i) => (i?.source as ImageBitmap | null | undefined)?.close());
      toile.detruit();
    };
  }, []);

  return (
    <section ref={boite} className="sc" data-ton="nuit" data-teinte="#000" data-prise="nuit" style={{ height: `calc(${LONG * 100}svh + 100lvh)` }}>
      <span id="systeme" className="sc-ancre" style={{ top: `${1.95 * 100}svh` }} />
      <span id="clients" className="sc-ancre" style={{ top: `${3.05 * 100}svh` }} />
      <div className="sc-cadre">
        <p className="sc-mot" role="img" aria-label={MOT}>{[...MOT].map((l, i) => <span key={i} aria-hidden>{l}</span>)}</p>

        <div className="sc-mac">
          <picture className="sc-affiche">
            <source media="(max-width: 759px)" srcSet="/accueil/mac-m/000.webp" />
            <img src="/accueil/mac/000.webp" alt="" fetchPriority="high" width={1600} height={1000} />
          </picture>
        </div>
        <canvas className="sc-toile" aria-hidden />
        <div className="sc-films">
          <Film nom="dj" titre="Site d’une agence de DJs, créé par Berlo" />
          <Film nom="feu" titre="Boutique en ligne d’extincteurs design, créée par Berlo" />
        </div>

        <div className="sc-pleine" aria-hidden>
          <div>
            <video muted loop playsInline preload="none" />
            <video muted loop playsInline preload="none" />
          </div>
        </div>

        <picture className="sc-iphone">
          <source media="(max-width: 759px)" srcSet="/accueil/iphone-appel-m.webp" />
          <img src="/accueil/iphone-appel.webp" alt="iPhone affichant un appel entrant d’un nouveau client" fetchPriority="low" loading="lazy" decoding="async" width={1125} height={1500} />
        </picture>

        <div className="sc-titre">
          <h1>Un site 3D qui devient votre meilleur commercial.</h1>
          <p>Sites en 3D, référencement sur Google et dans les IA, publicité et vidéos pour vos réseaux.</p>
          <Link href="/#contact" className="btn verre">Réserver un appel</Link>
        </div>

        <div className="sc-texte sc-haut" data-de="1.2" data-a="2.2">
          <h2><span>Être vu.</span></h2>
          <p><span>Un site qu’on a envie de faire défiler. En voici deux, signés Berlo.</span></p>
        </div>
        <div className="sc-texte sc-gauche" data-de="5.8" data-a="7.8">
          <h2><span>Être</span>{" "}<span>trouvé.</span></h2>
          <p><span>Sur Google, dans les annonces et dans les réponses des IA.</span></p>
        </div>
        <div className="sc-texte sc-gauche" data-de="8.02" data-a="99">
          <h2><span>Être</span>{" "}<span>choisi.</span></h2>
          <p><span>Un bouton d’appel toujours sous le pouce, et le téléphone sonne.</span></p>
        </div>
      </div>
    </section>
  );
}
