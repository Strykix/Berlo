import type { Trade } from "@/lib/trades";

/** Petite maquette de site générée à partir d'un métier, d'un nom et d'une ville. */
export default function MiniSite({
  trade,
  name,
  city,
  theme = "dark",
}: {
  trade: Trade;
  name: string;
  city: string;
  theme?: "dark" | "light";
}) {
  const dark = theme === "dark";
  const font = trade.font === "serif" ? "font-serif" : trade.font === "mono" ? "font-mono" : "font-sans";
  const ink = dark ? "#f5f5f5" : "#0b0b0b";
  const sub = dark ? "rgba(255,255,255,.62)" : "rgba(0,0,0,.6)";
  const cardBg = dark ? "rgba(255,255,255,.05)" : "rgba(0,0,0,.035)";
  const line = dark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.08)";

  return (
    // data-nosnippet : texte d'entreprises fictives, exclu des extraits de Google.
    <div data-nosnippet="" className="relative h-full w-full overflow-hidden" style={{ background: dark ? "#06060a" : "#f7f6f3", color: ink }}>
      {/* Halo animé aux couleurs du métier */}
      <div
        aria-hidden
        className="absolute -right-[18%] -top-[25%] h-[85%] w-[70%] opacity-80 blur-2xl"
        style={{
          background: `radial-gradient(circle at 35% 40%, ${trade.a}, transparent 60%), radial-gradient(circle at 70% 70%, ${trade.b}, transparent 55%)`,
          animation: "blob 14s ease-in-out infinite",
        }}
      />
      <div
        aria-hidden
        className="absolute right-[8%] top-[14%] aspect-square w-[32%] rounded-full"
        style={{
          background: `conic-gradient(from 210deg, ${trade.a}, ${trade.b}, ${trade.a})`,
          animation: "blob 10s ease-in-out infinite, floaty 6s ease-in-out infinite",
          boxShadow: `0 30px 80px -20px ${trade.a}`,
          opacity: 0.95,
        }}
      />
      <div className="relative flex h-full flex-col p-[5%]">
        <div className="flex items-center justify-between text-[10px] sm:text-[11px]" style={{ color: sub }}>
          <span className={`${font} text-[12px] font-semibold tracking-tight sm:text-[13px]`} style={{ color: ink }}>
            {name}
          </span>
          <span className="hidden gap-3 sm:flex">
            <span>Services</span>
            <span>Réalisations</span>
            <span>Contact</span>
          </span>
        </div>
        <div className="mt-auto mb-4 max-w-[64%]">
          <p className="mb-2 text-[9px] uppercase tracking-[.18em] sm:text-[10px]" style={{ color: sub }}>
            {trade.label} · {city}
          </p>
          <p className={`${font} text-[clamp(18px,3.2vw,34px)] font-semibold leading-[1.02] tracking-tight`}>{trade.tagline}</p>
          <p className="mt-2 hidden text-[11px] leading-snug sm:block" style={{ color: sub }}>
            {name}, à {city} et alentours. Réponse rapide, devis gratuit.
          </p>
          <span
            className="mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-semibold sm:text-[11px]"
            style={{ background: `linear-gradient(90deg, ${trade.a}, ${trade.b})`, color: "#0b0b0b" }}
          >
            {trade.cta} →
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {trade.services.map((s, i) => (
            <div key={s} className="rounded-lg p-2 text-[9px] leading-tight sm:text-[10.5px]" style={{ background: cardBg, border: `1px solid ${line}` }}>
              <span className="mb-1 block h-1 w-5 rounded-full" style={{ background: i % 2 ? trade.b : trade.a }} />
              {s}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BrowserFrame({ url, children, className = "" }: { url: string; children: React.ReactNode; className?: string }) {
  return (
    <div data-nosnippet="" className={`overflow-hidden rounded-xl border border-white/12 bg-[#0b0b0b] shadow-[0_40px_120px_-40px_rgba(0,0,0,.9)] ${className}`}>
      <div className="flex h-9 items-center gap-2 border-b border-white/10 px-3">
        <span className="flex gap-1.5">
          <i className="size-2.5 rounded-full bg-white/15" />
          <i className="size-2.5 rounded-full bg-white/15" />
          <i className="size-2.5 rounded-full bg-white/15" />
        </span>
        <span className="mx-auto flex h-6 min-w-0 max-w-[70%] items-center gap-1.5 truncate rounded-md bg-white/[.06] px-3 font-mono text-[11px] text-muted">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          <span className="truncate">{url}</span>
        </span>
        <span className="w-[42px]" />
      </div>
      {children}
    </div>
  );
}
