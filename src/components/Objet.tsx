import type { Objet as Nom } from "@/lib/metiers";

/** Un objet photographié sur fond transparent (tools/objet/metiers.py), servi à la taille de l'écran. */
export default function Objet({ nom, alt = "", sizes, tout_de_suite = false }: { nom: Nom; alt?: string; sizes: string; tout_de_suite?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/metiers/${nom}.webp`}
      srcSet={`/metiers/${nom}-m.webp 760w, /metiers/${nom}.webp 1400w`}
      sizes={sizes}
      width={1400}
      height={1400}
      alt={alt}
      decoding="async"
      {...(tout_de_suite ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
    />
  );
}
