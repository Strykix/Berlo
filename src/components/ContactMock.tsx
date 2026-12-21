"use client";

import { useEffect, useRef, useState } from "react";

/* Animation du pilier « Être choisi », en 16:9, suite de celle d'« Être trouvé » : sur le site de l'entreprise
   d'exemple, une visiteuse remplit la demande de privatisation et l'envoie ; le restaurateur reçoit la
   notification, puis un appel venu du site. Décorative (cachée aux lecteurs d'écran dans la carte), aucun chiffre
   de résultat. Entreprise d'exemple : Maison Lumière, Lille. */

const FIELDS = [
  { label: "Nom", value: "Claire" },
  { label: "Quand", value: "Samedi soir" },
  { label: "Personnes", value: "24" },
];
const TOTAL = FIELDS.reduce((n, f) => n + f.value.length, 0);

/* Étapes : 0 saisie, 1 curseur sur le bouton, 2 clic, 3 envoyé, 4 notification de la demande, 5 appel entrant. */
type Step = 0 | 1 | 2 | 3 | 4 | 5;

const BOKEH = [
  { x: "4%", y: "14%", s: "18cqw", o: 0.3 },
  { x: "26%", y: "52%", s: "12cqw", o: 0.22 },
  { x: "40%", y: "6%", s: "14cqw", o: 0.25 },
];

function PhoneIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8Z" />
    </svg>
  );
}

export default function ContactMock() {
  const root = useRef<HTMLDivElement>(null);
  const [typed, setTyped] = useState(0);
  const [step, setStep] = useState<Step>(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(TOTAL);
      setStep(5);
      return;
    }
    let timers: number[] = [];
    let running = false;
    const clear = () => {
      timers.forEach((t) => clearTimeout(t));
      timers = [];
    };
    const at = (ms: number, f: () => void) => {
      timers.push(window.setTimeout(f, ms));
    };
    const run = () => {
      clear();
      setTyped(0);
      setStep(0);
      let t = 600;
      let n = 0;
      for (const f of FIELDS) {
        for (let i = 0; i < f.value.length; i++) {
          n += 1;
          const k = n;
          at(t, () => setTyped(k));
          t += 70;
        }
        t += 260;
      }
      at(t + 100, () => setStep(1));
      at(t + 900, () => setStep(2));
      at(t + 1150, () => setStep(3));
      at(t + 1750, () => setStep(4));
      at(t + 3500, () => setStep(5));
      at(t + 6600, run);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !running) {
          running = true;
          run();
        } else if (!e.isIntersecting && running) {
          running = false;
          clear();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(root.current!);
    return () => {
      io.disconnect();
      clear();
    };
  }, []);

  /* Lettres déjà tapées dans chaque champ, et champ en cours de saisie. */
  let left = typed;
  const shown = FIELDS.map((f) => {
    const n = Math.min(f.value.length, Math.max(0, left));
    left -= f.value.length;
    return n;
  });
  const active = step === 0 ? shown.findIndex((n, i) => n < FIELDS[i].value.length) : -1;
  const notif = (on: boolean) => ({
    opacity: on ? 1 : 0,
    transform: on ? "none" : "translateY(-130%) scale(.96)",
    transition: "transform .55s cubic-bezier(.2,.9,.3,1.15), opacity .35s",
  });

  return (
    <div ref={root} className="@container absolute inset-0 overflow-hidden bg-[#0d0d10]">
      {/* Le site de l'entreprise */}
      <div className="flex items-center gap-[1cqw] border-b border-white/10 px-[3cqw] py-[1.7cqw]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-[1.4cqw] rounded-full bg-white/20" />
        ))}
        <span className="ml-[2cqw] rounded-full bg-white/[.06] px-[2cqw] py-[0.4cqw] font-mono text-[2cqw] text-white/55">maison-lumiere.fr/privatisation</span>
      </div>
      <div className="relative h-full overflow-hidden" style={{ background: "linear-gradient(160deg,#3a1f12,#1a0f0b 55%,#0d0d10)" }}>
        {BOKEH.map((b) => (
          <span
            key={b.x}
            className="absolute rounded-full blur-[2cqw]"
            style={{ left: b.x, top: b.y, width: b.s, height: b.s, opacity: b.o, background: "radial-gradient(circle,#ffd27a,transparent 70%)" }}
          />
        ))}
        <div className="absolute left-[5%] top-[9cqw] w-[38%]">
          <p className="text-[2.2cqw] text-white/60">Restaurant à Lille</p>
          <p className="mt-[0.8cqw] text-[4.6cqw] font-semibold leading-[1.02] tracking-[-0.03em] text-white">Privatisez la salle pour vos fêtes.</p>
          <span className="mt-[2.6cqw] inline-flex items-center gap-[1cqw] rounded-full bg-[#3ddc84] px-[2.4cqw] py-[1.1cqw] text-[2.2cqw] font-semibold text-black">
            <PhoneIcon className="size-[2.4cqw]" />
            Appeler
          </span>
        </div>

        <div className="absolute right-[5%] top-[4cqw] w-[48%] rounded-[2.4cqw] border border-white/12 bg-black/50 p-[2.4cqw] backdrop-blur">
          <p className="text-[2.6cqw] font-semibold text-white">Demander un devis</p>
          <div className="mt-[1.6cqw] space-y-[1.2cqw]">
            {FIELDS.map((f, i) => (
              <div
                key={f.label}
                className={`flex h-[6cqw] items-center justify-between rounded-[1.2cqw] border px-[1.8cqw] transition-colors duration-200 ${i === active ? "border-[#ffd27a]/70 bg-white/[.07]" : "border-white/12 bg-white/[.03]"}`}
              >
                <span className="text-[2.1cqw] text-white/45">{f.label}</span>
                <span className={`text-[2.5cqw] text-white ${i === active ? "caret" : ""}`}>{f.value.slice(0, shown[i])}</span>
              </div>
            ))}
          </div>
          <div
            className="mt-[1.8cqw] flex h-[6.4cqw] items-center justify-center rounded-full text-[2.4cqw] font-semibold text-black transition-all duration-300"
            style={{
              background: step >= 3 ? "#3ddc84" : "linear-gradient(90deg,#ffd27a,#ff9f5a)",
              transform: step === 2 ? "scale(.96)" : "none",
            }}
          >
            {step >= 3 ? "Demande envoyée ✓" : "Envoyer la demande"}
          </div>
        </div>

        {/* Curseur et clic sur « Envoyer la demande » */}
        <svg
          viewBox="0 0 24 24"
          className="absolute size-[5cqw] drop-shadow-[0_2px_4px_rgba(0,0,0,.7)]"
          style={{
            left: step >= 1 ? "72%" : "88%",
            top: step >= 1 ? "36.5cqw" : "48cqw",
            opacity: step >= 1 && step < 4 ? 1 : 0,
            transform: step === 2 ? "scale(.8)" : "none",
            transition: "left .7s cubic-bezier(.4,0,.2,1), top .7s cubic-bezier(.4,0,.2,1), opacity .3s, transform .15s",
          }}
        >
          <path d="M4 2l15 9-6.5 1.5L10 19z" fill="white" stroke="black" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
        {step === 2 && (
          <span className="absolute size-[9cqw] rounded-full border-2 border-[#ffd27a]" style={{ left: "72.5%", top: "37cqw", animation: "search-ripple .5s ease-out forwards" }} />
        )}
      </div>

      {/* Ce que reçoit le restaurateur */}
      <div className="absolute inset-0 bg-black/55 transition-opacity duration-500" style={{ opacity: step >= 4 ? 1 : 0 }} />
      <div className="absolute inset-x-[12%] top-[3.4cqw] space-y-[1.6cqw]">
        <div className="flex items-start gap-[2cqw] rounded-[2.6cqw] border border-white/15 bg-[#1c1c20]/95 p-[2.2cqw] shadow-[0_20px_50px_-15px_rgba(0,0,0,.9)]" style={notif(step >= 4)}>
          <span className="grid size-[6cqw] shrink-0 place-items-center rounded-[1.4cqw] text-[3cqw] font-bold text-black" style={{ background: "linear-gradient(135deg,#ffd27a,#ff9f5a)" }}>
            M
          </span>
          <div className="min-w-0 flex-1">
            <p className="flex justify-between text-[2.1cqw] text-white/50">
              <span>Maison Lumière, site</span>
              <span>maintenant</span>
            </p>
            <p className="mt-[0.4cqw] text-[2.7cqw] font-semibold text-white">Nouvelle demande de devis</p>
            <p className="text-[2.5cqw] text-white/75">Claire, 24 personnes, samedi soir</p>
          </div>
        </div>
        <div className="flex items-center gap-[2cqw] rounded-[2.6cqw] border border-white/15 bg-[#1c1c20]/95 p-[2.2cqw] shadow-[0_20px_50px_-15px_rgba(0,0,0,.9)]" style={notif(step >= 5)}>
          <span className="grid size-[6cqw] shrink-0 place-items-center rounded-full bg-white/10 text-white">
            <PhoneIcon className="size-[3cqw]" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[2.7cqw] font-semibold text-white">Appel entrant</p>
            <p className="text-[2.5cqw] text-white/75">Depuis votre site</p>
          </div>
          <span className="grid size-[6cqw] place-items-center rounded-full bg-[#ff4d4d] text-white">
            <PhoneIcon className="size-[3cqw] rotate-[135deg]" />
          </span>
          <span className="grid size-[6cqw] place-items-center rounded-full bg-[#3ddc84] text-black" style={{ animation: step >= 5 ? "answer-ring 1.4s infinite" : "none" }}>
            <PhoneIcon className="size-[3cqw]" />
          </span>
        </div>
      </div>
    </div>
  );
}
