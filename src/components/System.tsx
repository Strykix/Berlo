import Link from "next/link";
import LoopVideo from "./LoopVideo";
import ContactMock from "./ContactMock";
import LivePreview from "./LivePreview";
import { pillars } from "@/lib/site";

/** Sites de clients filmés à l'écran (mêmes vidéos que la section clients). */
const CLIENT_VIDEOS = [
  { name: "Brøder", src: "/videos/broder.mp4", poster: "/videos/broder-poster.jpg", label: "Site de Brøder, agence de DJs, filmé sur un écran" },
  { name: "SAFE-T", src: "/videos/safe-t.mp4", poster: "/videos/safe-t-poster.jpg", label: "Site de SAFE-T, extincteurs design, filmé sur un écran" },
];

type Item = { t: string; d: string; href?: string };

/** Les trois objectifs, une carte chacun : une image, une phrase, les services en une ligne. */
const PILLARS: { id: (typeof pillars)[number]["id"]; items: Item[] }[] = [
  {
    id: "vu",
    items: [
      { t: "Site 3D sur mesure", d: "Animé, rapide sur mobile, livré en 7 à 14 jours.", href: "/services/creation-site-web-3d" },
      { t: "Packs vidéo motion 3D", d: "Votre logo, vos offres et vos produits animés, prêts à publier.", href: "/services/packs-video-motion-3d" },
    ],
  },
  {
    id: "trouve",
    items: [
      { t: "Référencement naturel", d: "Une page par service, une fiche Google soignée.", href: "/services/referencement-seo" },
      { t: "Cité par les IA", d: "Votre nom dans les réponses de ChatGPT, Gemini et Perplexity.", href: "/services/geo-referencement-ia" },
      { t: "Google Ads", d: "Vos annonces en ligne dès la première semaine.", href: "/services/google-ads-sea" },
    ],
  },
  {
    id: "choisi",
    items: [
      { t: "Des pages qui font appeler", d: "Bouton d'appel toujours visible, devis en trois champs." },
      { t: "Le bilan de fin de mois", d: "Ce qui a progressé, ce qui a amené des contacts, la suite." },
    ],
  },
];

function Visual({ id }: { id: string }) {
  if (id === "vu")
    return (
      <>
        {CLIENT_VIDEOS.map((v, i) => (
          <div
            key={v.name}
            className={`absolute aspect-video overflow-hidden rounded-lg border border-white/15 bg-black shadow-[0_24px_60px_-20px_rgba(0,0,0,.95)] ${i === 0 ? "left-[4%] top-[7%] w-[64%]" : "bottom-[7%] right-[4%] w-[56%]"}`}
          >
            <LoopVideo src={v.src} poster={v.poster} label={v.label} />
            <span className="absolute bottom-1.5 left-1.5 rounded-full bg-black/65 px-2 py-0.5 text-[10px] font-medium backdrop-blur">{v.name}</span>
          </div>
        ))}
      </>
    );
  if (id === "trouve") return <LivePreview />;
  return <ContactMock />;
}

export default function System() {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {PILLARS.map((p) => {
        const pillar = pillars.find((x) => x.id === p.id)!;
        return (
          <div key={p.id} className="card flex flex-col overflow-hidden">
            {/* Image décorative : cachée aux lecteurs d'écran et exclue des extraits de Google. */}
            <div aria-hidden data-nosnippet="" className="relative aspect-video overflow-hidden border-b border-white/10">
              <Visual id={p.id} />
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <p className={`${pillar.gradient} gt gt-accent text-[30px] font-semibold leading-tight tracking-[-0.04em]`}>{pillar.label}</p>
              <p className="mt-1 text-[15px] text-muted">{pillar.text}</p>
              <ul className="mt-5 divide-y divide-white/10 border-t border-white/10">
                {p.items.map((it) => {
                  const body = (
                    <>
                      <span className="block font-medium">{it.t}</span>
                      <span className="mt-0.5 block text-[14px] leading-snug text-muted">{it.d}</span>
                    </>
                  );
                  return (
                    <li key={it.t}>
                      {it.href ? (
                        <Link href={it.href} className="block py-3.5 transition-colors hover:text-white [&:hover_span:first-child]:underline [&:hover_span:first-child]:underline-offset-4">
                          {body}
                        </Link>
                      ) : (
                        <div className="py-3.5">{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}
