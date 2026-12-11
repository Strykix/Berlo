import { legal } from "@/lib/site";

/** Mise en page commune des pages légales (même style que la page des mentions d'origine). */
export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="pb-24 pt-36">
      <div className="wrap max-w-[760px]">
        <h1 className="text-4xl font-semibold tracking-tight">{title}</h1>
        <div className="mt-10 space-y-8 leading-relaxed text-muted">
          {children}
          <p className="text-sm">Mise à jour le {legal.updated}.</p>
        </div>
      </div>
    </section>
  );
}

export function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-2 text-lg font-medium text-white">{title}</h2>
      {children}
    </div>
  );
}

/** Lien dans le corps d'une page légale. */
export const legalLink = "underline hover:text-white";
