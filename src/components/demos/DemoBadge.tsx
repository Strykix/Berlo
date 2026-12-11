import Link from "next/link";

/** Pastille fixe : rappelle que la page est un concept du studio. */
export default function DemoBadge() {
  return (
    <div className="fixed bottom-4 left-4 z-[60] flex items-center gap-1 rounded-full border border-white/15 bg-black/75 p-1 pl-3 text-[12px] text-white/80 shadow-2xl backdrop-blur-xl">
      <span className="hidden sm:inline">Concept fictif · Berlo</span>
      <span className="sm:hidden">Démo Berlo</span>
      <Link href="/#experiences" className="ml-2 rounded-full px-2.5 py-1.5 hover:bg-white/10">
        ← Retour
      </Link>
      <Link href="/#contact" className="rounded-full bg-white px-3 py-1.5 font-medium text-black">
        Le même pour moi
      </Link>
    </div>
  );
}
