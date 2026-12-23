import type { Objet } from "@/lib/metiers";

/** Fiche d'un article. Le texte est dans src/content/blog/<slug>.tsx. */
export type Article = {
  slug: string;
  titre: string;
  metaTitle: string;
  /** Résumé : page du blog, description Google, aperçu de partage. */
  resume: string;
  objet: Objet;
  alt: string;
  /** Dates réelles, au format ISO. Changer `modifie` à chaque reprise du texte. */
  publie: string;
  modifie: string;
  minutes: number;
  /** Page de service que l'article prolonge. */
  service: { slug: string; texte: string };
  faq: { q: string; a: string }[];
  sources: { nom: string; url: string }[];
};

export const articles: Article[] = [
  {
    slug: "site-3d-rapide-mobile",
    titre: "Mon site 3D saccadait sur Android : ce que j'ai changé",
    metaTitle: "Site 3D rapide sur mobile : ce que j'ai corrigé",
    resume: "Deux films décodés en même temps, des effets repeints à chaque image, de la 3D en CSS : comment j'ai allégé l'accueil de berlo.fr, mesures à l'appui.",
    objet: "chrono",
    alt: "Chronomètre en acier dont l'aiguille rouge s'arrête à deux secondes et demie",
    publie: "2026-12-23",
    modifie: "2026-12-23",
    minutes: 5,
    service: { slug: "creation-site-web-3d", texte: "Voir comment je construis un site 3D" },
    faq: [
      { q: "Un site 3D est-il mauvais pour Google ?", a: "Non, si le texte est présent dans la page dès le départ et si l'affichage reste rapide. Google recommande de bons résultats de vitesse, sans dire combien ils pèsent face au contenu." },
      { q: "WebGL fonctionne-t-il sur tous les téléphones ?", a: "Les navigateurs actuels le prennent en charge. Il faut tout de même prévoir une version de secours, car certains appareils anciens ou bridés le refusent." },
      { q: "Que voit quelqu'un qui supporte mal les animations ?", a: "La même page, sans mouvement. Le navigateur transmet le réglage choisi dans le téléphone ou l'ordinateur, et la page s'y adapte." },
    ],
    sources: [
      { nom: "web.dev, les trois mesures de vitesse retenues par Google", url: "https://web.dev/articles/vitals" },
      { nom: "Google Search Central, vitesse et résultats de recherche", url: "https://developers.google.com/search/docs/appearance/core-web-vitals" },
      { nom: "web.dev, respecter le réglage « moins d'animations »", url: "https://web.dev/articles/prefers-reduced-motion" },
    ],
  },
  {
    slug: "prix-site-vitrine",
    titre: "Combien coûte un site vitrine, et ce qui fait monter le prix",
    metaTitle: "Prix d'un site vitrine : ce qui fait varier le devis",
    resume: "Mon prix de départ, ce qui fait monter un devis, les frais qui reviennent chaque année et sept questions à poser avant de signer.",
    objet: "etiquette",
    alt: "Deux étiquettes en papier reliées par une ficelle ; sur la première est écrit « Prix écrit avant de commencer »",
    publie: "2026-12-23",
    modifie: "2026-12-23",
    minutes: 5,
    service: { slug: "creation-site-web-3d", texte: "Voir ce que contient un site Berlo" },
    faq: [
      { q: "Pourquoi deux devis pour le même site sont-ils si différents ?", a: "Parce qu'ils ne contiennent pas la même chose. Comparez le nombre de pages, la personne qui écrit les textes, ce qui est prévu pour Google et ce que vous paierez la deuxième année." },
      { q: "Un site fait soi-même suffit-il ?", a: "Il peut suffire pour exister et tester une idée. Il montre ses limites quand vos clients vous comparent à des concurrents mieux présentés, ou quand vous voulez apparaître sur Google pour plusieurs services." },
      { q: "Combien de temps faut-il pour construire un site vitrine ?", a: "Chez Berlo, 7 à 14 jours après l'appel de lancement, selon le nombre de pages et la rapidité de vos retours." },
    ],
    sources: [{ nom: "Service-Public Entreprendre, mentions obligatoires sur un site internet", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F37351" }],
  },
  {
    slug: "apparaitre-dans-chatgpt",
    titre: "Comment apparaître dans les réponses de ChatGPT",
    metaTitle: "Apparaître dans ChatGPT : la méthode pour une PME",
    resume: "Laisser entrer les bons robots, écrire des faits qu'une IA peut citer, dire la même chose partout : ma méthode, avec les sources officielles.",
    objet: "loupe",
    alt: "Loupe posée sur une réponse imprimée où l'on lit « Allez chez Votre entreprise »",
    publie: "2026-12-23",
    modifie: "2026-12-23",
    minutes: 6,
    service: { slug: "geo-referencement-ia", texte: "Voir mon service GEO" },
    faq: [
      { q: "Bloquer GPTBot m'empêche-t-il d'apparaître dans ChatGPT ?", a: "Non, d'après la documentation d'OpenAI. C'est OAI-SearchBot qui compte pour la recherche dans ChatGPT. GPTBot sert à l'entraînement des modèles, et les deux se règlent séparément." },
      { q: "Combien de temps avant d'être cité ?", a: "OpenAI et Perplexity annoncent environ 24 heures pour tenir compte d'un changement dans robots.txt. Être cité dépend ensuite de vos pages, de vos concurrents et de la question posée : personne ne peut donner de date." },
      { q: "Le GEO remplace-t-il le référencement sur Google ?", a: "Non, il s'appuie dessus. Pour ses propres réponses générées par IA, Google demande la même chose que pour ses résultats habituels : une page indexée, utile et facile à parcourir." },
    ],
    sources: [
      { nom: "OpenAI, les robots de ChatGPT", url: "https://developers.openai.com/api/docs/bots" },
      { nom: "Google Search Central, votre site et les fonctions d'IA", url: "https://developers.google.com/search/docs/appearance/ai-features" },
      { nom: "Perplexity, ses robots", url: "https://docs.perplexity.ai/guides/bots" },
      { nom: "Anthropic, les robots de Claude", url: "https://support.claude.com/en/articles/8896518" },
      { nom: "Google Search Central, pratiques abusives", url: "https://developers.google.com/search/docs/essentials/spam-policies" },
    ],
  },
];

export const enClair = (iso: string) => new Date(iso + "T12:00:00Z").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Paris" });
