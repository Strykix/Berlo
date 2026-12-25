/** Ce que chaque page de service explique en plus : des réponses courtes, sans chiffre inventé. */
export type Approfondir = {
  titre: string;
  points: { t: string; d: string; lien?: { href: string; texte: string } }[];
  images?: { src: string; alt: string; l: number; h: number }[];
  /** Tableau d'exemple, toujours annoncé comme tel dans `intro`. */
  tableau?: { titre: string; intro: string; colonnes: [string, string, string]; lignes: [string, string, string][] };
};

export const approfondir: Record<string, Approfondir> = {
  "creation-site-web-3d": {
    titre: "Prix, délais, téléphone : ce qu'il faut savoir avant un site 3D",
    images: [
      { src: "/accueil/dj.webp", alt: "Page d'accueil du site d'une agence de DJs, créé par Berlo", l: 1280, h: 800 },
      { src: "/accueil/feu.webp", alt: "Page d'accueil d'une boutique en ligne d'extincteurs design, créée par Berlo", l: 1280, h: 800 },
    ],
    points: [
      { t: "Ce qui fait varier le prix d'un site 3D", d: "Le départ est à 2 997 €. Le montant monte avec le nombre de pages, les textes à écrire, les objets à créer en 3D et les fonctions comme le paiement ou la prise de rendez-vous. Une scène qui suit le défilement demande plus de réglages qu'un objet fixe, car elle doit tomber juste sur chaque taille d'écran." },
      { t: "Quand la 3D sert votre activité", d: "Elle est utile quand un produit se comprend en tournant autour, quand un savoir-faire se montre mieux qu'il ne s'explique, ou quand vos concurrents ont tous le même site. Si vos clients cherchent seulement un numéro et des horaires, je mets la 3D dans l'en-tête et je garde le reste très direct." },
      { t: "Sur un téléphone", d: "Le texte et le bouton d'appel arrivent en premier. Les scènes sont dessinées en WebGL, la technique des jeux dans le navigateur, avec des images plus légères sur mobile. Si un visiteur a demandé moins d'animations dans ses réglages, il voit la même page sans mouvement." },
      { t: "Refaire un site qui existe déjà", d: "Vos textes utiles sont repris, et chaque ancienne adresse renvoie vers la nouvelle page, pour ne pas perdre ce que votre site a gagné avec le temps.", lien: { href: "/services/refonte-site-internet", texte: "Comment se passe une refonte" } },
      { t: "Ce que Google lit dans un site 3D", d: "Google ne regarde pas l'animation, il lit la page. Les titres, les textes et les liens sont donc écrits dans le code dès le chargement, avec un titre et une description propres à chaque page. L'image en mouvement vient par-dessus." },
      { t: "Ce que je vous demande", d: "Un appel de 20 minutes, votre logo si vous en avez un, vos photos, et une réponse à chaque étape. Le délai de 7 à 14 jours dépend du nombre de pages et de la vitesse de vos retours." },
    ],
  },
  "refonte-site-internet": {
    titre: "Refaire un site sans perdre ses visites",
    points: [
      { t: "Quand il vaut mieux ne pas tout refaire", d: "Ouvrez votre site sur votre téléphone et cherchez votre numéro, vos horaires et vos prestations. Si vous les trouvez en quelques secondes et que tout est exact, une correction suffit peut-être : un texte, une photo, un formulaire. Je vous le dis pendant l'appel." },
      { t: "Ce qui fait perdre des visites", d: "Trois erreurs à éviter : supprimer des pages qui recevaient des visites, changer les adresses sans renvoi, et envoyer toutes les anciennes pages vers l'accueil. Google déconseille ce dernier raccourci : il déroute les visiteurs, et la page peut être traitée comme introuvable." },
      { t: "Ce qui se passe sur Google après la bascule", d: "Google prévient que le classement peut varier pendant qu'il relit le site. Pour un site petit ou moyen, il parle de quelques semaines pour traiter la majorité des pages. Il conseille de garder les renvois au moins un an ; le mieux est de ne jamais les retirer.", lien: { href: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=fr", texte: "Les conseils de Google pour migrer un site" } },
      { t: "Ce qui fait varier le prix d'une refonte", d: "Le nombre de pages à reprendre, les textes à réécrire, et les fonctions à reconstruire comme la prise de rendez-vous ou le paiement. Des textes à jour et des photos récentes allègent le travail.", lien: { href: "/blog/prix-site-vitrine", texte: "Combien coûte un site vitrine" } },
      { t: "WordPress, Wix ou un ancien prestataire", d: "Je n'ai pas besoin de reprendre l'ancien outil. Il me faut surtout l'accès à votre nom de domaine, car c'est lui qui décide où mène votre adresse. S'il est enregistré au nom de quelqu'un d'autre, on règle ce point avant de commencer." },
      { t: "Choisir le bon moment", d: "Comme les résultats peuvent bouger pendant quelques semaines, faites la bascule dans une période calme : l'hiver pour un paysagiste, et surtout pas novembre ou décembre pour une boutique de cadeaux." },
    ],
    tableau: {
      titre: "Le tableau des adresses, préparé avant la bascule",
      intro: "Chaque ancienne page a une décision écrite. Exemple avec un chauffagiste fictif.",
      colonnes: ["Ancienne page", "Nouvelle page", "Pourquoi"],
      lignes: [
        ["/chaudiere.php", "/entretien-chaudiere", "Même sujet, texte remis à jour"],
        ["/devis.html", "/contact", "Le formulaire de devis est dans la page contact"],
        ["/douai.html et /lens.html", "/zone-intervention", "Deux pages presque identiques, réunies en une"],
        ["/promo-2019.html", "Aucune", "Offre terminée, rien ne la remplace"],
      ],
    },
  },
  "referencement-seo": {
    titre: "Ce qui aide une entreprise locale à remonter sur Google",
    points: [
      { t: "La fiche Google et le site travaillent ensemble", d: "Pour une recherche locale, Google explique qu'il tient compte de trois choses : la pertinence, la distance et la notoriété. La fiche dit où vous êtes et ce que vous faites, le site le détaille. Les deux doivent donner le même nom, la même adresse et le même téléphone.", lien: { href: "https://support.google.com/business/answer/7163406?hl=fr", texte: "Avis de Google : confier sa fiche à un prestataire" } },
      { t: "Une page par service, pas une page par ville", d: "Une page « dépannage de chaudière » qui explique vos délais et votre façon de faire aide un client. Trente pages identiques où seul le nom de la ville change ne l'aident pas, et Google les classe parmi les pratiques abusives. Je crée une page de ville seulement si vous avez quelque chose de précis à y dire." },
      { t: "Les avis", d: "Je vous aide à demander un avis après chaque intervention, avec un lien direct, et à répondre à tous, y compris aux mécontents. Je n'achète pas d'avis et je n'en écris pas : c'est interdit, et vos clients le sentent." },
      { t: "Ce que contient le bilan du mois", d: "Les recherches sur lesquelles votre site s'affiche, celles qui amènent des clics, les pages que Google a ajoutées ou écartées, et le travail prévu le mois suivant. Les chiffres viennent de la Search Console, l'outil gratuit de Google, ouverte à votre nom." },
      { t: "Quand un site ne ressort pas du tout", d: "Je vérifie dans cet ordre : la page est-elle connue de Google, a-t-elle le droit d'être affichée, répond-elle à une recherche que des gens font, et d'autres sites parlent-ils de vous. On corrige le premier point qui bloque avant de passer au suivant." },
    ],
  },
  "geo-referencement-ia": {
    titre: "Comment ChatGPT, Gemini et Perplexity trouvent une entreprise",
    points: [
      { t: "D'où viennent leurs réponses", d: "Un assistant répond avec ce que son modèle a appris et, de plus en plus, avec des pages qu'il va lire au moment de la question. C'est sur ces pages que l'on peut agir : votre site, votre fiche Google, les annuaires et les articles qui parlent de vous." },
      { t: "Vérifier que la porte est ouverte", d: "Certains sites bloquent les robots de recherche des IA sans le savoir. Je contrôle le fichier robots.txt et je m'assure que vos textes se lisent sans attendre l'animation. Vous choisissez à part si vos contenus peuvent servir à entraîner les modèles." },
      { t: "Remplacer les adjectifs par des faits", d: "« Une équipe à votre écoute » ne répond à aucune question. Un métier, une zone, des horaires, un prix de départ et un délai peuvent être repris tels quels. J'écris ces réponses avec vous et je n'invente rien pour combler un blanc." },
      { t: "Le test de chaque mois", d: "Je pose les questions de vos clients à plusieurs assistants, dans une conversation neuve, et je note qui est cité et quelles pages servent de source. Les réponses changent d'une fois à l'autre : c'est la répétition qui montre une tendance." },
      { t: "Pourquoi je ne promets pas une citation", d: "Aucun prestataire ne contrôle ce que répond ChatGPT. Mon travail consiste à rendre vos informations faciles à lire, exactes et identiques partout, puis à corriger ce qui manque." },
    ],
  },
  "google-ads-sea": {
    titre: "Comment garder la main sur votre budget Google Ads",
    points: [
      { t: "Comment vous payez Google", d: "Sur le réseau de recherche, vous payez en général quand quelqu'un clique. Le prix du clic change selon le métier, la ville et les concurrents du moment. Avant de lancer, je regarde l'estimation de Google pour vos recherches, et on décide ensemble si le calcul tient." },
      { t: "Le compte est à vous", d: "La campagne tourne dans un compte Google Ads à votre nom, payé avec votre carte. Vous voyez chaque dépense. Si on arrête de travailler ensemble, vous gardez le compte, son historique et ses réglages." },
      { t: "Les recherches à refuser", d: "Un plombier ne veut pas payer pour « formation plombier » ou « salaire plombier ». Je tiens une liste de mots à exclure et je relis les recherches réelles des visiteurs pour l'allonger. C'est souvent là que se perd une bonne partie d'un budget." },
      { t: "Une page faite pour l'annonce", d: "Envoyer un clic payé vers l'accueil oblige le visiteur à chercher. La page d'arrivée reprend les mots de l'annonce, répond à la question et met le bouton d'appel sous le pouce." },
      { t: "Compter les contacts, avec l'accord du visiteur", d: "Je compte les appels et les demandes, pas seulement les clics. En France, la mesure publicitaire demande l'accord du visiteur : elle se charge après son choix, et une partie des contacts échappe donc au comptage. Je vous le précise dans le bilan." },
      { t: "Quand je vous déconseille la publicité", d: "Si le prix estimé d'un contact dépasse ce qu'un client vous rapporte, ou si vous n'avez pas le temps de répondre au téléphone, mieux vaut attendre. Je vous le dis avant de lancer." },
    ],
  },
  "packs-video-motion-3d": {
    titre: "De votre logo à une vidéo prête à publier",
    points: [
      { t: "Ce qui fait varier le prix d'une vidéo motion design", d: "Le nombre de vidéos, leur durée, les objets à modéliser en 3D et la présence d'une voix ou d'une musique. Un logo animé demande moins de travail qu'un produit recréé en entier. Vous recevez le prix par écrit avant le début." },
      { t: "Une idée par vidéo", d: "Une vidéo courte ne peut pas présenter toute votre entreprise. Chacune porte un seul message : une offre, un produit, une question que vos clients posent souvent. Le sujet se comprend dès la première image." },
      { t: "Lisible sans le son", d: "Beaucoup de gens font défiler leur fil le son coupé. Les mots importants sont donc écrits à l'écran, assez grands pour un téléphone, et placés hors des zones cachées par les boutons de chaque réseau." },
      { t: "Un format par réseau", d: "Je recompose l'image pour le vertical, le carré et le 16:9 au lieu de couper les bords. La même idée peut ainsi servir dans vos stories, sur LinkedIn et sur la page d'accueil de votre site." },
      { t: "Ce que j'attends de vous", d: "Votre logo, si possible en fichier vectoriel, vos couleurs, vos photos de produits et l'offre à mettre en avant. Je n'annonce dans une vidéo que ce que vous pouvez tenir." },
    ],
  },
};
