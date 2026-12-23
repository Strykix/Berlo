import { effacerBords } from "../bords";

/**
 * Une toile WebGL plein écran, posée au-dessus de la page le temps d'une animation, puis détruite.
 * Un seul programme par toile : tout le dessin tient dans le fragment. Rien n'est chargé avant que le visiteur approche d'un bouton.
 */
export type Effet = {
  c: HTMLCanvasElement;
  /** Taille de la toile en pixels CSS, et pixels réels par pixel CSS. */
  l: number;
  h: number;
  d: number;
  cadrer(l: number, h: number, pixels: number, densite?: number): void;
  u(nom: string, ...v: number[]): void;
  texture(source: TexImageSource): void;
  /** Dessine l'image de l'instant `ms`. Carte graphique à la peine : moins de pixels, pas moins d'images. */
  dessiner(ms?: number): void;
  detruire(): void;
};

export function ouvrir(fragment: string): Effet | null {
  const c = document.createElement("canvas");
  c.className = "effet";
  c.setAttribute("aria-hidden", "true");
  const gl = c.getContext("webgl", { antialias: false, failIfMajorPerformanceCaveat: true });
  if (!gl) return null;
  const prog = gl.createProgram()!, lieux = new Map<string, WebGLUniformLocation | null>();
  for (const [type, code] of [[gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"], [gl.FRAGMENT_SHADER, `precision highp float;${fragment}`]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, code);
    gl.compileShader(s);
    gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  const detruire = () => { c.remove(); gl.getExtension("WEBGL_lose_context")?.loseContext(); };
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { detruire(); return null; }
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(prog, "a");
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));

  let avant = 0, lentes = 0, images = 0;
  const e: Effet = {
    c, l: 0, h: 0, d: 1, detruire,
    cadrer(l, h, pixels, densite = devicePixelRatio || 1) {
      e.l = l; e.h = h; e.d = Math.min(densite, Math.sqrt(pixels / (l * h)));
      c.width = Math.round(l * e.d); c.height = Math.round(h * e.d);
      gl.viewport(0, 0, c.width, c.height);
      e.u("R", l, h); e.u("D", c.width / l);
    },
    u(nom, ...v) {
      if (!lieux.has(nom)) lieux.set(nom, gl.getUniformLocation(prog, nom));
      const o = lieux.get(nom)!;
      if (v.length === 1) gl.uniform1f(o, v[0]); else if (v.length === 2) gl.uniform2f(o, v[0], v[1]); else if (v.length === 3) gl.uniform3f(o, v[0], v[1], v[2]); else gl.uniform4f(o, v[0], v[1], v[2], v[3]);
    },
    texture(source) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source); },
    dessiner(ms = 0) {
      if (ms && avant && ++images <= 14 && ms - avant > 24 && ++lentes === 6) e.cadrer(e.l, e.h, e.l * e.h * e.d * e.d * 0.45);
      avant = ms;
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
  return e;
}

/**
 * Quelques mots en très grand, centrés dans l'écran : dessinés à part, pour que le verre puisse les déformer.
 * `suite` : place à garder après la dernière lettre, en part de la taille des lettres. `fin` : où s'arrête la dernière ligne.
 */
export function lettrage(lignes: string[], l: number, h: number, d: number, couleur: string, large = 0.86, haut = 0.4, suite = 0) {
  const c = Object.assign(document.createElement("canvas"), { width: Math.round(l * d), height: Math.round(h * d) }), x = c.getContext("2d")!;
  const police = (t: number) => { x.font = `700 ${t}px ${getComputedStyle(document.body).fontFamily}`; if ("letterSpacing" in x) x.letterSpacing = `${-0.055 * t}px`; };
  police(100);
  const taille = Math.min((l * large * 100) / (Math.max(...lignes.map((m) => x.measureText(m).width)) + suite * 100), (h * haut) / lignes.length);
  x.scale(c.width / l, c.height / h);
  police(taille);
  x.fillStyle = couleur;
  x.textAlign = "center";
  const milieu = l / 2 - (0.0275 + suite / 2) * taille, base = (i: number) => h / 2 + taille * (0.35 + (i - (lignes.length - 1) / 2) * 0.9);
  lignes.forEach((m, i) => x.fillText(m, milieu, base(i)));
  return { c, taille, fin: { x: milieu + x.measureText(lignes[lignes.length - 1]).width / 2, y: base(lignes.length - 1) } };
}

export const borne = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Où en est `t` entre a et b, de 0 à 1, avec un départ et une arrivée en douceur. */
export const doux = (t: number, a: number, b: number) => { const k = borne((t - a) / (b - a)); return k * k * k * (k * (k * 6 - 15) + 10); };
export const portrait = () => innerWidth <= 760 || innerWidth / innerHeight <= 0.8;
/**
 * Pose un élément sur tout l'écran. Safari sur iPhone coupe sous ses propres barres ce qui est fixé à l'écran, et y laisse voir la page :
 * là, l'élément est posé dans la page, dépasse de `marge` en haut et en bas, et `tenir` le garde en face de l'écran à chaque image.
 * `rendre` : à appeler à la fin.
 */
export function couvrir(el: HTMLElement) {
  document.body.append(el);
  const marge = CSS.supports("-webkit-touch-callout", "none") ? 100 : 0;
  let haut = NaN;
  const tenir = () => { if (marge && haut !== scrollY) el.style.top = `${(haut = scrollY) - marge}px`; };
  if (marge) { el.style.position = "absolute"; el.style.height = `${innerHeight + 2 * marge}px`; tenir(); }
  effacerBords(true);
  return { l: innerWidth, h: el.clientHeight || innerHeight, marge, tenir, rendre: () => effacerBords(false) };
}
