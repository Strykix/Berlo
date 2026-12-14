/**
 * Rendu WebGL des petites scènes 3D de l'accueil, chargé seulement sur PC Windows (voir `Relief.tsx`).
 *
 * Chaque scène refait à l'identique la version CSS : même perspective, mêmes rotations
 * (@keyframes spin3d et tilt de globals.css), mêmes dégradés, et mise en page lue sur les
 * éléments CSS restés en place (invisibles). Unités : 1 unité = 1 pixel CSS, z = 0 au plan de la page.
 */
import * as THREE from "three";
import { cubeFaces, formatTiles, pileCards } from "@/lib/relief";

export type ReliefScene = "cube" | "pile" | "formats";

const rad = THREE.MathUtils.degToRad;

/* ---------- Couleurs ---------- */

const hexToRgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => v / 255);
};
const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGamma = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

function toOklab(hex: string) {
  const [r, g, b] = hexToRgb(hex).map(toLinear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function fromOklab([L, a, b]: number[]) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const rgb = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((c) => Math.round(Math.min(1, Math.max(0, toGamma(c))) * 255));
  return `rgb(${rgb.join(",")})`;
}

/** Les dégradés Tailwind 4 (bg-gradient-to-br) se mélangent en OKLab ; un dégradé CSS écrit à la main, en sRGB. */
function stops(from: string, to: string, oklab: boolean): [number, string][] {
  if (!oklab) return [[0, from], [1, to]];
  const a = toOklab(from);
  const b = toOklab(to);
  return Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    return [t, fromOklab(a.map((v, k) => v + (b[k] - v) * t))];
  });
}

/* ---------- Mouvements (copies des @keyframes de globals.css) ---------- */

/** cubic-bezier CSS, résolu par dichotomie. */
function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const curve = (p1: number, p2: number, t: number) => 3 * p1 * t * (1 - t) ** 2 + 3 * p2 * t * t * (1 - t) + t ** 3;
  return (x: number) => {
    let lo = 0;
    let hi = 1;
    let t = x;
    for (let i = 0; i < 24; i++) {
      t = (lo + hi) / 2;
      if (curve(x1, x2, t) < x) lo = t;
      else hi = t;
    }
    return curve(y1, y2, t);
  };
}
const easeInOut = cubicBezier(0.42, 0, 0.58, 1);

/** @keyframes tilt : rotateY(-18deg) rotateX(8deg) ⇄ rotateY(18deg) rotateX(-6deg), ease-in-out. */
function tilt(group: THREE.Object3D, time: number, period: number) {
  const p = (((time % period) + period) % period) / period;
  const k = p < 0.5 ? easeInOut(p * 2) : 1 - easeInOut((p - 0.5) * 2);
  // CSS a l'axe y vers le bas : rotateX(a) devient une rotation de -a ici.
  group.rotation.set(-rad(8 - 14 * k), rad(-18 + 36 * k), 0, "YXZ");
}

/* ---------- Faces : dessinées en 2D puis posées en texture ---------- */

type Face = {
  w: number;
  h: number;
  radius: number;
  from: string;
  to: string;
  oklab: boolean;
  /** Angle CSS en degrés ; sans angle : « to bottom right ». */
  angle?: number;
  border?: string;
  label?: { text: string; font: string; color: string };
  /** box-shadow: 0 20px 50px -20px rgba(0,0,0,.9) */
  shadow?: boolean;
};

type Kit = {
  root: HTMLElement;
  scene: THREE.Scene;
  /** Centre d'un élément, en coordonnées de scène. */
  at: (el: Element) => THREE.Vector3;
  plane: (face: Face, opacity?: number) => THREE.Mesh;
};

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function paint(face: Face, scale: number) {
  // Marge transparente : les bords sont lissés par la texture plutôt que crénelés par la géométrie.
  const pad = face.shadow ? 80 : 3;
  const cw = face.w + pad * 2;
  const ch = face.h + pad * 2;
  const canvas = document.createElement("canvas");
  const k = Math.min(scale, 2048 / Math.max(cw, ch));
  canvas.width = Math.ceil(cw * k);
  canvas.height = Math.ceil(ch * k);
  const ctx = canvas.getContext("2d")!;
  const sx = canvas.width / cw;
  const sy = canvas.height / ch;
  ctx.setTransform(sx, 0, 0, sy, pad * sx, pad * sy);
  const { w, h, radius } = face;

  if (face.shadow) {
    // Ombre seule : la forme est dessinée hors du canevas et seule son ombre y revient.
    // Le flou du canevas suit la même règle que le CSS (σ = flou / 2) ; il s'exprime en pixels du canevas.
    const away = 100000;
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,.9)";
    ctx.shadowBlur = 50 * sx;
    ctx.shadowOffsetX = away * sx;
    ctx.shadowOffsetY = 20 * sy;
    ctx.fillRect(20 - away, 20, w - 40, h - 40);
    ctx.restore();
  }

  const [dx, dy] = (() => {
    if (face.angle !== undefined) return [Math.sin(rad(face.angle)), -Math.cos(rad(face.angle))];
    const n = Math.hypot(w, h);
    return [h / n, w / n]; // « to bottom right » : perpendiculaire à la diagonale bas-gauche / haut-droite
  })();
  const len = Math.abs(w * dx) + Math.abs(h * dy);
  const grad = ctx.createLinearGradient(w / 2 - (dx * len) / 2, h / 2 - (dy * len) / 2, w / 2 + (dx * len) / 2, h / 2 + (dy * len) / 2);
  for (const [t, c] of stops(face.from, face.to, face.oklab)) grad.addColorStop(t, c);
  roundRect(ctx, 0, 0, w, h, radius);
  ctx.fillStyle = grad;
  ctx.fill();

  if (face.border) {
    roundRect(ctx, 0.5, 0.5, w - 1, h - 1, radius - 0.5);
    ctx.strokeStyle = face.border;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  if (face.label?.text) {
    ctx.font = face.label.font;
    ctx.fillStyle = face.label.color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(face.label.text, w / 2, h / 2);
  }

  return { canvas, pad };
}

const vertexShader = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

// Texture en alpha prémultiplié, sans conversion de couleurs : on compose en sRGB, comme le navigateur.
const fragmentShader = /* glsl */ `
uniform sampler2D map; uniform float opacity;
varying vec2 vUv;
void main(){ gl_FragColor = texture2D(map, vUv) * opacity; }`;

const fontOf = (el: Element | null) => {
  const cs = getComputedStyle(el ?? document.body);
  return `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
};
const radiusOf = (el: Element | null) => (el ? parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0 : 0);

/* ---------- Scènes ---------- */

const scenes: Record<ReliefScene, (kit: Kit) => (time: number) => void> = {
  /** Cube du cadre 1:1 (MotionPacks) : @keyframes spin3d, 9 s, linéaire. */
  cube({ root, scene, at, plane }) {
    const box = root.querySelector("[data-relief-box]")!;
    const size = box.getBoundingClientRect().width;
    const first = box.firstElementChild;
    const cube = new THREE.Group();
    cube.position.copy(at(box));
    cubeFaces.forEach((f) => {
      const mesh = plane({
        w: size,
        h: size,
        radius: radiusOf(first),
        from: f.from,
        to: f.to,
        oklab: true,
        border: "rgba(255,255,255,.3)", // border-white/30
        label: f.label ? { text: f.label, font: fontOf(first), color: "rgba(255,255,255,.95)" } : undefined,
      });
      mesh.position.z = size / 2;
      const pivot = new THREE.Group();
      if (f.axis === "Y") pivot.rotation.y = rad(f.deg);
      else pivot.rotation.x = -rad(f.deg);
      pivot.add(mesh);
      cube.add(pivot);
    });
    scene.add(cube);
    return (time) => cube.rotation.set(rad(22), ((time / 9) % 1) * Math.PI * 2, 0, "XYZ");
  },

  /** Cartes empilées du cadre 16:9 (MotionPacks) : @keyframes tilt, 6 s. */
  pile({ root, scene, at, plane }) {
    const box = root.querySelector("[data-relief-box]")!;
    const r = box.getBoundingClientRect();
    const pile = new THREE.Group();
    pile.position.copy(at(box));
    pileCards.forEach((c, i) => {
      const mesh = plane(
        { w: r.width, h: r.height, radius: radiusOf(box.firstElementChild), from: c.from, to: c.to, oklab: false, angle: 135, border: "rgba(255,255,255,.2)" },
        1 - i * 0.25,
      );
      mesh.position.set(i * 12, i * 8, i * -26);
      mesh.renderOrder = -i; // de l'arrière vers l'avant
      pile.add(mesh);
    });
    scene.add(pile);
    return (time) => tilt(pile, time, 6);
  },

  /** Formats 9:16, 1:1 et 16:9 de la carte « Packs vidéo motion 3D » : @keyframes tilt, 5 s, décalés. */
  formats({ root, scene, at, plane }) {
    const boxes = Array.from(root.querySelectorAll("[data-relief-box]"));
    const tiles = formatTiles.map((f, i) => {
      const box = boxes[i];
      const r = box.getBoundingClientRect();
      const tile = new THREE.Group();
      tile.position.copy(at(box));
      const mesh = plane({
        w: r.width,
        h: r.height,
        radius: radiusOf(box),
        from: f.from,
        to: f.to,
        oklab: true,
        shadow: true,
        label: { text: f.l, font: fontOf(box.querySelector("span")), color: "rgba(255,255,255,.9)" },
      });
      mesh.renderOrder = i; // ordre de la page, comme en CSS
      tile.add(mesh);
      scene.add(tile);
      return tile;
    });
    return (time) => tiles.forEach((tile, i) => tilt(tile, Math.max(0, time - formatTiles[i].d), 5));
  },
};

/* ---------- Montage ---------- */

/** Dessine la scène dans `canvas`. Renvoie la fonction d'arrêt, ou null si WebGL n'est pas disponible. */
export function mountRelief(canvas: HTMLCanvasElement, root: HTMLElement, name: ReliefScene): (() => void) | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    return null;
  }
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // aucune conversion de couleurs
  renderer.setClearColor(0x000000, 0);
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 1, 10000);

  let trash: { dispose(): void }[] = [];
  let animate: ((time: number) => void) | null = null;

  const build = () => {
    trash.forEach((d) => d.dispose());
    trash = [];
    scene.clear();
    animate = null;

    const W = canvas.clientWidth;
    const H = canvas.clientHeight;
    const persp = root.querySelector("[data-relief-persp]") ?? root.closest("[data-relief-persp]");
    if (!W || !H || !persp) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(W, H, false);

    // Caméra placée comme l'œil du CSS : à `perspective` pixels devant le centre de l'élément qui la porte.
    const cr = canvas.getBoundingClientRect();
    const pr = persp.getBoundingClientRect();
    const P = parseFloat(getComputedStyle(persp).perspective) || 800;
    const ox = pr.left + pr.width / 2 - cr.left;
    const oy = pr.top + pr.height / 2 - cr.top;
    camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(H / 2 / P));
    camera.aspect = W / H;
    camera.far = P * 4;
    camera.position.set(0, 0, P);
    camera.setViewOffset(W, H, W / 2 - ox, H / 2 - oy, W, H);

    const at = (el: Element) => {
      const r = el.getBoundingClientRect();
      return new THREE.Vector3(r.left + r.width / 2 - cr.left - ox, -(r.top + r.height / 2 - cr.top - oy), 0);
    };
    const plane = (face: Face, opacity = 1) => {
      const { canvas: art, pad } = paint(face, dpr * 1.5);
      const map = new THREE.CanvasTexture(art);
      map.colorSpace = THREE.NoColorSpace;
      map.premultiplyAlpha = true;
      map.anisotropy = aniso;
      const geometry = new THREE.PlaneGeometry(face.w + pad * 2, face.h + pad * 2);
      const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: { map: { value: map }, opacity: { value: opacity } },
        transparent: true,
        premultipliedAlpha: true,
        depthTest: false,
        depthWrite: false,
      });
      trash.push(map, geometry, material);
      return new THREE.Mesh(geometry, material);
    };
    animate = scenes[name]({ root, scene, at, plane });
  };

  let visible = false;
  let raf = 0;
  let pending = 0;
  let stopped = false;
  const t0 = performance.now();
  const frame = (now: number) => {
    raf = 0;
    if (stopped || !visible || !animate) return;
    animate((now - t0) / 1000);
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  };
  const kick = () => {
    if (!raf && visible && animate) raf = requestAnimationFrame(frame);
  };

  // On ne dessine que lorsque la scène est à l'écran.
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    kick();
  });
  io.observe(canvas);

  // Reconstruit la scène quand la taille change (le premier appel construit la scène).
  const ro = new ResizeObserver(() => {
    cancelAnimationFrame(pending);
    pending = requestAnimationFrame(() => {
      build();
      kick();
    });
  });
  document.fonts.ready.then(() => {
    if (!stopped) ro.observe(canvas);
  });

  return () => {
    stopped = true;
    cancelAnimationFrame(raf);
    cancelAnimationFrame(pending);
    io.disconnect();
    ro.disconnect();
    trash.forEach((d) => d.dispose());
    renderer.dispose();
    renderer.forceContextLoss(); // rend le contexte WebGL au navigateur tout de suite
  };
}
