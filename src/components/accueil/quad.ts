export type Quad = [[number, number], [number, number], [number, number], [number, number]];

/** Matrice CSS qui pose un rectangle w x h sur quatre coins (haut gauche, haut droit, bas droit, bas gauche). */
export function homographie(w: number, h: number, [a, b, c, d]: Quad) {
  const x1 = b[0] - c[0], x2 = d[0] - c[0], x3 = a[0] - b[0] + c[0] - d[0], y1 = b[1] - c[1], y2 = d[1] - c[1], y3 = a[1] - b[1] + c[1] - d[1];
  const det = x1 * y2 - x2 * y1 || 1e-9, g = (x3 * y2 - x2 * y3) / det, k = (x1 * y3 - x3 * y1) / det;
  const m = [b[0] - a[0] + g * b[0], b[1] - a[1] + g * b[1], 0, g, d[0] - a[0] + k * d[0], d[1] - a[1] + k * d[1], 0, k, 0, 0, 1, 0, a[0], a[1], 0, 1];
  for (const i of [0, 1, 3]) m[i] /= w;
  for (const i of [4, 5, 7]) m[i] /= h;
  return `matrix3d(${m.map((x) => +x.toFixed(9)).join(",")})`;
}
