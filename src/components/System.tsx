import Link from "next/link";
import Reveal from "./Reveal";
import { pillars } from "@/lib/site";

function Card({
  href,
  kicker,
  title,
  text,
  children,
  delay = 0,
  grow = false,
}: {
  grow?: boolean;
  href?: string;
  kicker: string;
  title: string;
  text: string;
  children: React.ReactNode;
  delay?: number;
}) {
  const inner = (
    <>
      {/* Maquette décorative : cachée aux lecteurs d'écran et exclue des extraits de Google. */}
      <div aria-hidden data-nosnippet="" className={`relative overflow-hidden border-b border-white/10 ${grow ? "min-h-36 flex-1" : "h-36"}`}>{children}</div>
      <div className="p-5">
        <p className="eyebrow !text-[11px]">{kicker}</p>
        <h3 className="mt-2 text-lg font-semibold tracking-tight">{title}</h3>
        <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{text}</p>
        {href && (
          <span className="mt-3 inline-flex items-center gap-1 text-[13px] text-white/80 transition-colors group-hover:text-white">
            En savoir plus <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </span>
        )}
      </div>
    </>
  );
  return (
    <Reveal delay={delay} className={grow ? "flex flex-1 flex-col" : ""}>
      {href ? (
        <Link href={href} className={`card card-hover group overflow-hidden ${grow ? "flex flex-1 flex-col" : "block"}`}>
          {inner}
        </Link>
      ) : (
        <div className={`card overflow-hidden ${grow ? "flex flex-1 flex-col" : ""}`}>{inner}</div>
      )}
    </Reveal>
  );
}

export default function System() {
  return (
    <div className="grid gap-10 lg:grid-cols-3 lg:gap-6">
      {/* Être vu */}
      <div className="flex flex-col gap-4">
        <PillarHead i={0} />
        <Card grow href="/services/creation-site-web-3d" kicker="Création de site" title="Site 3D nouvelle génération" text="Sur mesure, animé, rapide sur mobile. L'effet « waouh » qui rend crédible en trois secondes.">
          <div className="absolute inset-0 grid place-items-center">
            <div className="grid-bg absolute inset-0 opacity-50" />
            <div
              className="relative size-24 rounded-full"
              style={{
                background: "conic-gradient(from 180deg, #007cf0, #00dfd8, #7928ca, #ff0080, #007cf0)",
                animation: "blob 9s ease-in-out infinite",
                boxShadow: "0 20px 70px -10px rgba(121,40,202,.8)",
              }}
            />
          </div>
          <div className="absolute bottom-3 left-3 flex gap-1.5 font-mono text-[10px]">
            {["LCP", "CLS", "INP"].map((k) => (
              <span key={k} className="flex items-center gap-1 rounded-full border border-white/10 bg-black/60 px-2 py-0.5 text-muted">
                <i className="size-1.5 rounded-full bg-[#3ddc84]" />
                {k}
              </span>
            ))}
          </div>
        </Card>
        <Card grow href="/services/packs-video-motion-3d" kicker="Vidéo & motion" title="Packs vidéo motion 3D" text="Votre logo, vos offres et vos produits animés en 3D, aux formats Reels, TikTok, stories et YouTube." delay={80}>
          <div className="absolute inset-0 flex items-center justify-center gap-3 [perspective:700px]">
            {[
              { r: "aspect-[9/16] w-[17%]", g: "from-[#7928ca] to-[#ff0080]", l: "9:16", d: "0s" },
              { r: "aspect-square w-[26%]", g: "from-[#007cf0] to-[#00dfd8]", l: "1:1", d: ".4s" },
              { r: "aspect-video w-[38%]", g: "from-[#ff4d4d] to-[#f9cb28]", l: "16:9", d: ".8s" },
            ].map((f) => (
              <div key={f.l} className={`${f.r} relative grid place-items-center rounded-lg bg-gradient-to-br ${f.g} shadow-[0_20px_50px_-20px_rgba(0,0,0,.9)]`} style={{ animation: `tilt 5s ease-in-out ${f.d} infinite` }}>
                <span className="font-mono text-[10px] font-semibold text-white/90">{f.l}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Être trouvé */}
      <div className="flex flex-col gap-4">
        <PillarHead i={1} />
        <Card href="/services/referencement-seo" kicker="SEO" title="Référencement naturel" text="Une page par service, une fiche Google soignée : vous remontez quand on cherche votre métier près de chez vous.">
          <div className="absolute inset-x-6 top-4 space-y-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex h-6 items-center gap-2 rounded-md border border-white/5 bg-white/[.03] px-2">
                <span className="font-mono text-[10px] text-dim">{i + 1}</span>
                <span className="h-1.5 rounded bg-white/15" style={{ width: `${70 - i * 12}%` }} />
              </div>
            ))}
          </div>
          <div className="absolute inset-x-6 top-4 h-6" style={{ animation: "climb 4.5s cubic-bezier(.2,.8,.2,1) infinite alternate" }}>
            <div className="flex h-6 items-center gap-2 rounded-md border border-[#ff0080]/50 bg-[#1a0613] px-2 shadow-[0_0_30px_-6px_#ff0080]">
              <span className="font-mono text-[10px] text-[#ff7ab8]">★</span>
              <span className="text-[11px] font-medium">Votre entreprise</span>
            </div>
          </div>
        </Card>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <Card href="/services/geo-referencement-ia" kicker="GEO" title="Cité par les IA" text="ChatGPT, Gemini, Perplexity : votre nom dans leurs réponses." delay={80}>
            <div className="absolute inset-4 flex flex-col justify-center gap-2 text-[11px]">
              <span className="ml-auto rounded-xl rounded-br-sm bg-white/10 px-2.5 py-1.5">Un bon pro près de chez moi ?</span>
              <span className="caret mr-auto rounded-xl rounded-bl-sm border border-white/10 px-2.5 py-1.5 text-muted">
                Je vous conseille <b className="text-white">Votre entreprise</b>
              </span>
            </div>
          </Card>
          <Card href="/services/google-ads-sea" kicker="SEA" title="Google Ads" text="Vos annonces en ligne dès la première semaine." delay={140}>
            <div className="absolute inset-4 flex flex-col justify-center overflow-hidden rounded-lg border border-white/10 bg-white/[.03] p-3">
              <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/[.08] to-transparent" style={{ animation: "sheen 2.6s ease-in-out infinite" }} />
              <span className="text-[10px] font-semibold">Sponsorisé</span>
              <span className="mt-1 text-[13px] text-[#8ab4f8]">Votre entreprise · Devis gratuit</span>
              <span className="mt-1 h-1.5 w-4/5 rounded bg-white/10" />
            </div>
          </Card>
        </div>
      </div>

      {/* Être choisi */}
      <div className="flex flex-col gap-4">
        <PillarHead i={2} />
        <Card grow href="/#direct" kicker="Conversion" title="Des pages qui font appeler" text="Bouton d'appel toujours visible, devis en trois champs, avis mis en avant : le visiteur passe à l'action.">
          <div className="absolute inset-0 grid place-items-center">
            <span className="relative inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black">
              <span className="absolute inset-0 animate-ping rounded-full bg-white/40" />
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden className="relative">
                <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8Z" />
              </svg>
              <span className="relative">Appeler maintenant</span>
            </span>
          </div>
        </Card>
        <Card grow kicker="Suivi mensuel" title="Le bilan de fin de mois" text="Chaque mois : ce qui a progressé, ce qui vous a amené des contacts, et la suite. Vous n'êtes jamais seul." delay={80}>
          <div className="absolute inset-x-6 bottom-4 top-6 flex items-end gap-2">
            {[28, 36, 33, 48, 55, 52, 68, 74, 88].map((v, i) => (
              <span
                key={i}
                className="flex-1 origin-bottom rounded-t bg-gradient-to-t from-[#ff4d4d]/40 to-[#f9cb28]"
                style={{ height: `${v}%`, animation: `bar 1.2s cubic-bezier(.2,.8,.2,1) ${i * 0.08}s both` }}
              />
            ))}
          </div>
          <span className="absolute left-6 top-3 font-mono text-[10px] text-dim">illustration</span>
        </Card>
      </div>
    </div>
  );
}

function PillarHead({ i }: { i: number }) {
  const p = pillars[i];
  return (
    <Reveal className="mb-1">
      <p className="font-mono text-xs text-dim">0{i + 1}</p>
      <p className={`${p.gradient} gt gt-accent text-[34px] font-semibold leading-tight tracking-[-0.04em]`}>{p.label}</p>
      <p className="mt-1 text-[15px] text-muted">{p.text}</p>
    </Reveal>
  );
}
