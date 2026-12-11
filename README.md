# Berlo : site vitrine

Studio web Berlo (berlo.fr) : sites 3D, référencement SEO, Google Ads, visibilité dans les IA (GEO) et packs vidéo motion 3D.
Next.js 15 (App Router), React 19, Tailwind 4, three.js, hébergé sur Vercel.

## Lancer en local

```bash
npm install
npm run dev
```

Node.js 24 recommandé (champ `engines` de `package.json`, suivi par Vercel).

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Site en local, rechargement à chaque modification |
| `npm run build` | Construction de production (lance d'abord `scripts/lastmod.mjs`) |
| `npm run start` | Sert la construction de production en local |
| `npm run lint` / `npm run typecheck` | Vérifications du code |
| `npm run verifier-marqueurs` | Liste les « À COMPLÉTER » restants (fichier et ligne) |

## Où modifier quoi

- **Nom, coordonnées, services, FAQ, offres** : `src/lib/site.ts` (objet `site`).
- **Identité légale** (SIREN, adresse, TVA, hébergeur, durées de conservation) : `src/lib/site.ts` (objet `legal`). Les mentions légales, la politique de confidentialité et la mention sous le formulaire se mettent à jour seules.
- **Métiers de l'aperçu en direct** : `src/lib/trades.ts`.
- **Métadonnées d'une page** (titre, description, canonique, aperçu de partage) : passer par `pageMetadata()` de `src/lib/seo.ts`.
- **Données structurées** : composant `src/components/JsonLd.tsx` (échappe `<`).

## Variables d'environnement

Modèle complet, sans valeur : `.env.example`. Les vraies valeurs se saisissent dans Vercel (Project Settings > Environment Variables), jamais dans le code.

| Variable | Rôle | Où |
| --- | --- | --- |
| `RESEND_API_KEY` | Clé d'envoi Resend (secrète) | Production seulement, « Sensitive » |
| `CONTACT_TO` | Adresse qui reçoit les demandes | Production seulement |
| `CONTACT_FROM` | Expéditeur sur berlo.fr, vérifié dans Resend | Production seulement |
| `NEXT_PUBLIC_SITE_URL` | `https://berlo.fr` exactement, ou vide | Production et Preview |
| `NEXT_PUBLIC_BOOKING_URL` | Lien de prise de rendez-vous (bouton masqué si vide) | Production et Preview |

Sans les trois premières, le formulaire répond « pas encore relié à une boîte mail » et propose d'écrire à l'adresse affichée.

## Sécurité

- Formulaire (`src/app/api/contact/route.ts`) : même origine exigée, JSON seul, validation stricte, champ piège, délai minimal, limite d'envois par adresse IP (au mieux, en mémoire), erreurs génériques, journaux sans données personnelles. Sur un aperçu Vercel, l'objet des e-mails commence par « [aperçu] ».
- En-têtes HTTP et CSP (en mode observation) : `next.config.ts`. Fonctions à Paris : `vercel.json`.
- Contact de sécurité : `public/.well-known/security.txt` (date `Expires` à renouveler chaque année).

## Référencement

- Une page par service : `/services/<slug>` (données structurées Service, FAQ, fil d'Ariane).
- `sitemap.xml` daté par git : `scripts/lastmod.mjs` écrit `src/lib/lastmod.json` avant chaque build. Après un changement de contenu, lancer `npm run build` et commiter `src/lib/lastmod.json` (sur Vercel, sans historique git complet, les dates commitées sont gardées).
- `robots.txt` : aucun robot bloqué, y compris ceux des IA. Les démos restent hors index (`noindex` + en-tête `X-Robots-Tag`) : ne jamais les ajouter en `Disallow`.
- `/llms.txt` : résumé du studio pour les assistants IA.
- L'année du pied de page est figée à la construction : un déploiement par an suffit à la mettre à jour.

## Pages légales

`/mentions-legales`, `/politique-de-confidentialite`, `/politique-cookies`, liées depuis le pied de page du studio et des démos. À mettre à jour dès qu'un nouvel outil est ajouté (mesure d'audience, prise de rendez-vous, chat…).

## Démos immersives (`/demos/...`)

Concepts fictifs pour que les prospects se projettent, non indexés :

- `/demos/cafe` : Maison Ondine, torréfacteur. Séquence canvas pilotée par le défilement (`components/demos/cafeDraw.ts`) et mini-jeu (`BeanGame.tsx`).
- `/demos/immobilier` : Les Jardins d'Aurore, résidence neuve. Scène three.js qui se construit au défilement (`components/demos/tower.ts`), choix de l'étage (`FloorPicker.tsx`).

Défilement fluide avec Lenis sur ces pages. Tout est dessiné en code : aucune image ni vidéo générée.

## Finition

Le dossier `finition/` contient le rapport de finition, les actions manuelles à faire, le registre des traitements et l'entretien courant.
