import type { NextConfig } from "next";

/** Domaine de production (même valeur par défaut que `site.url` dans src/lib/site.ts). */
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://berlo.fr").replace(/\/+$/, "");
const SITE_HOST = new URL(SITE_URL).host;

/**
 * En-têtes de sécurité, appliqués par Vercel à toutes les routes (pages, API, fichiers statiques).
 * HSTS sans `includeSubDomains` ni `preload` : à n'ajouter que lorsque tous les sous-domaines
 * de berlo.fr, présents et futurs, sont en HTTPS (le préchargement est quasi irréversible).
 */
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
];

/**
 * Politique de sécurité du contenu, en mode observation (Report-Only) : elle ne bloque rien,
 * les écarts s'affichent dans la console du navigateur. Construite sur l'inventaire réel du site
 * (finition/audit/D.md) : aucun domaine tiers côté navigateur. `'unsafe-inline'` est nécessaire
 * car les pages sont prérendues (un nonce imposerait un rendu dynamique de chaque page).
 * Absente en développement (Next y utilise eval) et sur les aperçus Vercel (barre d'outils Vercel).
 * Passage en mode bloquant : voir finition/ACTIONS-MANUELLES.md.
 */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "worker-src 'self' blob:",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");
const withCsp = process.env.NODE_ENV === "production" && process.env.VERCEL_ENV !== "preview";

/**
 * Production uniquement, et seulement quand le domaine berlo.fr est bien relié au projet Vercel :
 * les adresses techniques *.vercel.app redirigent vers le domaine officiel.
 * Les aperçus (VERCEL_ENV = preview) ne sont jamais redirigés.
 */
const redirectVercelApp =
  process.env.VERCEL_ENV === "production" && process.env.VERCEL_PROJECT_PRODUCTION_URL === SITE_HOST;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Aucune image ne passe par l'optimiseur de Next : on retire cette surface d'attaque inutile.
  images: { unoptimized: true },
  async headers() {
    const headers = withCsp ? [...securityHeaders, { key: "Content-Security-Policy-Report-Only", value: csp }] : securityHeaders;
    return [
      { source: "/(.*)", headers },
      // Démos d'entreprises fictives : hors index, même pour un robot qui ne lirait pas la balise HTML.
      { source: "/demos/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
    ];
  },
  async redirects() {
    if (!redirectVercelApp) return [];
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        destination: `${SITE_URL}/:path*`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
