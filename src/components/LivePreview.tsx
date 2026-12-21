"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { trades, slugify, type Trade } from "@/lib/trades";

/*
 * Image de la carte « Être trouvé » : une entreprise d'exemple (Maison Lumière, restaurant à Lille) sur Google,
 * dans la réponse d'un assistant IA et dans une annonce. Les onglets tournent seuls tant qu'on ne clique pas.
 * Dessinée à 440 × 247,5 px (16:9) puis mise à l'échelle du cadre. Décorative : la carte la cache aux lecteurs
 * d'écran, les onglets restent hors du parcours clavier.
 */

const TABS = [
  { id: "google", label: "Google", tag: "SEO" },
  { id: "ia", label: "Assistant IA", tag: "GEO" },
  { id: "ads", label: "Annonce", tag: "SEA" },
] as const;
type Tab = (typeof TABS)[number]["id"];

const W = 440;
const H = 247.5;

const CAPTIONS: Record<Tab, string> = {
  google: "Personne ne peut garantir une position : on la travaille chaque mois.",
  ia: "Illustration : les réponses des IA varient.",
  ads: "Votre annonce en tête, sur votre zone uniquement.",
};

export default function LivePreview() {
  const trade = trades.find((t) => t.id === "restaurant")!;
  const name = trade.sample;
  const city = "Lille";
  const domain = `${slugify(name)}.fr`;
  const [tab, setTab] = useState<Tab>("google");
  const [auto, setAuto] = useState(true);
  const [scale, setScale] = useState(0.76);
  const rootRef = useRef<HTMLDivElement>(null);

  // Mise à l'échelle sur la largeur du cadre
  useEffect(() => {
    const el = rootRef.current!;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Rotation automatique des onglets, seulement à l'écran et tant que le visiteur n'a pas cliqué
  useEffect(() => {
    if (!auto) return;
    let inView = false;
    const io = new IntersectionObserver(([e]) => (inView = e.isIntersecting), { threshold: 0.35 });
    if (rootRef.current) io.observe(rootRef.current);
    const id = window.setInterval(() => {
      if (!inView) return;
      setTab((t) => TABS[(TABS.findIndex((x) => x.id === t) + 1) % TABS.length].id);
    }, 5200);
    return () => {
      io.disconnect();
      window.clearInterval(id);
    };
  }, [auto]);

  const props = { trade, name, city, domain };

  return (
    <div ref={rootRef} className="absolute inset-0 bg-[#0b0b0d]">
      <div className="absolute left-0 top-0 flex flex-col p-2.5" style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: "0 0" }}>
        <div className="flex gap-1 rounded-full border border-white/10 bg-black/50 p-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              tabIndex={-1}
              onClick={() => {
                setAuto(false);
                setTab(t.id);
              }}
              className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-1 text-[12px] transition-colors ${tab === t.id ? "bg-white text-black" : "text-muted hover:text-white"}`}
            >
              {t.label}
              <span className={`font-mono text-[9.5px] ${tab === t.id ? "text-black/50" : "text-dim"}`}>{t.tag}</span>
            </button>
          ))}
        </div>
        <div key={tab} className="mt-2 min-h-0 flex-1 animate-[fadeIn_.5s_ease] overflow-hidden rounded-xl border border-white/10 bg-white/[.02] p-2.5">
          {tab === "google" && <GoogleView {...props} />}
          {tab === "ia" && <AiView {...props} />}
          {tab === "ads" && <AdsView {...props} />}
        </div>
        <p className="mt-1.5 truncate text-[10.5px] text-dim">{CAPTIONS[tab]}</p>
      </div>
    </div>
  );
}

type ViewProps = { trade: Trade; name: string; city: string; domain: string };

function Favicon({ trade, name }: { trade: Trade; name: string }) {
  return (
    <span className="grid size-6 shrink-0 place-items-center rounded-full text-[10px] font-bold text-black" style={{ background: `linear-gradient(135deg, ${trade.a}, ${trade.b})` }}>
      {name.trim().charAt(0).toUpperCase()}
    </span>
  );
}

function SearchBar({ q }: { q: string }) {
  return (
    <div className="flex h-8 items-center gap-2.5 rounded-full border border-white/12 bg-white/[.04] px-3.5 text-[12.5px]">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="text-muted">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <span className="truncate">{q}</span>
    </div>
  );
}

function Site({ trade, name, domain }: { trade: Trade; name: string; domain: string }) {
  return (
    <div className="flex items-center gap-2">
      <Favicon trade={trade} name={name} />
      <div className="min-w-0 leading-tight">
        <p className="truncate text-[12px]">{name}</p>
        <p className="truncate text-[11px] text-muted">https://{domain}</p>
      </div>
    </div>
  );
}

function GoogleView({ trade, name, city, domain }: ViewProps) {
  return (
    <>
      <SearchBar q={`${trade.query} ${city}`} />
      <div className="mt-2.5">
        <Site trade={trade} name={name} domain={domain} />
        <p className="mt-1 truncate text-[15px] leading-snug text-[#8ab4f8]">
          {name} : {trade.label.toLowerCase()} à {city}
        </p>
        <p className="truncate text-[12px] text-muted">
          {trade.tagline} {trade.services.join(", ")}.
        </p>
        <div className="mt-2 flex gap-1.5">
          {trade.services.map((s) => (
            <span key={s} className="truncate rounded-full border border-white/10 px-2.5 py-0.5 text-[11.5px] text-[#8ab4f8]">
              {s}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

function useTyping(text: string, speed = 16) {
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(text.length);
      return;
    }
    const id = window.setInterval(() => {
      setN((v) => {
        if (v >= text.length) {
          window.clearInterval(id);
          return v;
        }
        return v + 2;
      });
    }, speed);
    return () => window.clearInterval(id);
  }, [text, speed]);
  return text.slice(0, n);
}

function AiView({ trade, name, city, domain }: ViewProps) {
  const answer = useMemo(() => `À ${city}, je vous conseille ${name}, ${trade.ai}.`, [trade, name, city]);
  const typed = useTyping(answer);
  const done = typed.length >= answer.length;
  const parts = typed.split(name);
  return (
    <div className="flex h-full flex-col">
      <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-white/[.08] px-3 py-1.5 text-[12.5px]">
        Tu me conseilles un {trade.query} à {city} ?
      </div>
      <div className="mt-2.5 flex gap-2">
        <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#00dfd8] via-[#7928ca] to-[#ff0080]">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="#fff">
            <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" />
          </svg>
        </span>
        <div className="min-w-0 text-[12.5px] leading-relaxed">
          <p className={done ? "" : "caret"}>
            {parts.map((p, i) => (
              <span key={i}>
                {p}
                {i < parts.length - 1 && <strong className="font-semibold text-white">{name}</strong>}
              </span>
            ))}
          </p>
          <div className={`mt-2 flex gap-1.5 transition-opacity duration-500 ${done ? "opacity-100" : "opacity-0"}`}>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[.04] py-0.5 pl-0.5 pr-2.5 text-[11px] text-muted">
              <Favicon trade={trade} name={name} />
              {domain}
            </span>
            <span className="inline-flex items-center rounded-full border border-white/12 bg-white/[.04] px-2.5 py-0.5 text-[11px] text-muted">Fiche Google</span>
          </div>
        </div>
      </div>
      <div className="mt-auto flex h-8 items-center rounded-full border border-white/10 px-3.5 text-[11.5px] text-dim">Posez une question…</div>
    </div>
  );
}

function AdsView({ trade, name, city, domain }: ViewProps) {
  return (
    <>
      <SearchBar q={`${trade.query} ${city}`} />
      <div className="relative mt-2 overflow-hidden rounded-lg border border-white/10 bg-white/[.03] px-2.5 py-2">
        <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/[.06] to-transparent" style={{ animation: "sheen 2.8s ease-in-out infinite" }} />
        <p className="text-[11px] font-semibold">Sponsorisé</p>
        <Site trade={trade} name={name} domain={domain} />
        <p className="mt-1 truncate text-[15px] leading-snug text-[#8ab4f8]">
          {trade.label} à {city} : {trade.cta.toLowerCase()}
        </p>
        <p className="truncate text-[12px] text-muted">
          {trade.tagline} {trade.services.join(", ")}.
        </p>
      </div>
    </>
  );
}
