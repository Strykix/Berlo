# Berlo : consignes pour les assistants de code

Site vitrine Next.js 15 hébergé sur Vercel. Voir `README.md` pour l'organisation du code.

## Règles permanentes

- **Design figé.** Ne modifier ni classes, ni styles, ni textes visibles, ni structure des pages sans demande explicite du propriétaire.
- **Aucun secret dans le code ni dans git.** Les clés vont dans Vercel (Environment Variables). Ne jamais lire ni afficher un fichier `.env*` ; `.env.example` ne contient que des noms.
- **Aucun script tiers sans contrôle du consentement.** Aucun outil de mesure, publicité, vidéo ou carte intégrée ne se charge avant l'accord du visiteur ; mettre la CSP de `next.config.ts` à jour avec ses domaines.
- **Pages légales à jour.** Tout nouvel outil qui traite des données (prise de rendez-vous, chat, mesure d'audience, newsletter) impose de mettre à jour `/politique-de-confidentialite`, `/politique-cookies` et `finition/REGISTRE-TRAITEMENTS.md`.
- **Constantes au même endroit.** Nom, coordonnées et identité légale vivent dans `src/lib/site.ts`. Chaque page passe par `pageMetadata()` (`src/lib/seo.ts`) pour avoir sa propre canonique.
- **Démos hors index.** Les pages `/demos/*` présentent des entreprises fictives : toujours `noindex`, jamais en `Disallow`.
- **Pas de mise à jour majeure sans session dédiée.** Jamais `npm audit fix --force`. Next.js 15 n'a plus de correctifs de sécurité après le 31 janvier 2027 : prévoir la migration vers Next.js 16 avant.
