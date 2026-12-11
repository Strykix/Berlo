"use client";

/** Dernier filet si le gabarit principal lui-même échoue : page autonome, sans dépendance. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="fr">
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#000", color: "#fff", fontFamily: "system-ui, sans-serif" }}>
        <main style={{ maxWidth: 520, padding: 24, textAlign: "center" }}>
          <h1 style={{ fontSize: 28, fontWeight: 600 }}>Un souci est survenu.</h1>
          <p style={{ color: "#a1a1a1", lineHeight: 1.6 }}>Le site n&apos;a pas pu s&apos;afficher. Réessayez dans un instant.</p>
          <button type="button" onClick={reset} style={{ marginTop: 16, padding: "10px 18px", borderRadius: 999, border: 0, background: "#fff", color: "#000", fontWeight: 600, cursor: "pointer" }}>
            Réessayer
          </button>
        </main>
      </body>
    </html>
  );
}
