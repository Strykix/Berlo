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
    slug: "creer-fiche-google",
    titre: "Créer une fiche Google : chez soi, en déplacement ou après un refus",
    metaTitle: "Créer une fiche Google, avec ou sans local",
    resume: "Qui y a droit, quelle adresse donner quand on travaille chez soi, comment filmer la vidéo de validation et que faire si la fiche est suspendue.",
    objet: "tampon",
    alt: "Tampon en bois posé sur la fiche d'un couvreur fictif, marquée « Validée » à l'encre rouge",
    publie: "2026-12-25",
    modifie: "2026-12-25",
    minutes: 6,
    service: { slug: "referencement-seo", texte: "Voir mon service de référencement" },
    faq: [
      { q: "Créer une fiche Google, est-ce payant ?", a: "Non, Google ne fait rien payer pour créer, valider ou garder une fiche. Un prestataire peut facturer son travail, à condition de vous dire par écrit que la fiche elle-même est gratuite." },
      { q: "Peut-on avoir une fiche Google sans montrer son adresse ?", a: "Oui, si vous vous déplacez chez vos clients. Vous donnez votre adresse à Google, vous la masquez sur la fiche et vous indiquez jusqu'à 20 communes ou codes postaux." },
      { q: "Combien de temps faut-il pour valider une fiche ?", a: "L'examen prend jusqu'à cinq jours ouvrés, parfois plus. Si Google vous envoie un code par courrier, il arrive en général sous 14 jours. Ne changez ni le nom, ni l'adresse, ni la catégorie en l'attendant, sinon le code ne marchera plus." },
      { q: "Où trouver ma fiche une fois qu'elle existe ?", a: "Connectez-vous au compte Google qui l'a créée, puis cherchez « mon entreprise » sur Google, ou le nom de votre entreprise avec sa commune." },
      { q: "Google My Business et la fiche Google, est-ce la même chose ?", a: "Oui. Google My Business est l'ancien nom. Google parle maintenant de fiche d'établissement, ou de Google Business Profile en anglais." },
    ],
    sources: [
      { nom: "Google, qui a droit à une fiche d'établissement", url: "https://support.google.com/business/answer/13763036?hl=fr" },
      { nom: "Google, les règles des fiches d'établissement", url: "https://support.google.com/business/answer/3038177?hl=fr" },
      { nom: "Google, ajouter ou revendiquer une fiche", url: "https://support.google.com/business/answer/2911778?hl=fr" },
      { nom: "Google, demander la propriété d'une fiche", url: "https://support.google.com/business/answer/4566671?hl=fr" },
      { nom: "Google, les zones desservies", url: "https://support.google.com/business/answer/9157481?hl=fr" },
      { nom: "Google, remplir et modifier une fiche", url: "https://support.google.com/business/answer/6331288?hl=fr" },
      { nom: "Google, valider une fiche", url: "https://support.google.com/business/answer/7107242?hl=fr" },
      { nom: "Google, la validation par vidéo", url: "https://support.google.com/business/answer/14271705?hl=fr" },
      { nom: "Google, les fiches suspendues", url: "https://support.google.com/business/answer/4569145?hl=fr" },
      { nom: "Google, les règles pour les prestataires", url: "https://support.google.com/business/answer/7353941?hl=fr" },
    ],
  },
  {
    slug: "etre-visible-sur-google",
    titre: "Comment être visible sur Google quand on a une petite entreprise",
    metaTitle: "Comment être visible sur Google, étape par étape",
    resume: "La fiche Google, les avis, puis une page par service : dans quel ordre s'y prendre, ce qui est gratuit et ce que personne ne peut vous vendre.",
    objet: "epingle",
    alt: "Épingle rouge plantée au croisement de deux rues, sur un plan de ville déplié",
    publie: "2026-12-25",
    modifie: "2026-12-25",
    minutes: 6,
    service: { slug: "referencement-seo", texte: "Voir mon service de référencement" },
    faq: [
      { q: "Peut-on être visible sur Google sans site internet ?", a: "Oui, avec une fiche Google validée. Elle peut sortir sur votre nom et sur votre métier, près de chez vous. Un site devient utile quand vous voulez répondre à plusieurs recherches, montrer votre travail ou toucher des clients plus éloignés." },
      { q: "Comment être visible sur Google gratuitement ?", a: "La fiche Google, les avis et la Search Console ne coûtent rien. Ils demandent du temps, surtout au début, puis un peu d'attention chaque semaine pour les avis, les photos et les horaires." },
      { q: "Comment être premier sur Google ?", a: "Personne ne peut le garantir, Google le dit lui-même. Vous pouvez mettre toutes les chances de votre côté : une fiche complète, des avis récents, et une page précise pour chaque service que vos clients recherchent." },
      { q: "Pourquoi mon site n'apparaît-il pas sur Google ?", a: "Soit Google ne connaît pas encore vos pages, soit il les a écartées, soit d'autres répondent mieux à la recherche. Tapez site: suivi de votre adresse pour le savoir, puis regardez le rapport des pages dans la Search Console." },
    ],
    sources: [
      { nom: "Google, ce qui détermine le classement local", url: "https://support.google.com/business/answer/7091?hl=fr" },
      { nom: "Google, ajouter ou revendiquer une fiche d'établissement", url: "https://support.google.com/business/answer/2911778?hl=fr" },
      { nom: "Google, valider une fiche d'établissement", url: "https://support.google.com/business/answer/7107242?hl=fr" },
      { nom: "Google, les règles des fiches d'établissement", url: "https://support.google.com/business/answer/3038177?hl=fr" },
      { nom: "Google, obtenir des avis", url: "https://support.google.com/business/answer/3474122?hl=fr" },
      { nom: "Google Search Central, bien débuter en référencement", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=fr" },
      { nom: "Google Search Central, faut-il faire appel à un référenceur ?", url: "https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=fr" },
      { nom: "Google Search Central, demander l'examen d'une page", url: "https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl?hl=fr" },
      { nom: "Google Search Central, pratiques abusives", url: "https://developers.google.com/search/docs/essentials/spam-policies?hl=fr" },
    ],
  },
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
