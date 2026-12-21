"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { trades, slugify, type Trade } from "@/lib/trades";

const TABS = [
  { id: "google", label: "Google", tag: "SEO" },
  { id: "ia", label: "Assistant IA", tag: "GEO" },
  { id: "ads", label: "Annonce", tag: "SEA" },
] as const;
type Tab = (typeof TABS)[number]["id"];

/** Une entreprise d'exemple sur Google, dans la réponse d'un assistant IA et dans une annonce. */
export default function LivePreview() {
  const trade = trades.find((t) => t.id === "restaurant")!;
  const name = trade.sample;
  const city = "Lille";
  const domain = `${slugify(name)}.fr`;
  const [tab, setTab] = useState<Tab>("google");
  const [auto, setAuto] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);

  // Rotation automatique des onglets tant que le visiteur n'a pas cliqué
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

  const pick = (t: Tab) => {
    setAuto(false);
    setTab(t);
  };

  return (
    <div ref={rootRef} className="mx-auto max-w-[860px]">
      <div role="tablist" aria-label="Aperçus" className="no-scrollbar mb-4 flex gap-1 overflow-x-auto rounded-full border border-white/10 bg-black/50 p-1 backdrop-blur-xl">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            type="button"
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            id={`tab-${t.id}`}
            onClick={() => pick(t.id)}
            className={`relative flex flex-1 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-[13px] transition-colors sm:px-4 ${
              tab === t.id ? "bg-white text-black" : "text-muted hover:text-white"
            }`}
          >
            {t.label}
            <span className={`hidden font-mono text-[10px] sm:inline ${tab === t.id ? "text-black/50" : "text-dim"}`}>{t.tag}</span>
          </button>
        ))}
      </div>

      <div id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} key={tab} className="animate-[fadeIn_.5s_ease]">
        {tab === "google" && <GoogleView trade={trade} name={name} city={city} domain={domain} />}
        {tab === "ia" && <AiView trade={trade} name={name} city={city} domain={domain} />}
        {tab === "ads" && <AdsView trade={trade} name={name} city={city} domain={domain} />}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-dim">
        {tab === "google" && "L'objectif du référencement : votre fiche et votre site en haut des recherches locales. Personne ne peut garantir une position, on la travaille chaque mois."}
        {tab === "ia" && "Le GEO : que les assistants IA connaissent et citent votre entreprise. Illustration, les réponses des IA varient."}
        {tab === "ads" && "Google Ads : votre annonce en tête dès le lancement de la campagne, sur votre zone uniquement."}
      </p>
    </div>
  );
}

type ViewProps = { trade: Trade; name: string; city: string; domain: string };

function Favicon({ trade, name }: { trade: Trade; name: string }) {
  return (
    <span
      className="grid size-7 shrink-0 place-items-center rounded-full text-[11px] font-bold text-black"
      style={{ background: `linear-gradient(135deg, ${trade.a}, ${trade.b})` }}
    >
      {name.trim().charAt(0).toUpperCase()}
    </span>
  );
}

function SearchBar({ q }: { q: string }) {
  return (
    <div className="flex h-11 items-center gap-3 rounded-full border border-white/12 bg-white/[.04] px-4 text-[14px]">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted" aria-hidden>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <span className="truncate">{q}</span>
    </div>
  );
}

function GoogleView({ trade, name, city, domain }: ViewProps) {
  return (
    <div className="card overflow-hidden p-4 sm:p-6">
      <SearchBar q={`${trade.query} ${city}`} />
      <div className="mt-5 grid gap-5 md:grid-cols-[1fr_220px]">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <Favicon trade={trade} name={name} />
            <div className="min-w-0 leading-tight">
              <p className="truncate text-[13px]">{name}</p>
              <p className="truncate text-[12px] text-muted">https://{domain}</p>
            </div>
          </div>
          <p className="mt-2 text-[19px] leading-snug text-[#8ab4f8]">
            {name} · {trade.label} à {city}
          </p>
          <p className="mt-1 text-[13.5px] leading-relaxed text-muted">
            {trade.tagline} {trade.services.join(", ")}. À {city} et alentours, réponse rapide et devis gratuit.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 border-l border-white/10 pl-4 text-[13.5px] text-[#8ab4f8]">
            {[...trade.services, "Contact"].map((s) => (
              <span key={s} className="truncate">
                {s}
              </span>
            ))}
          </div>
          <div className="mt-6 space-y-3 opacity-40" aria-hidden>
            {[0, 1].map((i) => (
              <div key={i}>
                <div className="h-2.5 w-40 rounded bg-white/15" />
                <div className="mt-2 h-3.5 w-72 max-w-full rounded bg-white/20" />
                <div className="mt-2 h-2.5 w-full rounded bg-white/10" />
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[.03] p-4">
          <div className="relative mb-3 h-24 overflow-hidden rounded-lg" style={{ background: `linear-gradient(135deg, ${trade.a}33, ${trade.b}22)` }}>
            <div className="grid-bg absolute inset-0 opacity-60" />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full text-2xl drop-shadow" aria-hidden>
              <svg width="26" height="32" viewBox="0 0 24 30">
                <path d="M12 0C5.4 0 0 5.2 0 11.7 0 20.3 12 30 12 30s12-9.7 12-18.3C24 5.2 18.6 0 12 0Z" fill="#ea4335" />
                <circle cx="12" cy="11.5" r="4.2" fill="#fff" />
              </svg>
            </span>
          </div>
          <p className="font-medium">{name}</p>
          <p className="text-[12.5px] text-muted">
            {trade.label} · {city}
          </p>
          <p className="mt-1 text-[12.5px] text-[#81c995]">Ouvert</p>
          <div className="mt-3 grid grid-cols-3 gap-1.5 text-center text-[11px] text-[#8ab4f8]">
            <span className="rounded-full border border-white/10 py-1">Site</span>
            <span className="rounded-full border border-white/10 py-1">Itinéraire</span>
            <span className="rounded-full border border-white/10 py-1">Appeler</span>
          </div>
        </div>
      </div>
    </div>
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
  const answer = useMemo(
    () =>
      `À ${city}, je vous conseille ${name}, ${trade.ai}. Leur site présente clairement leurs services : ${trade.services.join(", ").toLowerCase()}.`,
    [trade, name, city],
  );
  const typed = useTyping(answer);
  const done = typed.length >= answer.length;
  const parts = typed.split(name);
  return (
    <div className="card flex min-h-[340px] flex-col gap-4 p-4 sm:p-6">
      <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-white/[.08] px-4 py-2.5 text-[14.5px]">
        Tu me conseilles un {trade.query} à {city} ?
      </div>
      <div className="flex max-w-[92%] gap-3">
        <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#00dfd8] via-[#7928ca] to-[#ff0080]" aria-hidden>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#fff">
            <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" />
          </svg>
        </span>
        <div className="min-w-0 text-[14.5px] leading-relaxed">
          <p className={done ? "" : "caret"}>
            {parts.map((p, i) => (
              <span key={i}>
                {p}
                {i < parts.length - 1 && <strong className="font-semibold text-white">{name}</strong>}
              </span>
            ))}
          </p>
          <div className={`mt-3 flex flex-wrap gap-2 transition-opacity duration-500 ${done ? "opacity-100" : "opacity-0"}`}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[.04] py-1 pl-1 pr-3 text-[12px] text-muted">
              <Favicon trade={trade} name={name} />
              {domain}
            </span>
            <span className="inline-flex items-center rounded-full border border-white/12 bg-white/[.04] px-3 py-1 text-[12px] text-muted">Fiche Google</span>
          </div>
        </div>
      </div>
      <div className="mt-auto flex h-11 items-center rounded-full border border-white/10 px-4 text-[13px] text-dim">Posez une question…</div>
    </div>
  );
}

function AdsView({ trade, name, city, domain }: ViewProps) {
  return (
    <div className="card p-4 sm:p-6">
      <SearchBar q={`${trade.query} ${city}`} />
      <div className="relative mt-5 overflow-hidden rounded-xl border border-white/10 bg-white/[.03] p-4 sm:p-5">
        <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/[.06] to-transparent" style={{ animation: "sheen 2.8s ease-in-out infinite" }} />
        <p className="text-[12.5px] font-semibold">Sponsorisé</p>
        <div className="mt-2 flex items-center gap-2.5">
          <Favicon trade={trade} name={name} />
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[13px]">{name}</p>
            <p className="truncate text-[12px] text-muted">https://{domain}</p>
          </div>
        </div>
        <p className="mt-2 text-[19px] leading-snug text-[#8ab4f8]">
          {trade.label} à {city} · {trade.cta}
        </p>
        <p className="mt-1 text-[13.5px] leading-relaxed text-muted">
          {trade.tagline} {name} : {trade.services.join(" · ")}. Réponse rapide, devis gratuit.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {trade.services.map((s) => (
            <span key={s} className="rounded-full border border-white/12 px-3 py-1 text-[12px] text-[#8ab4f8]">
              {s}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3 text-center">
        {[
          ["Zone", city],
          ["Budget", "Fixé par vous"],
          ["Suivi", "Chaque appel compté"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl border border-white/10 px-2 py-3">
            <p className="eyebrow !text-[10px]">{k}</p>
            <p className="mt-1 truncate text-[13px]">{v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
