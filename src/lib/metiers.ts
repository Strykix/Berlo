import { prices } from "@/lib/site";

const euros = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, "\u00a0") + "\u00a0€";
const PRIX_VITRINE = `À partir de ${euros(prices.site)} pour un site vitrine.`;

/** Les objets photographiés par tools/objet/metiers.py, et la couleur sur laquelle chacun est posé. */
export type Objet = "colis" | "niveau" | "pierres" | "creme" | "sonnette" | "etiquette" | "loupe" | "chrono" | "epingle" | "tampon" | "badge" | "croquis" | "telephone" | "touches";
export const fonds: Record<Objet, { couleur: string; ton: "clair" | "nuit" }> = {
  colis: { couleur: "#2459e6", ton: "nuit" },
  niveau: { couleur: "#ffd02e", ton: "clair" },
  pierres: { couleur: "#b4cbc0", ton: "clair" },
  creme: { couleur: "#f3b0c0", ton: "clair" },
  sonnette: { couleur: "#0f4a3b", ton: "nuit" },
  etiquette: { couleur: "#ff7a45", ton: "clair" },
  loupe: { couleur: "#cfe0ff", ton: "clair" },
  chrono: { couleur: "#d9dce1", ton: "clair" },
  epingle: { couleur: "#9fd8d0", ton: "clair" },
  tampon: { couleur: "#c7dd6b", ton: "clair" },
  badge: { couleur: "#ffd02e", ton: "clair" },
  croquis: { couleur: "#f3b0c0", ton: "clair" },
  telephone: { couleur: "#9fd8d0", ton: "clair" },
  touches: { couleur: "#ff7a45", ton: "clair" },
};

/** Un type de site, avec sa page /sites/<slug> et sa place sur l'accueil. */
export type Metier = {
  slug: string;
  objet: Objet;
  /** Ce que montre la photo, pour les lecteurs d'écran et Google Images. */
  alt: string;
  nom: string;
  lien: string;
  phrase: string;
  bouton: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  gestes: { t: string; d: string }[];
  /** Site de client à montrer, avec l'accord du client (public/accueil/<film>.mp4). */
  exemple?: { film: "dj" | "feu"; titre: string; texte: string };
  faq: { q: string; a: string }[];
  /** Article du blog qui prolonge la page. */
  article: string;
};

export const metiers: Metier[] = [
  {
    slug: "e-commerce",
    objet: "colis",
    alt: "Colis en carton fermé par un ruban adhésif, avec son étiquette d'expédition",
    nom: "E-commerce",
    lien: "Site e-commerce",
    phrase: "Une boutique où l'on a envie de rester, et un paiement en quelques gestes.",
    bouton: "Créer ma boutique",
    metaTitle: "Création de site e-commerce sur mesure, en 3D",
    metaDescription: "Boutique en ligne sur mesure : produits mis en scène en 3D, paiement sécurisé, livraison et pages obligatoires. Le prix est écrit avant de commencer.",
    h1: "Une boutique en ligne qu'on a envie de parcourir.",
    lead: "Sur une place de marché, votre produit est une ligne parmi cent autres. Dans votre boutique, vous choisissez le décor, l'ordre et le rythme. Je la conçois autour de vos produits, puis je travaille à la faire trouver sur Google.",
    gestes: [
      { t: "Voir le produit de près", d: "De grandes photos, une vidéo ou de la 3D : le client comprend la matière, la taille et l'usage avant de l'ajouter au panier." },
      { t: "Trouver le bon article", d: "Des rayons lisibles, des filtres et une recherche, pour un catalogue de dix produits comme de deux cents." },
      { t: "Payer sans créer de compte", d: "Carte bancaire, Apple Pay ou Google Pay, sur la page sécurisée d'un prestataire de paiement. Aucun numéro de carte ne passe par votre site." },
      { t: "Acheter l'esprit tranquille", d: "Les frais et les délais de livraison sont affichés avant le paiement, et le client sait comment renvoyer un article." },
    ],
    exemple: { film: "feu", titre: "Une boutique déjà en ligne", texte: "Des extincteurs design, vendus comme des objets de décoration. Site conçu et codé par Berlo." },
    faq: [
      { q: "Combien coûte une boutique en ligne ?", a: `Le prix dépend du nombre de produits, des modes de livraison et des outils à relier, comme le stock ou la comptabilité. Il est annoncé par écrit après un appel de 20 minutes. Pour vous repérer, un site vitrine sans paiement démarre à ${euros(prices.site)}.` },
      { q: "Shopify ou site sur mesure ?", a: "Shopify convient quand vous gérez au quotidien beaucoup de références et de commandes. Le sur-mesure convient quand la mise en scène fait vendre le produit. On regarde votre catalogue pendant l'appel, et si Shopify vous va mieux, je vous le dis." },
      { q: "Quelles pages sont obligatoires sur une boutique en ligne ?", a: "Les mentions légales, les conditions générales de vente, la politique de confidentialité et l'information sur le droit de rétractation de 14 jours. Depuis le 19 juin 2026, le client doit aussi pouvoir se rétracter en ligne, depuis le site. Je prévois ces pages dans la construction ; faites valider leur contenu par votre conseil." },
      { q: "Mes produits apparaîtront-ils sur Google ?", a: "Chaque produit a sa page, avec son nom, son prix et sa disponibilité écrits dans le format que lit Google. C'est ce qui lui permet d'afficher ces informations dans ses résultats. La position, elle, dépend aussi de vos concurrents, et personne ne peut la garantir." },
    ],
    article: "site-3d-rapide-mobile",
  },
  {
    slug: "artisan",
    objet: "niveau",
    alt: "Niveau à bulle rouge de chantier, posé à plat",
    nom: "Artisans",
    lien: "Site pour artisan",
    phrase: "Vos chantiers en grand, et un devis demandé depuis le canapé.",
    bouton: "Mon site d'artisan",
    metaTitle: "Création de site internet pour artisan",
    metaDescription: `Site sur mesure pour artisan : chantiers en photos, zone d'intervention, assurances affichées, devis et appel en un geste. À partir de ${euros(prices.site)}.`,
    h1: "Un site qui montre votre travail avant votre devis.",
    lead: "Plombier, électricien, menuisier, peintre, couvreur : avant de vous appeler, un client veut voir ce que vous savez faire et s'assurer que vous venez chez lui. Votre site répond à ces deux questions en quelques secondes.",
    gestes: [
      { t: "Voir vos chantiers", d: "Avant, après, matériaux, durée. Vos photos de téléphone suffisent pour commencer : je les trie, je les recadre et je les mets en valeur." },
      { t: "Savoir si vous venez chez eux", d: "Votre zone d'intervention est écrite en toutes lettres, avec les communes où vous vous déplacez." },
      { t: "Demander un devis avec des photos", d: "Le client décrit son problème et joint deux images. Vous arrivez en sachant à quoi vous attendre." },
      { t: "Vérifier vos garanties", d: "Assurance décennale, labels que vous détenez, avis Google : ce qu'on cherche avant de signer se trouve au même endroit." },
      { t: "Vous appeler d'un geste", d: "Le bouton d'appel reste sous le pouce, pour une fuite un dimanche comme pour un projet de rénovation." },
    ],
    faq: [
      { q: "Combien coûte un site d'artisan ?", a: `${PRIX_VITRINE} Le montant exact dépend du nombre de pages, et il est écrit avant de commencer.` },
      { q: "Je suis sur les chantiers toute la journée, comment on fait ?", a: "Un appel de 20 minutes, quelques photos envoyées par message, puis deux ou trois validations depuis votre téléphone. J'écris les textes à partir de ce que vous me racontez, même en message vocal." },
      { q: "Faut-il une page par ville ?", a: "Oui, là où vous avez quelque chose à montrer, comme un chantier réalisé sur place. Des pages copiées où seul le nom de la ville change n'aident personne, et Google les range parmi les pratiques abusives." },
      { q: "Dois-je afficher mon assurance décennale ?", a: "Quand elle est obligatoire dans votre métier, elle doit figurer sur vos devis et vos factures, avec les coordonnées de l'assureur et la zone couverte. La montrer aussi sur le site rassure avant même le premier appel." },
    ],
    article: "prix-site-vitrine",
  },
  {
    slug: "spa",
    objet: "pierres",
    alt: "Pierres chaudes de massage empilées, couvertes de gouttes d'eau, devant une serviette roulée",
    nom: "Spas",
    lien: "Site pour spa",
    phrase: "On sent la chaleur des pierres avant même d'avoir réservé.",
    bouton: "Mon site de spa",
    metaTitle: "Création de site internet pour spa",
    metaDescription: "Site sur mesure pour spa et centre de bien-être : le lieu en grandes images, les soins avec durée et prix, la réservation en ligne et les bons cadeaux.",
    h1: "Un site où l'on se détend déjà.",
    lead: "Un spa se choisit à l'ambiance. Votre site fait ressentir la lumière, les matières et le calme de vos cabines, puis il laisse réserver sans vous appeler entre deux soins.",
    gestes: [
      { t: "Entrer dans le lieu", d: "De grandes images, des mouvements lents et aucun son imposé. Le visiteur se voit déjà dans vos cabines." },
      { t: "Choisir un soin", d: "Chaque soin a sa page, avec sa durée, son prix et son déroulé. C'est aussi ce qui permet à Google de le proposer." },
      { t: "Réserver à toute heure", d: "Le site ouvre votre agenda en ligne. Si vous avez déjà un outil de réservation, on le garde." },
      { t: "Offrir un moment", d: "Vos bons cadeaux s'achètent en ligne, à Noël, à la Saint-Valentin ou la veille d'un anniversaire." },
    ],
    faq: [
      { q: "Combien coûte le site d'un spa ?", a: `${PRIX_VITRINE} La vente de bons cadeaux et le paiement en ligne s'ajoutent, et le prix total est écrit avant de commencer.` },
      { q: "Pouvez-vous relier mon outil de réservation ?", a: "Oui, s'il propose un lien ou un module à intégrer. On le vérifie ensemble pendant l'appel, avec l'outil que vous utilisez aujourd'hui." },
      { q: "Je n'ai pas de belles photos, que faire ?", a: "On commence avec ce que vous avez, et je vous dis quelles images refaire, à quelle heure et sous quel angle. Je n'utilise pas d'images inventées pour représenter votre établissement." },
      { q: "Comment apparaître quand on cherche un spa près de chez soi ?", a: "Trois choses se complètent : une fiche Google à jour avec vos photos et vos avis, une page par soin sur votre site, et une adresse écrite partout de la même façon." },
    ],
    article: "apparaitre-dans-chatgpt",
  },
  {
    slug: "centre-de-beaute",
    objet: "creme",
    alt: "Pot de crème en verre ouvert, son couvercle doré rose appuyé à côté",
    nom: "Centres de beauté",
    lien: "Site pour centre de beauté",
    phrase: "Vos soins, vos tarifs et la prise de rendez-vous, sur la même page.",
    bouton: "Mon site de beauté",
    metaTitle: "Création de site pour centre et institut de beauté",
    metaDescription: "Site sur mesure pour centre de beauté, institut ou salon : soins et tarifs lisibles, réalisations en photos, rendez-vous en ligne et avis Google.",
    h1: "Un site aussi soigné que vos soins.",
    lead: "On compare plusieurs instituts sur son téléphone, souvent le soir, quand vous êtes fermés. On regarde les photos, les tarifs et les avis, puis on réserve là où tout est clair. Votre site est construit pour ce moment-là.",
    gestes: [
      { t: "Lire votre carte", d: "Visage, corps, ongles, épilation, maquillage : les prestations sont rangées par envie, avec la durée et le tarif." },
      { t: "Voir vos réalisations", d: "Vos résultats en grand format, publiés avec l'accord des personnes photographiées." },
      { t: "Prendre rendez-vous", d: "Le bouton reste visible et ouvre votre agenda, que vous utilisiez Planity, Treatwell ou un autre outil." },
      { t: "Avoir envie de revenir", d: "Soins de saison, forfaits, cartes cadeaux : une page qui change avec votre année." },
    ],
    faq: [
      { q: "Combien coûte le site d'un institut ?", a: `${PRIX_VITRINE} Le montant exact dépend du nombre de prestations à présenter, et il est écrit avant de commencer.` },
      { q: "J'ai déjà Planity et Instagram, à quoi sert un site ?", a: "Sur une plateforme, vos concurrents sont à un geste. Votre site ne parle que de vous, il peut se classer sur Google avec vos propres pages, et il reste en place si vous changez d'outil de réservation." },
      { q: "Et quand mes tarifs changent ?", a: "Vous m'envoyez la nouvelle carte et je la mets en ligne. Si vous préférez la modifier vous-même, on le prévoit dès le devis." },
      { q: "Puis-je publier des photos avant et après ?", a: "Oui, avec l'accord écrit des personnes. La médecine et la chirurgie esthétiques suivent des règles de publicité bien plus strictes : demandez l'avis de votre conseil avant de publier ces images." },
    ],
    article: "apparaitre-dans-chatgpt",
  },
  {
    slug: "prestataire-de-services",
    objet: "sonnette",
    alt: "Sonnette de comptoir en laiton poli sur un socle noir",
    nom: "Services",
    lien: "Site pour prestataire de services",
    phrase: "Ce que vous faites, pour qui, et comment commencer avec vous.",
    bouton: "Mon site de services",
    metaTitle: "Création de site pour prestataire de services",
    metaDescription: `Site sur mesure pour prestataire de services : une page par prestation, des preuves, une demande de devis précise et la prise de rendez-vous. Dès ${euros(prices.site)}.`,
    h1: "Un service ne se voit pas. Votre site le montre.",
    lead: "Conseil, nettoyage, événementiel, formation, aide à domicile : votre client achète quelque chose qu'il ne peut ni toucher ni essayer. Votre site lui montre comment vous travaillez, et par où commencer.",
    gestes: [
      { t: "Comprendre votre offre", d: "Une phrase en haut de page, puis une page par prestation, avec ce qui est inclus et ce qui ne l'est pas." },
      { t: "Juger sur des preuves", d: "Avis, références que vous avez le droit de citer, méthode et délais remplacent les adjectifs." },
      { t: "Demander un devis précis", d: "Trois ou quatre questions bien choisies, pour que votre première réponse soit un prix et pas une autre question." },
      { t: "Prendre rendez-vous", d: "Un créneau réservé dans votre agenda, en visio, par téléphone ou sur place." },
    ],
    exemple: { film: "dj", titre: "Un site de prestataire déjà en ligne", texte: "Une agence de DJs pour mariages, soirées et événements de marque. Site conçu et codé par Berlo." },
    faq: [
      { q: "Combien coûte un site de prestataire de services ?", a: `${PRIX_VITRINE} Le montant exact dépend du nombre de prestations à présenter, et il est écrit avant de commencer.` },
      { q: "Je propose plusieurs services, un seul site suffit-il ?", a: "Oui, avec une page par service. Chacune répond à une recherche différente et parle à un client différent." },
      { q: "Faut-il afficher ses prix ?", a: "Un prix de départ suffit souvent. Il écarte les demandes hors budget, et il donne une information précise que Google et les assistants IA peuvent reprendre." },
      { q: "Travaillez-vous à distance ?", a: "Oui, partout en France et aux États-Unis, en français ou en anglais. Tout se fait en visio, par téléphone et par message." },
    ],
    article: "prix-site-vitrine",
  },
];
