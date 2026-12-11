import Link from "next/link";

/** Formats d'un pack vidéo motion 3D : carré (fil) et 16:9, animés en CSS 3D. */

function Cube() {
  const faces = [
    { t: "rotateY(0deg)", c: "from-[#7928ca] to-[#ff0080]" },
    { t: "rotateY(90deg)", c: "from-[#007cf0] to-[#00dfd8]" },
    { t: "rotateY(180deg)", c: "from-[#ff4d4d] to-[#f9cb28]" },
    { t: "rotateY(-90deg)", c: "from-[#00dfd8] to-[#7928ca]" },
    { t: "rotateX(90deg)", c: "from-[#ff0080] to-[#f9cb28]" },
    { t: "rotateX(-90deg)", c: "from-[#007cf0] to-[#7928ca]" },
  ];
  return (
    <div className="[perspective:600px]">
      <div className="relative size-20 [transform-style:preserve-3d] sm:size-24" style={{ animation: "spin3d 9s linear infinite" }}>
        {faces.map((f, i) => (
          <div
            key={i}
            className={`absolute inset-0 grid place-items-center rounded-xl border border-white/30 bg-gradient-to-br ${f.c} text-sm font-bold text-white/95 [backface-visibility:hidden]`}
            style={{ transform: `${f.t} translateZ(var(--half))` }}
          >
            {i === 0 ? "LOGO" : ""}
          </div>
        ))}
      </div>
    </div>
  );
}

function Frame({ ratio, label, children }: { ratio: string; label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className={`relative ${ratio} overflow-hidden rounded-2xl border border-white/12 bg-[#060608]`}>
        <div className="grid-bg absolute inset-0 opacity-40" />
        {children}
      </div>
      <p className="mt-2 flex items-center justify-between font-mono text-[11px] text-dim">
        <span>{label.split(" · ")[0]}</span>
        <span>{label.split(" · ")[1]}</span>
      </p>
    </div>
  );
}

const pack = [
  { t: "Logo animé en 3D", d: "Votre logo mis en mouvement, en ouverture ou en signature de chaque vidéo." },
  { t: "Vos offres en vidéo", d: "Une promo, un nouveau service, un produit phare : un message, une vidéo." },
  { t: "Tous les formats", d: "Vertical pour Reels, TikTok et stories, carré pour le fil, 16:9 pour YouTube et LinkedIn." },
  { t: "Prêt à publier", d: "Chaque vidéo livrée avec son texte de publication. Sans tournage." },
];

export default function MotionPacks() {
  return (
    <div className="card overflow-hidden">
      <div className="grid gap-4 border-b border-white/10 p-4 sm:grid-cols-[1fr_1.5fr] sm:p-5">
        <Frame ratio="aspect-square" label="Fil Instagram · 1:1">
          <div className="absolute inset-0 grid place-items-center [--half:2.5rem] sm:[--half:3rem]">
            <div aria-hidden className="absolute size-40 rounded-full bg-[radial-gradient(closest-side,rgba(121,40,202,.55),transparent)] blur-xl" />
            <Cube />
          </div>
        </Frame>
        <Frame ratio="aspect-video" label="YouTube, LinkedIn, site · 16:9">
          <div className="absolute inset-0 flex items-center gap-4 px-[7%] [perspective:900px]">
            <div className="relative h-[62%] w-[46%] shrink-0 [transform-style:preserve-3d]" style={{ animation: "tilt 6s ease-in-out infinite" }}>
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="absolute inset-0 rounded-xl border border-white/20"
                  style={{
                    transform: `translateZ(${i * -26}px) translateX(${i * 12}px) translateY(${i * -8}px)`,
                    background: i === 0 ? "linear-gradient(135deg,#ff4d4d,#f9cb28)" : i === 1 ? "linear-gradient(135deg,#7928ca,#ff0080)" : "linear-gradient(135deg,#007cf0,#00dfd8)",
                    opacity: 1 - i * 0.25,
                  }}
                />
              ))}
            </div>
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-wider text-white/60">Offre de lancement</p>
              <p className="mt-1 text-[clamp(16px,2.2vw,26px)] font-semibold leading-[1.05] tracking-tight">
                Votre offre,
                <br />
                <span className="g-3 gt">en relief.</span>
              </p>
            </div>
          </div>
        </Frame>
      </div>
      <div className="p-5 sm:p-6">
        <p className="eyebrow mb-4">Ce que contient un pack</p>
        <ul className="grid gap-4 sm:grid-cols-2">
          {pack.map((p, i) => (
            <li key={p.t} className="flex gap-3">
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-white/15 font-mono text-[10px] text-muted">{i + 1}</span>
              <div>
                <p className="font-medium">{p.t}</p>
                <p className="mt-0.5 text-[14px] leading-relaxed text-muted">{p.d}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="#contact" className="btn btn-primary">
            Composer mon pack
          </Link>
          <Link href="/services/packs-video-motion-3d" className="btn btn-ghost">
            En savoir plus
          </Link>
        </div>
      </div>
    </div>
  );
}
