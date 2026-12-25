/**
 * Toutes les infos du site au même endroit.
 * Changer le nom, le contact ou une offre ici suffit : les pages, le SEO,
 * les données structurées et /llms.txt se mettent à jour tout seuls.
 */

export const site = {
  name: "Berlo",
  founder: "Loïc Berger",
  tagline: "Sites 3D, référencement SEO, SEA et GEO, et vidéos motion 3D pour PME et indépendants",
  description:
    "Studio web nouvelle génération : sites vitrines et boutiques en ligne 3D sur mesure, référencement SEO, publicité Google Ads (SEA), visibilité dans ChatGPT et les assistants IA (GEO) et packs vidéo motion 3D pour les réseaux sociaux. Pour les PME et indépendants qui veulent de nouveaux clients.",
  // Sans barre finale ; à laisser vide sur Vercel ou à régler exactement sur https://berlo.fr.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://berlo.fr").replace(/\/+$/, ""),
  locale: "fr_FR",
  region: "Hauts-de-France",
  // Coordonnées publiques, écrites ici pour ne jamais dépendre d'un réglage oublié sur Vercel.
  contact: {
    email: "loic@berlo.fr",
    phone: "+33 6 67 88 09 63", // format international (données structurées, liens tel:)
    phoneDisplay: "06 67 88 09 63",
    // Lien de prise de rendez-vous (Calendly, Cal.com…) : le bouton n'apparaît que s'il est renseigné.
    booking: process.env.NEXT_PUBLIC_BOOKING_URL ?? "",
  },
  // Profils publics reliés au site (données structurées et llms.txt). N'ajouter que des profils réels et tenus à jour.
  profiles: {
    founderLinkedin: "https://www.linkedin.com/in/loic-berger/",
    founderX: "https://x.com/Strykix",
    linkedin: "https://www.linkedin.com/company/berlo-studio/",
    // Autres profils de Berlo et du fondateur, vérifiés publics le 21/12/2026 (données structurées sameAs).
    // Pas encore ici, car pas encore publics ou en validation : Malt, fiche Google, Bing Places, Clutch,
    // GoodFirms, La Fabrique du Net, DesignRush, Instagram.
    studioOther: [
      "https://www.sortlist.fr/agency/berlo",
      "https://www.crunchbase.com/organization/berlo",
      "https://www.youtube.com/@berlofr",
      "https://www.facebook.com/profile.php?id=61597699238810",
      "https://www.tiktok.com/@berlofr",
    ],
    founderOther: [
      "https://www.behance.net/locberger2",
      "https://dribbble.com/strykix",
      "https://github.com/Strykix",
      "https://peerlist.io/loicberger",
      "https://www.pinterest.com/lbloicberger/",
    ],
  },
} as const;

/**
 * Identité légale de l'éditeur, utilisée par les mentions légales, la politique de confidentialité
 * et la mention sous le formulaire. SIREN, SIRET, adresse et RNE vérifiés au registre public le 23/12/2026.
 * Changer d'outil (boîte e-mail, fichier clients) oblige à corriger `mailbox` et `crm`.
 */
export const legal = {
  person: "Loïc Berger",
  status: "entrepreneur individuel (EI)",
  address: "243 rue Wilson, 59490 Somain, France",
  postal: { street: "243 rue Wilson", postalCode: "59490", locality: "Somain", country: "FR" },
  siren: "840\u00a0074\u00a0686",
  siret: "840\u00a0074\u00a0686\u00a000030",
  registration: "Registre national des entreprises (RNE), n°\u00a0840\u00a0074\u00a0686",
  vatNumber: "FR43840074686",
  vatNote: "TVA non applicable, art.\u00a0293\u00a0B du CGI",
  activity:
    "création de sites internet, référencement naturel et dans les assistants IA, gestion de publicité en ligne, vidéos en motion design",
  host: {
    name: "Vercel Inc.",
    address: "440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis",
    contact: "privacy@vercel.com",
    phone: "non publié par l'hébergeur",
    url: "https://vercel.com",
  },
  mailer: { name: "Resend (Plus Five Five, Inc.)", country: "États-Unis", url: "https://resend.com" },
  mailbox: "redirection par ImprovMX Incorporated (États-Unis), puis boîte Gmail de Google Ireland Limited (Irlande)",
  crm: "tenu par Loïc Berger, seul à y avoir accès",
  retention: "3 ans après notre dernier échange",
  updated: "24 décembre 2026",
} as const;

export type Service = {
  slug: string;
  pillar: "vu" | "trouve" | "choisi";
  short: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** Sous-titres propres au service. */
  titres: { contenu: string; etapes: string; questions: string };
  lead: string;
  promise: string;
  deliverables: { title: string; text: string }[];
  steps: string[];
  faq: { q: string; a: string }[];
  /** Prix de départ publié (en euros), repris dans les données structurées de la page. */
  priceFrom?: { amount: number; perMonth?: boolean };
};

/** Prix de départ communiqués par le propriétaire (11/12/2026). */
export const prices = { site: 2997, seoPerMonth: 300 } as const;

export const services: Service[] = [
  {
    slug: "creation-site-web-3d",
    pillar: "vu",
    short: "Site 3D",
    title: "Création de site web 3D",
    metaTitle: "Création de site vitrine 3D sur mesure pour PME",
    metaDescription:
      `Site vitrine 3D sur mesure, livré en 7 à 14 jours, pensé pour obtenir des appels et des devis. Prix affiché dès ${String(prices.site).replace(/\B(?=(\d{3})+$)/g, " ")} €. Référencement de base compris.`,
    h1: "Un site 3D qui donne envie de vous appeler.",
    titres: { contenu: "Ce que comprend votre site 3D", etapes: "Les étapes de création de votre site", questions: "Prix, vitesse, textes : vos questions sur le site 3D" },
    lead:
      "Votre site est souvent le premier contact avec un client. En trois secondes, il décide si vous êtes sérieux. Je construis des sites vitrines sur mesure, animés et en 3D, qui font cette impression-là, et qui restent rapides et clairs sur un téléphone.",
    promise: "Livré en 7 à 14 jours, prêt à être trouvé sur Google.",
    deliverables: [
      { title: "Design sur mesure", text: "Une direction artistique à votre image : pas de modèle acheté, pas de site qui ressemble à celui du concurrent." },
      { title: "Animations et 3D", text: "En-tête 3D qui réagit au scroll, vidéo qui s'ouvre, effets de lumière. Chargés après le texte, allégés sur mobile." },
      { title: "Pensé pour convertir", text: "Bouton d'appel toujours visible, formulaire de devis court, avis clients, zone d'intervention : tout ce qui fait passer à l'action." },
      { title: "Finitions pro", text: "Nom de domaine à votre nom, HTTPS, mentions légales, bandeau cookies, formulaire de contact, carte de visite avec QR code." },
    ],
    steps: [
      "Appel de 20 minutes : votre métier, vos clients, vos concurrents.",
      "Je vous montre une démo dans votre métier.",
      "Construction du site, vous validez chaque étape.",
      "Test sur tous les écrans, puis mise en ligne sur votre domaine.",
    ],
    priceFrom: { amount: prices.site },
    faq: [
      { q: "Combien coûte un site 3D ?", a: "À partir de 2 997 €. Le prix exact dépend du nombre de pages et des fonctions souhaitées : il est annoncé par écrit après l'appel de 20 minutes." },
      { q: "La 3D ne ralentit-elle pas le site ?", a: "Non. Le texte et les boutons s'affichent d'abord, la 3D est calculée ensuite par la carte graphique de l'appareil et allégée sur les téléphones. Google lit votre contenu sans attendre l'animation." },
      { q: "Je n'ai ni textes ni photos, c'est un problème ?", a: "Non. Je rédige les textes avec vous à partir d'un simple échange, même un message vocal. J'utilise vos photos, ou des photos libres de droits, jamais d'images inventées pour représenter vos réalisations." },
      { q: "Le site m'appartient-il ?", a: "Oui. Le nom de domaine est à votre nom, et vos textes et photos restent les vôtres." },
    ],
  },
  {
    slug: "refonte-site-internet",
    pillar: "vu",
    short: "Refonte",
    title: "Refonte de site internet",
    metaTitle: "Refonte de site internet pour PME et indépendants",
    metaDescription:
      "Votre site a vieilli ? Je le refais sur mesure en reprenant ce qui marche : pages connues de Google, textes utiles, nom de domaine et adresses e-mail.",
    h1: "Refonte de site internet : tout refaire, sans repartir de zéro.",
    titres: { contenu: "Ce que je reprends de votre site actuel", etapes: "Les étapes de votre refonte", questions: "Google, prix, délai : vos questions sur la refonte" },
    lead:
      "Votre site s'affiche mal sur un téléphone, il montre un travail que vous ne faites plus, ou vous n'osez plus en donner l'adresse. Je le refais sur mesure et je garde ce qui vous amène déjà des clients : les pages que Google connaît, vos textes utiles et votre nom de domaine.",
    promise: "Votre site actuel reste en ligne jusqu'à ce que le nouveau soit prêt.",
    deliverables: [
      { title: "Les pages que Google connaît", text: "Je relève la liste dans la Search Console, l'outil gratuit de Google, avec les recherches qui vous amènent des visites. Ces pages passent en premier." },
      { title: "Vos anciennes adresses", text: "Quand une page change d'adresse, l'ancienne renvoie vers la nouvelle. Un client qui clique sur un vieux lien arrive au bon endroit." },
      { title: "Vos textes et vos photos", text: "Ce qui est juste et utile reste. Ce qui est faux, daté ou écrit deux fois est repris avec vous, à partir d'un échange au téléphone." },
      { title: "Votre nom de domaine et votre messagerie", text: "Votre adresse web ne change pas. Avant la bascule, je note les réglages de votre messagerie, pour que vos e-mails continuent d'arriver." },
    ],
    steps: [
      "Appel de 20 minutes : ce que votre site ne fait plus bien, et ce que vous voulez garder.",
      "Inventaire : les pages, leurs adresses, les recherches qui amènent des visites, l'accès au nom de domaine.",
      "Construction du nouveau site, vous validez chaque étape.",
      "Bascule : les anciennes adresses renvoient vers les nouvelles, le formulaire et les e-mails sont testés.",
      "Contrôle dans la Search Console les semaines suivantes, et correction des pages introuvables.",
    ],
    faq: [
      { q: "Vais-je perdre ma place sur Google ?", a: "Personne ne peut garantir une position, avant comme après une refonte. Le classement peut bouger le temps que Google relise le site. Garder les pages utiles et renvoyer chaque ancienne adresse vers la bonne page réduit ce risque." },
      { q: "Combien coûte une refonte de site internet ?", a: "Un site vitrine démarre à 2 997 €. Pour une refonte, le montant dépend surtout du nombre de pages à reprendre et des textes à réécrire : il est annoncé par écrit après l'appel de 20 minutes." },
      { q: "Combien de temps dure une refonte ?", a: "Pour un site vitrine, 7 à 14 jours après l'appel de lancement, selon le nombre de pages et la rapidité de vos retours." },
      { q: "Quand puis-je résilier mon ancien hébergement ?", a: "Après la bascule, et une fois que vous avez vérifié qu'il ne contient pas vos boîtes e-mail. Beaucoup d'offres réunissent le site et la messagerie : couper l'une peut couper l'autre." },
      { q: "Puis-je changer de nom de domaine en même temps ?", a: "Oui, mais c'est un changement de plus pour Google et pour vos clients. Si votre nom actuel vous convient, gardez-le. Sinon, conservez aussi l'ancien, pour qu'il renvoie vers le nouveau page par page." },
      { q: "Et si je n'ai plus aucun accès à mon ancien site ?", a: "Vos textes et vos photos peuvent être repris depuis les pages en ligne. Le point important est le nom de domaine : une recherche publique indique l'entreprise où il a été enregistré, et c'est elle qu'il faut contacter." },
    ],
  },
  {
    slug: "referencement-seo",
    pillar: "trouve",
    short: "SEO",
    title: "Référencement naturel (SEO)",
    metaTitle: "Référencement SEO local pour PME et indépendants",
    metaDescription:
      "Apparaître sur Google quand on cherche votre métier dans votre ville : une page par service, fiche Google, Search Console, avis et suivi mensuel.",
    h1: "Référencement local : être trouvé sur Google sans payer chaque clic.",
    titres: { contenu: "Ce que comprend le référencement local", etapes: "Du premier audit au suivi mensuel", questions: "Vos questions sur le référencement Google" },
    lead:
      "Un beau site que personne ne trouve, c'est une plaquette dans un tiroir. Le référencement naturel fait remonter votre site quand un client tape votre métier et votre ville. Ça prend du temps, mais une fois en place, les visites ne coûtent plus rien.",
    promise: "Une page par service, une fiche Google soignée, un bilan chaque mois.",
    deliverables: [
      { title: "Une page par service", text: "Chaque service et chaque zone d'intervention a sa page, écrite pour répondre exactement à ce que votre client cherche." },
      { title: "Fiche Google", text: "Création ou remise à jour de votre fiche d'établissement : catégories, photos, horaires, lien vers le site, réponses aux avis." },
      { title: "Technique propre", text: "Search Console, sitemap, données structurées, vitesse, balises : ce que Google vérifie avant de vous classer." },
      { title: "Bilan de fin de mois", text: "Ce qui a progressé, les recherches qui vous amènent des visites, et ce qu'on fait le mois suivant." },
    ],
    steps: [
      "Audit : où vous apparaissez aujourd'hui, où sont vos concurrents.",
      "Plan de pages : les recherches à viser, service par service.",
      "Rédaction et mise en ligne des pages, fiche Google à jour.",
      "Suivi mensuel et ajustements.",
    ],
    priceFrom: { amount: prices.seoPerMonth, perMonth: true },
    faq: [
      { q: "Combien coûte le suivi du référencement ?", a: "À partir de 300 € par mois. Le montant exact dépend de votre projet : il est annoncé par écrit après l'appel de 20 minutes." },
      { q: "En combien de temps je vais monter sur Google ?", a: "Les premiers mouvements se voient souvent en quelques semaines sur les recherches locales peu concurrentielles ; sur les plus disputées, comptez plusieurs mois. Personne ne peut garantir une position, et je ne le ferai pas." },
      { q: "SEO ou Google Ads, je choisis quoi ?", a: "Les deux se complètent : Google Ads amène des appels tout de suite pendant que le référencement naturel se construit. Ensuite, vous ajustez le budget publicitaire selon vos résultats." },
      { q: "Faut-il un blog ?", a: "Pas forcément. Pour une PME locale, des pages de service solides et une fiche Google active pèsent souvent plus qu'un blog peu alimenté." },
    ],
  },
  {
    slug: "geo-referencement-ia",
    pillar: "trouve",
    short: "GEO",
    title: "GEO : être cité par ChatGPT et les IA",
    metaTitle: "Référencement IA (GEO) : être cité par ChatGPT",
    metaDescription:
      "De plus en plus de clients demandent conseil à ChatGPT, Gemini ou Perplexity. Le GEO rend votre entreprise claire et citable par ces IA.",
    h1: "Référencement IA : une entreprise que ChatGPT peut comprendre et citer.",
    titres: { contenu: "Ce que je mets en place pour les IA", etapes: "Comment je travaille votre visibilité dans ChatGPT", questions: "Vos questions sur le référencement IA" },
    lead:
      "« Tu me conseilles un garage à Lyon ? » Vos clients posent désormais la question à ChatGPT, Gemini, Perplexity ou aux réponses IA de Google. Le GEO (Generative Engine Optimization) rend votre entreprise compréhensible et citable par ces assistants.",
    promise: "Des informations claires, vérifiables et reprises partout.",
    deliverables: [
      { title: "Contenus lisibles par les IA", text: "Des réponses nettes aux questions que vos clients posent, avec vos services, vos zones et vos tarifs de départ quand vous le souhaitez." },
      { title: "Données structurées", text: "Votre activité décrite dans le format que lisent les moteurs : entreprise, services, zone, FAQ, avis." },
      { title: "Fichier llms.txt", text: "Un résumé de votre entreprise préparé pour les assistants IA, mis à jour à chaque nouvelle page." },
      { title: "Présence ailleurs", text: "Annuaires, fiche Google, avis : les IA croisent leurs sources, il faut que votre nom y soit cohérent." },
    ],
    steps: [
      "Test : ce que répondent aujourd'hui les IA sur votre métier et votre ville.",
      "Mise à niveau du site : contenus, FAQ, données structurées, llms.txt.",
      "Cohérence de votre nom, adresse et services sur les autres sites.",
      "Nouveau test chaque mois dans le bilan.",
    ],
    faq: [
      { q: "Le GEO remplace-t-il le SEO ?", a: "Non, il le prolonge. Les IA s'appuient en bonne partie sur ce que les moteurs de recherche trouvent : un site bien référencé et bien structuré a plus de chances d'être cité." },
      { q: "Peut-on garantir que ChatGPT me recommande ?", a: "Non, personne ne contrôle la réponse d'une IA. On met toutes les chances de votre côté et on vérifie chaque mois ce qu'elles répondent." },
      { q: "C'est utile pour une petite entreprise ?", a: "Oui, surtout en local : la concurrence y est encore faible, et les premiers à soigner leurs informations prennent de l'avance." },
    ],
  },
  {
    slug: "google-ads-sea",
    pillar: "trouve",
    short: "SEA",
    title: "Publicité Google Ads (SEA)",
    metaTitle: "Agence Google Ads pour PME : campagne en une semaine",
    metaDescription:
      "Des campagnes Google Ads ciblées sur votre métier et votre zone, reliées à des pages qui convertissent, avec un budget que vous maîtrisez.",
    h1: "Vos campagnes Google Ads en ligne en une semaine.",
    titres: { contenu: "Ce que comprend la gestion Google Ads", etapes: "Du budget au bilan de votre campagne", questions: "Vos questions sur Google Ads" },
    lead:
      "Le référencement naturel prend du temps. Google Ads vous place en haut des résultats dès que la campagne démarre, uniquement sur les recherches qui vous intéressent et dans votre zone. Vous fixez le budget, je m'occupe du reste.",
    promise: "Budget maîtrisé, ciblage local, pages qui convertissent.",
    deliverables: [
      { title: "Campagnes ciblées", text: "Mots-clés de votre métier, zone d'intervention, horaires : vous ne payez que pour les recherches utiles." },
      { title: "Pages d'atterrissage", text: "Chaque annonce mène vers une page qui répond exactement à la recherche, avec un bouton d'appel et un devis rapide." },
      { title: "Suivi des contacts", text: "Appels et demandes de devis comptés, pour savoir ce que rapporte chaque euro dépensé." },
      { title: "Ajustements", text: "Mots-clés qui coûtent sans rapporter coupés, annonces qui marchent renforcées, chaque mois." },
    ],
    steps: [
      "Définition du budget et de la zone avec vous.",
      "Création des campagnes et des pages d'atterrissage.",
      "Lancement et premiers réglages pendant les deux premières semaines.",
      "Bilan mensuel : dépenses, contacts obtenus, prochaines actions.",
    ],
    faq: [
      { q: "Quel budget prévoir ?", a: "Il dépend de votre métier et de votre zone. On le fixe ensemble lors de l'appel, et vous pouvez l'arrêter ou le changer à tout moment." },
      { q: "Le budget publicitaire passe-t-il par vous ?", a: "Non : il est payé directement à Google, sur votre compte. Je facture uniquement la gestion." },
      { q: "Et si ça ne marche pas ?", a: "On le voit vite, car chaque appel et chaque demande est compté. On ajuste ou on coupe, sans engagement long." },
    ],
  },
  {
    slug: "packs-video-motion-3d",
    pillar: "vu",
    short: "Motion 3D",
    title: "Packs vidéo motion 3D pour les réseaux",
    metaTitle: "Packs vidéo motion 3D pour les réseaux sociaux",
    metaDescription:
      "Vidéos en motion design 3D pour votre entreprise : logo animé, offres mises en scène, formats Reels, TikTok, LinkedIn et YouTube. Sans tournage.",
    h1: "Des vidéos 3D qui arrêtent le scroll.",
    titres: { contenu: "Ce que contient un pack vidéo", etapes: "Du brief à la publication de vos vidéos", questions: "Vos questions sur les vidéos motion 3D" },
    lead:
      "Sur les réseaux, vous avez une seconde pour accrocher. Je crée des packs de vidéos en motion design 3D pour votre entreprise : votre logo, vos offres et vos produits animés, à vos couleurs, prêts à publier. Pas besoin de tourner, ni de passer devant la caméra.",
    promise: "Tous les formats des réseaux, prêts à publier.",
    deliverables: [
      { title: "Logo animé en 3D", text: "Votre logo mis en mouvement, pour ouvrir ou signer chaque vidéo et donner une image pro dès la première seconde." },
      { title: "Vos offres en vidéo", text: "Une promotion, un nouveau service, un produit phare : chaque message devient une courte vidéo 3D claire et rythmée." },
      { title: "Tous les formats", text: "Vertical 9:16 pour Reels, TikTok, Shorts et stories, carré pour le fil, 16:9 pour YouTube, LinkedIn et votre site." },
      { title: "Prêt à publier", text: "Chaque vidéo est livrée avec son texte de publication, pour poster en deux minutes." },
    ],
    steps: [
      "Brief : vos offres, votre public, les réseaux où vous publiez.",
      "Script de chaque vidéo, validé avec vous.",
      "Création en motion design 3D, à vos couleurs.",
      "Livraison dans tous les formats, avec les textes de publication.",
    ],
    faq: [
      { q: "Faut-il filmer quelque chose ?", a: "Non. Les vidéos sont créées en motion design 3D à partir de votre logo, de vos couleurs et de votre offre. Si vous avez de bonnes photos de vos produits ou de vos réalisations, on peut les intégrer." },
      { q: "Combien de vidéos dans un pack ?", a: "Ça dépend de votre rythme de publication. On le définit ensemble pendant l'appel, avec un prix clair avant de commencer." },
      { q: "Combien de temps pour recevoir les vidéos ?", a: "Quelques jours une fois les scripts validés." },
    ],
  },
];

export const pillars = [
  { id: "vu", label: "Être vu.", gradient: "g-1", text: "Un site 3D et des vidéos qui marquent dès la première seconde." },
  { id: "trouve", label: "Être trouvé.", gradient: "g-2", text: "Sur Google, dans les annonces et dans les réponses des IA." },
  { id: "choisi", label: "Être choisi.", gradient: "g-3", text: "Des pages qui font appeler, et un suivi chaque mois." },
] as const;

export const faq = [
  { q: "Combien de temps pour avoir mon site ?", a: "7 à 14 jours après l'appel de lancement, selon le nombre de pages et la rapidité de vos retours." },
  { q: "C'est quoi le GEO ?", a: "Le Generative Engine Optimization : rendre votre entreprise facile à trouver, à comprendre et à citer pour ChatGPT, Gemini, Perplexity et les réponses IA de Google. Personne ne contrôle leurs réponses, mais des informations claires et identiques partout réduisent les erreurs." },
  { q: "SEO, SEA, GEO : je dois tout prendre ?", a: "Non. On part de votre situation : certains ont surtout besoin d'un site qui inspire confiance, d'autres d'appels rapides avec Google Ads. On commence par ce qui rapporte le plus vite." },
  { q: "Combien ça coûte ?", a: "Un site vitrine démarre à 2 997 €, et la gestion du référencement à 300 € par mois. Le prix exact dépend du nombre de pages et des services choisis : il est annoncé par écrit après un appel de 20 minutes, sans surprise." },
  { q: "Vous faites aussi des boutiques en ligne ?", a: "Oui. Je crée des sites e-commerce, et des sites pour les artisans, les spas, les centres de beauté et les prestataires de services. Chaque métier a sa page, avec ce que le site permet à vos clients." },
  { q: "Le site m'appartient-il ?", a: "Oui. Le nom de domaine est à votre nom, vos textes et vos photos restent les vôtres." },
  { q: "Et après la mise en ligne ?", a: "Vous n'êtes pas seul : mises à jour, nouvelles pages, fiche Google, avis, et un bilan à chaque fin de mois pour voir ce qui marche." },
  { q: "On peut travailler à distance ?", a: "Oui, en France et aux États-Unis, en français ou en anglais : tout se fait en visio, par téléphone et par message." },
];
