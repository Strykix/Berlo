"use client";

import Link from "next/link";

/** Erreur inattendue dans une page : message sobre en français, sans détail technique. */
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="contenu">
      <section className="pb-24 pt-36">
        <div className="wrap max-w-[760px]">
          <h1 className="text-4xl font-semibold tracking-tight">Un souci est survenu.</h1>
          <p className="mt-6 leading-relaxed text-muted">La page n&apos;a pas pu s&apos;afficher. Réessayez, ou revenez à l&apos;accueil.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <button type="button" onClick={reset} className="btn btn-primary">
              Réessayer
            </button>
            <Link href="/" className="btn btn-ghost">
              Retour à l&apos;accueil
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
