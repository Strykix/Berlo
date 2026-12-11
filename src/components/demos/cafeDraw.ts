/**
 * Séquence « du grain à la tasse », dessinée en canvas 2D.
 * p : avancement de 0 à 1 (piloté par le scroll) ; t : temps en secondes (petits mouvements vivants).
 */

import { clamp, ease, easeOut, lerp } from "@/lib/anim";

type Bean = { sx: number; sy: number; tx: number; ty: number; rot: number; spin: number; size: number; delay: number; tone: number };

let beans: Bean[] | null = null;
function getBeans() {
  if (beans) return beans;
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  beans = Array.from({ length: 64 }, () => {
    const a = rnd() * Math.PI * 2;
    const r = Math.sqrt(rnd()) * 0.62;
    return {
      sx: (rnd() * 2 - 1) * 1.25,
      sy: (rnd() * 2 - 1) * 1.15,
      tx: Math.cos(a) * r,
      ty: Math.sin(a) * r,
      rot: rnd() * Math.PI * 2,
      spin: (rnd() * 2 - 1) * 3,
      size: 0.75 + rnd() * 0.5,
      delay: rnd() * 0.35,
      tone: rnd(),
    };
  });
  return beans;
}

function bean(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, rot: number, tone: number, alpha: number) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.rotate(rot);
  const rx = s;
  const ry = s * 0.68;
  const g = ctx.createRadialGradient(-rx * 0.3, -ry * 0.35, s * 0.1, 0, 0, s * 1.1);
  g.addColorStop(0, tone > 0.5 ? "#9a6a3e" : "#8a5a33");
  g.addColorStop(0.6, tone > 0.5 ? "#5d351a" : "#4e2c15");
  g.addColorStop(1, "#24130a");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(20,10,4,.85)";
  ctx.lineWidth = s * 0.13;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-rx * 0.78, -ry * 0.05);
  ctx.bezierCurveTo(-rx * 0.25, ry * 0.42, rx * 0.25, -ry * 0.42, rx * 0.78, ry * 0.05);
  ctx.stroke();
  ctx.fillStyle = "rgba(255,235,210,.16)";
  ctx.beginPath();
  ctx.ellipse(-rx * 0.35, -ry * 0.42, rx * 0.35, ry * 0.18, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/** Points d'un cœur (latte art) mélangé avec un cercle selon k. */
function heartPath(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, k: number) {
  const n = 140;
  ctx.beginPath();
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    // cercle
    const ccx = Math.sin(a);
    const ccy = -Math.cos(a);
    // cœur (pointe vers le bas)
    const hx = (16 * Math.pow(Math.sin(a), 3)) / 16;
    const hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16 - 0.12;
    const x = lerp(ccx, hx, k) * r;
    const y = lerp(ccy, hy, k) * r;
    if (i) ctx.lineTo(cx + x, cy + y);
    else ctx.moveTo(cx + x, cy + y);
  }
  ctx.closePath();
}

export function drawCafe(ctx: CanvasRenderingContext2D, W: number, H: number, p: number, t: number, opts: { centerX?: number; centerY?: number; scale?: number } = {}) {
  const pA = clamp(p / 0.36);
  const pB = clamp((p - 0.3) / 0.38);
  const pC = clamp((p - 0.64) / 0.36);

  // Fond
  const bg = ctx.createRadialGradient(W * 0.6, H * 0.45, 0, W * 0.6, H * 0.45, Math.max(W, H) * 0.8);
  bg.addColorStop(0, "#2a1a10");
  bg.addColorStop(0.55, "#170e08");
  bg.addColorStop(1, "#0c0704");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const cx = W * (opts.centerX ?? 0.62);
  const cy = H * (opts.centerY ?? 0.5);
  const zoom = lerp(1.18, 1, ease(clamp(p * 1.3)));
  const R = Math.min(W, H) * 0.25 * (opts.scale ?? 1) * zoom;

  // Lumière chaude de la fenêtre
  const glow = ctx.createRadialGradient(cx - R * 1.4, cy - R * 1.6, 0, cx - R * 1.4, cy - R * 1.6, R * 4);
  glow.addColorStop(0, "rgba(255,190,120,.16)");
  glow.addColorStop(1, "rgba(255,190,120,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  const cupIn = ease(clamp((p - 0.02) / 0.22));
  if (cupIn > 0) {
    ctx.save();
    ctx.globalAlpha = cupIn;
    // Ombre portée
    ctx.fillStyle = "rgba(0,0,0,.45)";
    ctx.beginPath();
    ctx.ellipse(cx + R * 0.18, cy + R * 0.22, R * 1.62, R * 1.58, 0, 0, Math.PI * 2);
    ctx.filter = `blur(${R * 0.12}px)`;
    ctx.fill();
    ctx.filter = "none";
    // Soucoupe
    const sc = ctx.createRadialGradient(cx - R * 0.5, cy - R * 0.6, R * 0.2, cx, cy, R * 1.6);
    sc.addColorStop(0, "#fbf6ee");
    sc.addColorStop(0.7, "#e6dccd");
    sc.addColorStop(1, "#c9bba7");
    ctx.fillStyle = sc;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(120,95,70,.25)";
    ctx.lineWidth = R * 0.015;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.3, 0, Math.PI * 2);
    ctx.stroke();
    // Anse
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.35);
    const hg = ctx.createLinearGradient(R * 1.05, 0, R * 1.62, 0);
    hg.addColorStop(0, "#efe7db");
    hg.addColorStop(1, "#d3c6b3");
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.roundRect(R * 1.02, -R * 0.13, R * 0.6, R * 0.26, R * 0.13);
    ctx.fill();
    ctx.restore();
    // Tasse
    const cg = ctx.createRadialGradient(cx - R * 0.45, cy - R * 0.5, R * 0.1, cx, cy, R * 1.15);
    cg.addColorStop(0, "#ffffff");
    cg.addColorStop(0.8, "#efe7dc");
    cg.addColorStop(1, "#d8ccba");
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.12, 0, Math.PI * 2);
    ctx.fill();
    // Intérieur
    const ig = ctx.createRadialGradient(cx + R * 0.25, cy + R * 0.3, R * 0.1, cx, cy, R);
    ig.addColorStop(0, "#f1e9dd");
    ig.addColorStop(1, "#cbbca6");
    ctx.fillStyle = ig;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Café (espresso + crème)
  if (pB > 0) {
    const fill = easeOut(clamp(pB / 0.55));
    const rl = R * 0.985 * Math.max(0.05, fill);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R * 0.985, 0, Math.PI * 2);
    ctx.clip();
    const crema = ease(clamp((pB - 0.25) / 0.75));
    const eg = ctx.createRadialGradient(cx, cy, 0, cx, cy, rl);
    eg.addColorStop(0, `rgb(${lerp(42, 196, crema)},${lerp(22, 132, crema)},${lerp(8, 74, crema)})`);
    eg.addColorStop(0.75, `rgb(${lerp(34, 160, crema)},${lerp(17, 98, crema)},${lerp(6, 52, crema)})`);
    eg.addColorStop(1, `rgb(${lerp(26, 92, crema)},${lerp(12, 50, crema)},${lerp(4, 22, crema)})`);
    ctx.fillStyle = eg;
    ctx.beginPath();
    ctx.arc(cx, cy, rl, 0, Math.PI * 2);
    ctx.fill();
    // Marbrures de la crème, qui tournent puis ralentissent
    const swirl = (1 - pB) * 6 + t * 0.15;
    ctx.globalAlpha = 0.35 * crema;
    ctx.lineCap = "round";
    for (let i = 0; i < 28; i++) {
      const rr = rl * (0.15 + (i / 28) * 0.8);
      const a0 = swirl * (1.2 - i / 40) + i * 2.3;
      ctx.strokeStyle = i % 3 ? "rgba(235,180,110,.9)" : "rgba(90,45,15,.9)";
      ctx.lineWidth = R * (0.01 + (i % 4) * 0.006);
      ctx.beginPath();
      ctx.arc(cx, cy, rr, a0, a0 + 0.6 + (i % 5) * 0.25);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    // Bord plus sombre
    ctx.strokeStyle = "rgba(40,18,6,.55)";
    ctx.lineWidth = R * 0.05;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 0.97, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Latte art
  if (pC > 0) {
    const grow = easeOut(clamp(pC / 0.4));
    const shape = ease(clamp((pC - 0.3) / 0.45));
    const pull = ease(clamp((pC - 0.78) / 0.2));
    const hr = R * lerp(0.18, 0.62, grow);
    const hy = cy + R * 0.06;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R * 0.96, 0, Math.PI * 2);
    ctx.clip();
    ctx.shadowColor = "rgba(150,90,40,.7)";
    ctx.shadowBlur = R * 0.06;
    for (let layer = 0; layer < 4; layer++) {
      const f = 1 - layer * 0.17;
      heartPath(ctx, cx, hy - layer * R * 0.035 * shape, hr * f, shape);
      ctx.fillStyle = layer % 2 === 0 ? "#f8f0e4" : "rgba(196,132,74,.55)";
      ctx.fill();
    }
    ctx.shadowBlur = 0;
    // Le trait final qui traverse le cœur
    if (pull > 0) {
      ctx.strokeStyle = "rgba(190,128,70,.85)";
      ctx.lineWidth = R * 0.035;
      ctx.lineCap = "round";
      ctx.beginPath();
      const top = hy - hr * 1.05;
      ctx.moveTo(cx, top);
      ctx.lineTo(cx, lerp(top, hy + hr * 1.05, pull));
      ctx.stroke();
    }
    ctx.restore();

    // Vapeur
    ctx.save();
    ctx.globalAlpha = 0.18 * grow;
    ctx.strokeStyle = "#fff";
    ctx.lineCap = "round";
    for (let i = 0; i < 3; i++) {
      const ph = t * 0.6 + i * 2.1;
      ctx.lineWidth = R * (0.07 - i * 0.015);
      ctx.filter = `blur(${R * 0.05}px)`;
      ctx.beginPath();
      const sx = cx + (i - 1) * R * 0.35;
      ctx.moveTo(sx, cy + R * 0.3);
      ctx.bezierCurveTo(sx + Math.sin(ph) * R * 0.4, cy - R * 0.1, sx - Math.sin(ph * 1.3) * R * 0.4, cy - R * 0.5, sx + Math.sin(ph * 0.7) * R * 0.3, cy - R * 0.95);
      ctx.stroke();
    }
    ctx.filter = "none";
    ctx.restore();
  }

  // Grains qui volent vers la tasse
  const list = getBeans();
  const fade = 1 - ease(clamp(pB / 0.35));
  if (fade > 0) {
    for (let i = 0; i < list.length; i++) {
      const b = list[i];
      const k = easeOut(clamp((pA * 1.35 - b.delay) / 0.75));
      const floatX = Math.sin(t * 0.7 + i) * 0.02 * (1 - k);
      const floatY = Math.cos(t * 0.6 + i * 1.7) * 0.02 * (1 - k);
      const x = lerp(W * 0.5 + (b.sx + floatX) * W * 0.5, cx + b.tx * R, k);
      const y = lerp(H * 0.5 + (b.sy + floatY) * H * 0.5, cy + b.ty * R, k);
      const s = R * 0.11 * b.size * lerp(1.5, 0.85, k);
      bean(ctx, x, y, s, b.rot + b.spin * (1 - k) * 0.8 + t * 0.05 * (1 - k), b.tone, fade * (0.4 + 0.6 * Math.max(k, 0.5)));
    }
  }

  // Cadran fin autour de la soucoupe : la progression du récit
  if (cupIn > 0) {
    ctx.save();
    ctx.globalAlpha = 0.5 * cupIn;
    ctx.strokeStyle = "rgba(216,163,93,.35)";
    ctx.lineWidth = Math.max(1, R * 0.006);
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.85, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "#d8a35d";
    ctx.lineWidth = Math.max(1.5, R * 0.012);
    ctx.beginPath();
    ctx.arc(cx, cy, R * 1.85, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p);
    ctx.stroke();
    for (const m of [0, 1 / 3, 2 / 3]) {
      const a = -Math.PI / 2 + Math.PI * 2 * m;
      ctx.fillStyle = p >= m ? "#d8a35d" : "rgba(216,163,93,.35)";
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * R * 1.85, cy + Math.sin(a) * R * 1.85, Math.max(2, R * 0.025), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}
