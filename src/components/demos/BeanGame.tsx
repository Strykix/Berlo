"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Phase = "idle" | "play" | "end";
type Drop = { x: number; y: number; vy: number; rot: number; vr: number; bad: boolean; r: number };
type Spark = { x: number; y: number; vx: number; vy: number; life: number; c: string };

const GOAL = 15;
const DURATION = 30;

/** Mini-jeu de marque : attraper les grains dorés dans la tasse, éviter les grains brûlés. */
export default function BeanGame() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [hud, setHud] = useState({ score: 0, time: DURATION, lives: 3 });
  const [final, setFinal] = useState(0);
  const st = useRef({
    phase: "idle" as Phase,
    cupX: 0.5,
    target: 0.5,
    drops: [] as Drop[],
    sparks: [] as Spark[],
    score: 0,
    lives: 3,
    elapsed: 0,
    spawn: 0,
    shake: 0,
    keys: { l: false, r: false },
  });

  const start = useCallback(() => {
    const s = st.current;
    Object.assign(s, { phase: "play", drops: [], sparks: [], score: 0, lives: 3, elapsed: 0, spawn: 0, shake: 0, cupX: 0.5, target: 0.5 });
    setHud({ score: 0, time: DURATION, lives: 3 });
    setPhase("play");
    canvas.current?.focus();
  }, []);

  useEffect(() => {
    const c = canvas.current!;
    const ctx = c.getContext("2d")!;
    let raf = 0;
    let last = performance.now();
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(c);

    const toX = (clientX: number) => {
      const r = c.getBoundingClientRect();
      st.current.target = Math.min(0.95, Math.max(0.05, (clientX - r.left) / r.width));
    };
    const onMove = (e: PointerEvent) => toX(e.clientX);
    const onKey = (e: KeyboardEvent, down: boolean) => {
      if (e.key === "ArrowLeft") st.current.keys.l = down;
      else if (e.key === "ArrowRight") st.current.keys.r = down;
      else return;
      e.preventDefault();
    };
    const kd = (e: KeyboardEvent) => onKey(e, true);
    const ku = (e: KeyboardEvent) => onKey(e, false);
    c.addEventListener("pointermove", onMove);
    c.addEventListener("pointerdown", onMove);
    c.addEventListener("keydown", kd);
    c.addEventListener("keyup", ku);

    let hudTick = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      if (!visible || document.hidden) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = c.clientWidth;
      const h = c.clientHeight;
      if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      const W = c.width;
      const H = c.height;
      const s = st.current;
      const unit = Math.min(W, H);

      // Logique
      if (s.phase === "play") {
        s.elapsed += dt;
        if (s.keys.l) s.target = Math.max(0.05, s.target - dt * 0.9);
        if (s.keys.r) s.target = Math.min(0.95, s.target + dt * 0.9);
        const level = s.elapsed / DURATION;
        s.spawn -= dt;
        if (s.spawn <= 0) {
          s.spawn = 0.62 - level * 0.32;
          const bad = Math.random() < 0.2 + level * 0.12;
          s.drops.push({ x: 0.06 + Math.random() * 0.88, y: -0.05, vy: 0.32 + Math.random() * 0.18 + level * 0.35, rot: Math.random() * 6, vr: (Math.random() * 2 - 1) * 3, bad, r: 0.028 + Math.random() * 0.008 });
        }
        const cupW = 0.17;
        const cupTop = 0.84;
        s.drops = s.drops.filter((d) => {
          d.y += d.vy * dt;
          d.rot += d.vr * dt;
          const caught = d.y > cupTop - 0.02 && d.y < cupTop + 0.04 && Math.abs(d.x - s.cupX) < cupW / 2;
          if (caught) {
            if (d.bad) {
              s.lives -= 1;
              s.shake = 0.35;
            } else s.score += 1;
            for (let i = 0; i < 10; i++)
              s.sparks.push({ x: d.x, y: cupTop, vx: (Math.random() * 2 - 1) * 0.3, vy: -Math.random() * 0.5, life: 0.6, c: d.bad ? "#6b6b6b" : "#f0c27a" });
            return false;
          }
          return d.y < 1.08;
        });
        if (s.elapsed >= DURATION || s.lives <= 0) {
          s.phase = "end";
          setFinal(s.score);
          setPhase("end");
        }
        hudTick += dt;
        if (hudTick > 0.1) {
          hudTick = 0;
          setHud({ score: s.score, time: Math.max(0, Math.ceil(DURATION - s.elapsed)), lives: s.lives });
        }
      }
      s.cupX += (s.target - s.cupX) * Math.min(1, dt * 14);
      s.shake = Math.max(0, s.shake - dt);
      s.sparks = s.sparks.filter((p) => {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 1.2 * dt;
        p.life -= dt;
        return p.life > 0;
      });

      // Dessin
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#1b110a");
      g.addColorStop(1, "#0d0805");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      ctx.save();
      if (s.shake > 0) ctx.translate((Math.random() - 0.5) * unit * 0.02 * s.shake, 0);
      // Comptoir
      ctx.fillStyle = "#2b1b10";
      ctx.fillRect(0, H * 0.93, W, H * 0.07);
      ctx.fillStyle = "rgba(216,163,93,.35)";
      ctx.fillRect(0, H * 0.93, W, Math.max(1, H * 0.004));

      for (const d of s.drops) {
        const x = d.x * W;
        const y = d.y * H;
        const r = d.r * unit;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(d.rot);
        if (d.bad) {
          ctx.fillStyle = "#151210";
          ctx.beginPath();
          ctx.ellipse(0, 0, r, r * 0.68, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "rgba(255,90,60,.55)";
          ctx.lineWidth = r * 0.12;
          ctx.stroke();
          ctx.globalAlpha = 0.35;
          ctx.fillStyle = "#777";
          ctx.beginPath();
          ctx.arc(-r * 0.2, -r * 1.4, r * 0.35, 0, Math.PI * 2);
          ctx.arc(r * 0.25, -r * 2, r * 0.25, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        } else {
          const bg = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r * 1.1);
          bg.addColorStop(0, "#f6d394");
          bg.addColorStop(0.6, "#b9773d");
          bg.addColorStop(1, "#6a3c19");
          ctx.fillStyle = bg;
          ctx.beginPath();
          ctx.ellipse(0, 0, r, r * 0.68, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.strokeStyle = "rgba(30,15,5,.8)";
        ctx.lineWidth = r * 0.14;
        ctx.beginPath();
        ctx.moveTo(-r * 0.75, 0);
        ctx.bezierCurveTo(-r * 0.2, r * 0.3, r * 0.2, -r * 0.3, r * 0.75, 0);
        ctx.stroke();
        ctx.restore();
      }

      // Tasse
      const cw = 0.17 * W;
      const cx = s.cupX * W;
      const top = 0.84 * H;
      const ch = 0.09 * H;
      ctx.fillStyle = "#f4ece0";
      ctx.beginPath();
      ctx.moveTo(cx - cw / 2, top);
      ctx.lineTo(cx + cw / 2, top);
      ctx.quadraticCurveTo(cx + cw * 0.46, top + ch, cx + cw * 0.3, top + ch);
      ctx.lineTo(cx - cw * 0.3, top + ch);
      ctx.quadraticCurveTo(cx - cw * 0.46, top + ch, cx - cw / 2, top);
      ctx.fill();
      ctx.strokeStyle = "#f4ece0";
      ctx.lineWidth = Math.max(3, cw * 0.07);
      ctx.beginPath();
      ctx.arc(cx + cw * 0.52, top + ch * 0.42, ch * 0.3, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();
      ctx.fillStyle = "#5a3418";
      ctx.beginPath();
      ctx.ellipse(cx, top + 2, cw / 2 - 3, Math.max(2, ch * 0.12), 0, 0, Math.PI * 2);
      ctx.fill();

      for (const p of s.sparks) {
        ctx.globalAlpha = Math.max(0, p.life / 0.6);
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(p.x * W, p.y * H, unit * 0.006, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.restore();
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      c.removeEventListener("pointermove", onMove);
      c.removeEventListener("pointerdown", onMove);
      c.removeEventListener("keydown", kd);
      c.removeEventListener("keyup", ku);
    };
  }, []);

  const won = final >= GOAL;

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-[#d8a35d]/25 bg-[#120c08]">
      <canvas
        ref={canvas}
        tabIndex={0}
        aria-label="Jeu : déplacez la tasse avec la souris, le doigt ou les flèches du clavier"
        className="block aspect-[4/5] w-full cursor-none touch-none outline-none sm:aspect-[16/10]"
      />
      {phase === "play" && (
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4 font-mono text-[13px] text-[#f3e7d3] sm:p-5">
          <span>
            Grains <b className="text-[#f0c27a]">{hud.score}</b> / {GOAL}
          </span>
          <span className="flex gap-1.5" aria-label={`${hud.lives} vies`}>
            {[0, 1, 2].map((i) => (
              <i key={i} className={`size-2.5 rounded-full ${i < hud.lives ? "bg-[#f0c27a]" : "bg-white/15"}`} />
            ))}
          </span>
          <span>{hud.time}s</span>
        </div>
      )}
      {phase !== "play" && (
        <div className="absolute inset-0 grid place-items-center bg-[#0c0704]/75 p-6 text-center backdrop-blur-sm">
          <div className="max-w-[420px]">
            {phase === "idle" ? (
              <>
                <p className="text-[12px] uppercase tracking-[.3em] text-[#d8a35d]">Le jeu de la maison</p>
                <p className="mt-3 font-[family-name:var(--font-display)] text-[clamp(34px,5vw,52px)] leading-none text-[#f3e7d3]">Le grain parfait</p>
                <p className="mt-4 text-[15px] leading-relaxed text-[#f3e7d3]/70">
                  Attrapez les grains dorés dans la tasse, évitez les grains brûlés. {GOAL} grains en {DURATION} secondes : votre cookie est offert.
                </p>
              </>
            ) : won ? (
              <>
                <p className="text-[12px] uppercase tracking-[.3em] text-[#d8a35d]">{final} grains · bravo</p>
                <p className="mt-3 font-[family-name:var(--font-display)] text-[clamp(34px,5vw,52px)] leading-none text-[#f3e7d3]">Votre cookie est offert.</p>
                <p className="mx-auto mt-5 w-fit rounded-xl border border-dashed border-[#d8a35d]/60 px-5 py-3 font-mono text-lg tracking-widest text-[#f0c27a]">ONDINE-COOKIE</p>
                <p className="mt-3 text-[13px] text-[#f3e7d3]/50">Code à présenter en boutique (démonstration).</p>
              </>
            ) : (
              <>
                <p className="text-[12px] uppercase tracking-[.3em] text-[#d8a35d]">{final} grains sur {GOAL}</p>
                <p className="mt-3 font-[family-name:var(--font-display)] text-[clamp(34px,5vw,52px)] leading-none text-[#f3e7d3]">Presque !</p>
                <p className="mt-4 text-[15px] text-[#f3e7d3]/70">Encore un essai, le cookie vous attend.</p>
              </>
            )}
            <button type="button" onClick={start} className="mt-7 rounded-full bg-[#d8a35d] px-7 py-3 text-[15px] font-medium text-[#1a0f07] transition-transform hover:scale-[1.03]">
              {phase === "idle" ? "Jouer" : "Rejouer"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
