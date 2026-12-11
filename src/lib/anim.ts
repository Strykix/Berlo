/** Petites fonctions d'animation partagées (défilement, 3D, canvas). */
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Courbe douce en S (smoothstep). */
export const ease = (t: number) => t * t * (3 - 2 * t);
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
