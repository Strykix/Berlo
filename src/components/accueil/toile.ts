/**
 * La toile de l'accueil : des images et des vidéos posées en perspective dans un seul <canvas>, en WebGL.
 * Le navigateur n'a donc aucune transformation 3D en CSS à calculer, seulement une image à afficher.
 * Si la carte graphique refuse le WebGL, les mêmes dessins passent par le canvas 2D, sans la perspective.
 */
export type Point = [number, number];
/** Haut gauche, haut droit, bas droit, bas gauche, en pixels CSS depuis le coin haut gauche de la toile. */
export type Quad = [Point, Point, Point, Point];
export type Couleur = [number, number, number];

/** Une image de la toile. `version` change quand son contenu change (image suivante d'une vidéo). */
export type Image = { source: TexImageSource | null; l: number; h: number; version: number; nette?: boolean };
export const image = (source: TexImageSource | null, l: number, h: number, nette = false): Image => ({ source, l, h, version: 1, nette });

type Options = { zone?: [number, number, number, number]; alpha?: number; avec?: Image; melange?: number; fondu?: boolean };
export type Toile = {
  webgl: boolean;
  taille(l: number, h: number, densite: number): void;
  debut(): void;
  /** Pose une image (ou la zone [x, y, l, h] de cette image, en fractions) sur quatre coins. */
  pose(im: Image, q: Quad, o?: Options): void;
  disque(c: Couleur, x: number, y: number, rayon: number): void;
  /** Envoie l'image à la carte graphique. */
  envoie(im: Image): void;
  /** Libère la place d'une image ; elle sert à la suivante de même taille. */
  oublie(im: Image): void;
  detruit(): void;
};

/** Matrice (en colonnes) qui envoie le carré unité sur quatre coins. */
function projection([a, b, c, d]: Quad) {
  const x1 = b[0] - c[0], x2 = d[0] - c[0], x3 = a[0] - b[0] + c[0] - d[0], y1 = b[1] - c[1], y2 = d[1] - c[1], y3 = a[1] - b[1] + c[1] - d[1];
  const det = x1 * y2 - x2 * y1 || 1e-9, g = (x3 * y2 - x2 * y3) / det, k = (x1 * y3 - x3 * y1) / det;
  return [b[0] - a[0] + g * b[0], b[1] - a[1] + g * b[1], g, d[0] - a[0] + k * d[0], d[1] - a[1] + k * d[1], k, a[0], a[1], 1];
}
/** Pour poser des morceaux dans un plan de l x h points dont on connaît les quatre coins à l'écran. */
export function plan(l: number, h: number, q: Quad) {
  const m = projection(q);
  const p = (x: number, y: number): Point => { const u = x / l, v = y / h, w = m[2] * u + m[5] * v + m[8]; return [(m[0] * u + m[3] * v + m[6]) / w, (m[1] * u + m[4] * v + m[7]) / w]; };
  return (x: number, y: number, L: number, H: number): Quad => [p(x, y), p(x + L, y), p(x + L, y + H), p(x, y + H)];
}

const SOMMETS = `#version 300 es
uniform mat3 m; uniform vec2 t; in vec2 a; out vec2 v;
void main() { v = a; vec3 p = m * vec3(a, 1.); gl_Position = vec4(p.x / t.x * 2. - p.z, p.z - p.y / t.y * 2., 0., p.z); }`;
const PHOTO = `#version 300 es
precision highp float;
uniform sampler2D i0, i1; uniform vec4 z; uniform float alpha, melange, fondu; in vec2 v; out vec4 c;
void main() {
  vec2 q = z.xy + v * z.zw;
  c = texture(i0, q);
  if (melange > 0.) c = mix(c, texture(i1, q), melange);
  if (fondu > 0.) c *= clamp(min(v.x, 1. - v.x) * 20., 0., 1.) * clamp((.99 - v.y) / .14, 0., 1.);
  c *= alpha;
}`;
const DISQUE = `#version 300 es
precision highp float;
uniform vec3 couleur, o; uniform vec2 t; uniform float d; out vec4 c;
void main() { vec2 p = vec2(gl_FragCoord.x, t.y * d - gl_FragCoord.y) / d; c = vec4(couleur, 1.) * clamp((o.z - distance(p, o.xy)) * d + .5, 0., 1.); }`;

function enWebgl(canvas: HTMLCanvasElement, perdu: () => void, rendu: () => void): Toile | null {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, depth: false, stencil: false, premultipliedAlpha: true, powerPreference: "high-performance", failIfMajorPerformanceCaveat: true });
  if (!gl) return null;
  type Programme = { p: WebGLProgram; u: Record<string, WebGLUniformLocation | null> };
  let photo: Programme, rond: Programme, vivant = true, actif: Programme | null = null;
  let places = new WeakMap<Image, { t: WebGLTexture; version: number; l: number; h: number }>(), libres: { t: WebGLTexture; l: number; h: number }[] = [];
  const programme = (fragment: string, noms: string[]): Programme => {
    const p = gl.createProgram()!;
    for (const [genre, code] of [[gl.VERTEX_SHADER, SOMMETS], [gl.FRAGMENT_SHADER, fragment]] as const) { const s = gl.createShader(genre)!; gl.shaderSource(s, code); gl.compileShader(s); gl.attachShader(p, s); }
    gl.bindAttribLocation(p, 0, "a");
    gl.linkProgram(p);
    return { p, u: Object.fromEntries(noms.map((n) => [n, gl.getUniformLocation(p, n)])) };
  };
  const preparer = () => {
    photo = programme(PHOTO, ["m", "t", "i0", "i1", "z", "alpha", "melange", "fondu"]);
    rond = programme(DISQUE, ["m", "t", "couleur", "o", "d"]);
    if (!gl.getProgramParameter(photo.p, gl.LINK_STATUS) || !gl.getProgramParameter(rond.p, gl.LINK_STATUS)) return false;
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    actif = null; places = new WeakMap(); libres = [];
    return true;
  };
  if (!preparer()) return null;
  const surPerte = (e: Event) => { e.preventDefault(); vivant = false; perdu(); };
  const surRetour = () => { vivant = preparer(); if (vivant) rendu(); };
  canvas.addEventListener("webglcontextlost", surPerte);
  canvas.addEventListener("webglcontextrestored", surRetour);

  let L = 1, H = 1, D = 1;
  const prendre = (q: Programme) => { if (actif !== q) { gl.useProgram(q.p); actif = q; } return q.u; };
  const envoie = (im: Image) => {
    let e = places.get(im);
    if (!vivant || (e && e.version === im.version) || !im.source) return e?.t;
    const neuve = !e, i = neuve && !im.nette ? libres.findIndex((x) => x.l === im.l && x.h === im.h) : -1, reprise = i >= 0;
    if (!e) { e = { t: reprise ? libres.splice(i, 1)[0].t : gl.createTexture()!, version: 0, l: im.l, h: im.h }; places.set(im, e); }
    gl.bindTexture(gl.TEXTURE_2D, e.t);
    if (reprise) gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, im.source as ImageBitmap);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im.source as ImageBitmap);
    if (neuve && !reprise) for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_MIN_FILTER, im.nette ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    if (im.nette) {
      gl.generateMipmap(gl.TEXTURE_2D);
      const x = gl.getExtension("EXT_texture_filter_anisotropic");
      if (x) gl.texParameterf(gl.TEXTURE_2D, x.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    }
    e.version = im.version;
    return e.t;
  };
  const libere = () => { canvas.removeEventListener("webglcontextlost", surPerte); canvas.removeEventListener("webglcontextrestored", surRetour); vivant = false; };
  return {
    webgl: true,
    taille(l, h, d) { L = l; H = h; D = d; canvas.width = Math.round(l * d); canvas.height = Math.round(h * d); gl.viewport(0, 0, canvas.width, canvas.height); },
    debut() { if (!vivant) return; gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); },
    pose(im, q, { zone = [0, 0, 1, 1], alpha = 1, avec, melange = 0, fondu = false } = {}) {
      if (!vivant || alpha <= 0) return;
      const t0 = envoie(im), t1 = avec && melange > 0 ? envoie(avec) : null;
      if (!t0) return;
      const u = prendre(photo);
      if (t1) { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, t1); gl.activeTexture(gl.TEXTURE0); }
      gl.bindTexture(gl.TEXTURE_2D, t0);
      gl.uniform1i(u.i0, 0); gl.uniform1i(u.i1, t1 ? 1 : 0);
      gl.uniformMatrix3fv(u.m, false, projection(q)); gl.uniform2f(u.t, L, H); gl.uniform4fv(u.z, zone);
      gl.uniform1f(u.alpha, alpha); gl.uniform1f(u.melange, t1 ? melange : 0); gl.uniform1f(u.fondu, fondu ? 1 : 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    disque([r, v, b], x, y, rayon) {
      if (!vivant || rayon <= 0) return;
      // il couvre toute la toile : un simple aplat suffit
      if ([[0, 0], [L, 0], [0, H], [L, H]].every(([a, c]) => Math.hypot(a - x, c - y) < rayon - 1)) { gl.clearColor(r, v, b, 1); gl.clear(gl.COLOR_BUFFER_BIT); return; }
      const u = prendre(rond), g = Math.max(0, x - rayon - 1), h = Math.max(0, y - rayon - 1), d = Math.min(L, x + rayon + 1), c = Math.min(H, y + rayon + 1);
      gl.uniformMatrix3fv(u.m, false, projection([[g, h], [d, h], [d, c], [g, c]])); gl.uniform2f(u.t, L, H); gl.uniform1f(u.d, D);
      gl.uniform3f(u.couleur, r, v, b); gl.uniform3f(u.o, x, y, rayon);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    envoie,
    oublie(im) { const e = places.get(im); if (!e) return; places.delete(im); if (!im.nette && libres.length < 6) libres.push(e); else gl.deleteTexture(e.t); },
    detruit: libere,
  };
}

function en2d(canvas: HTMLCanvasElement): Toile {
  const c = canvas.getContext("2d"), rien = () => {};
  let D = 1;
  if (!c) return { webgl: false, taille: rien, debut: rien, pose: rien, disque: rien, envoie: rien, oublie: rien, detruit: rien };
  return {
    webgl: false,
    taille(l, h, d) { D = d; canvas.width = Math.round(l * d); canvas.height = Math.round(h * d); },
    debut() { c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, canvas.width, canvas.height); },
    pose(im, [a, b, , d], { zone: [x, y, l, h] = [0, 0, 1, 1], alpha = 1 } = {}) {
      if (!im.source || alpha <= 0) return;
      c.setTransform((b[0] - a[0]) * D, (b[1] - a[1]) * D, (d[0] - a[0]) * D, (d[1] - a[1]) * D, a[0] * D, a[1] * D);
      c.globalAlpha = alpha;
      c.drawImage(im.source as CanvasImageSource, x * im.l, y * im.h, l * im.l, h * im.h, 0, 0, 1, 1);
      c.globalAlpha = 1;
    },
    disque([r, v, b], x, y, rayon) { if (rayon <= 0) return; c.setTransform(D, 0, 0, D, 0, 0); c.fillStyle = `rgb(${r * 255} ${v * 255} ${b * 255})`; c.beginPath(); c.arc(x, y, rayon, 0, 7); c.fill(); },
    envoie: rien, oublie: rien, detruit: rien,
  };
}

export const creerToile = (canvas: HTMLCanvasElement, perdu: () => void, rendu: () => void) => enWebgl(canvas, perdu, rendu) ?? en2d(canvas);

/** Charge une image prête à dessiner, décodée hors du fil principal. */
export async function charge(adresse: string, nette = false): Promise<Image | null> {
  try {
    const r = await fetch(adresse);
    if (!r.ok) return null;
    const b = await createImageBitmap(await r.blob(), { premultiplyAlpha: "premultiply" });
    return image(b, b.width, b.height, nette);
  } catch { return null; }
}

/** Finesse de la toile : celle de l'appareil, sans dépasser ce qu'une carte graphique modeste remplit sans effort. */
export const densite = (l: number, h: number, frein: number) => Math.max(1, Math.min(devicePixelRatio || 1, 2, Math.sqrt((l < 760 ? 1.5e6 : 4.4e6) / (l * h))) * frein);
