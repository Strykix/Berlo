import Link from "next/link";

export default function Texte() {
  return (
    <>
      <p className="bref">Commencez par la fiche Google de votre entreprise&nbsp;: elle est gratuite, et c&apos;est elle qui vous place sur la carte. Viennent ensuite les avis, puis un site avec une page par service. Personne ne peut vous vendre la première place, mais vous pouvez retirer un à un les obstacles qui vous cachent.</p>

      <h2>Où en êtes-vous&nbsp;? Trois recherches à faire</h2>
      <p>Prenez votre téléphone et faites ces trois recherches avant de dépenser quoi que ce soit.</p>
      <ol>
        <li>Le nom de votre entreprise et votre ville. Vous devez voir votre fiche, avec le bon téléphone et les bons horaires.</li>
        <li>Votre métier et votre ville, comme le ferait un client&nbsp;: «&nbsp;couvreur Douai&nbsp;». Google tient compte de la distance, donc un client à l&apos;autre bout de la ville ne voit pas forcément la même liste que vous.</li>
        <li><code>site:votre-site.fr</code>, avec votre adresse à la place. Google affiche les pages de votre site qu&apos;il connaît. La liste n&apos;est pas toujours complète. Si elle est vide, Google ne connaît pas encore votre site, ou quelque chose l&apos;empêche de le lire.</li>
      </ol>
      <div className="defile" tabIndex={0} role="region" aria-label="Ce que vous voyez sur Google et par où commencer">
        <table>
          <thead><tr><th scope="col">Ce que vous voyez</th><th scope="col">Par où commencer</th></tr></thead>
          <tbody>
            <tr><td>Rien quand vous tapez votre nom</td><td>Créer votre fiche Google</td></tr>
            <tr><td>Une fiche que vous n&apos;avez pas créée, ou des horaires faux</td><td>La revendiquer, puis la corriger</td></tr>
            <tr><td>Votre nom sort, votre métier non</td><td>Compléter la fiche, demander des avis, écrire une page par service</td></tr>
            <tr><td>Aucune page avec <code>site:</code></td><td>Ouvrir la Search Console et chercher ce qui bloque</td></tr>
          </tbody>
        </table>
      </div>

      <h2>La fiche Google, avant tout le reste</h2>
      <p>Google l&apos;appelle «&nbsp;fiche d&apos;établissement&nbsp;». Elle est gratuite et s&apos;affiche dans la recherche comme sur Maps. Vous y avez droit si vous recevez des clients ou si vous vous déplacez chez eux.</p>
      <ol>
        <li>Cherchez d&apos;abord si elle existe. Une fiche a pu être créée sans vous&nbsp;: revendiquez-la au lieu d&apos;en ouvrir une deuxième, car Google n&apos;en accepte qu&apos;une par établissement.</li>
        <li>Si vous ne trouvez rien, ajoutez votre entreprise sur <a href="https://business.google.com/add" rel="noopener" target="_blank">business.google.com/add<span className="sr-only"> (nouvelle fenêtre)</span></a>.</li>
        <li>Écrivez votre nom comme sur votre devanture et vos factures. Par exemple, «&nbsp;Martin Toiture&nbsp;» passe, mais «&nbsp;Martin Toiture couvreur pas cher Douai&nbsp;» peut faire suspendre la fiche.</li>
        <li>Si vous travaillez chez vos clients sans les recevoir, masquez votre adresse et indiquez les communes où vous intervenez.</li>
        <li>Validez la fiche. C&apos;est Google qui choisit la méthode&nbsp;: une vidéo, un appel, un SMS, un e-mail ou un courrier. L&apos;examen prend jusqu&apos;à cinq jours ouvrés, parfois plus.</li>
        <li>Remplissez tout&nbsp;: catégorie, horaires, services, photos de votre travail. Google écrit que les fiches complètes et exactes ont plus de chances d&apos;apparaître.</li>
      </ol>
      <p>Un piège fréquent quand on démarre&nbsp;: l&apos;adresse d&apos;un bureau virtuel, loué à une société de domiciliation, ne donne pas droit à une fiche. J&apos;ai détaillé ce cas, le travail à domicile et la vidéo de validation dans <Link href="/blog/creer-fiche-google">Créer une fiche Google</Link>.</p>

      <h2>Les avis, demandés au bon moment</h2>
      <p>Pour classer les fiches, Google cite trois critères&nbsp;: la pertinence, la distance et la notoriété. Vous ne déplacerez pas votre atelier, mais vous pouvez agir sur les avis. Google le dit clairement&nbsp;: plus vous en recevez, et plus ils sont bons, plus votre fiche monte.</p>
      <p>Votre fiche vous donne un lien et un QR code à envoyer. Le bon moment, c&apos;est juste après le travail, quand le client est content et qu&apos;il a son téléphone en main. Répondez ensuite à chaque avis, y compris au client mécontent&nbsp;: les suivants liront votre réponse.</p>
      <p>Offrir une remise ou un cadeau contre un avis est interdit par Google, tout comme les faux avis.</p>

      <h2>Votre site, avec une page par service</h2>
      <p>La fiche donne votre nom, votre téléphone et vos horaires. Votre site répond aux questions suivantes&nbsp;: est-ce que vous faites ce travail, comment, en combien de temps et à partir de quel prix.</p>
      <p>Un couvreur qui répare des fuites, pose des fenêtres de toit et nettoie des toitures répond à trois recherches différentes. S&apos;il résume tout dans une page «&nbsp;Nos services&nbsp;», il répond mal aux trois.</p>
      <div className="defile" tabIndex={0} role="region" aria-label="Ce que tape le client et la page qui lui répond">
        <table>
          <thead><tr><th scope="col">Ce que tape le client</th><th scope="col">La page qui lui répond</th></tr></thead>
          <tbody>
            <tr><td>fuite toiture douai</td><td>Réparation de fuite&nbsp;: délai, communes couvertes, photos de chantiers</td></tr>
            <tr><td>prix pose fenêtre de toit</td><td>Pose de fenêtre de toit&nbsp;: ce qui est compris, votre prix de départ</td></tr>
            <tr><td>enlever mousse toiture</td><td>Nettoyage de toiture&nbsp;: votre méthode, la durée, la bonne saison</td></tr>
          </tbody>
        </table>
      </div>
      <p>Ces recherches sont des exemples. Les vôtres, vos clients vous les donnent&nbsp;: pendant une semaine, notez les mots qu&apos;ils emploient au téléphone. Ils disent «&nbsp;j&apos;ai de l&apos;eau qui rentre&nbsp;», pas «&nbsp;réfection d&apos;étanchéité&nbsp;».</p>
      <p>Ne copiez pas la même page pour trente communes en changeant le nom de la ville. Google range ce procédé parmi les pratiques abusives. J&apos;explique ce que je fais à la place sur ma page <Link href="/services/referencement-seo">référencement local</Link>.</p>

      <h2>Prévenir Google que vos pages existent</h2>
      <p>Google découvre surtout les pages en suivant des liens. Mettez l&apos;adresse de votre site sur votre fiche et vos réseaux, puis demandez à un fournisseur, à une association ou à un client satisfait d&apos;en parler sur le sien.</p>
      <p>Ouvrez aussi la <a href="https://search.google.com/search-console/about?hl=fr" rel="noopener" target="_blank">Search Console<span className="sr-only"> (nouvelle fenêtre)</span></a>, l&apos;outil gratuit de Google. Vous y voyez les pages retenues, celles qui sont écartées, et les recherches qui vous amènent des visiteurs. Vous pouvez y demander l&apos;examen d&apos;une page, une seule fois&nbsp;: recommencer n&apos;accélère rien.</p>
      <p>Il faut de la patience, même quand tout est en ordre. Le 24 décembre 2026, Google avait retenu 18 des 20 pages de berlo.fr. Les deux dernières attendaient encore, alors que son propre test les jugeait bonnes.</p>

      <h2>Ce qui est gratuit et ce qui se paie</h2>
      <div className="defile" tabIndex={0} role="region" aria-label="Ce qui est gratuit et ce qui se paie">
        <table>
          <thead><tr><th scope="col">Moyen</th><th scope="col">Ce que vous payez à Google</th><th scope="col">Ce que ça vous demande</th></tr></thead>
          <tbody>
            <tr><td>Fiche Google et avis</td><td>Rien</td><td>Un peu de temps chaque semaine</td></tr>
            <tr><td>Search Console</td><td>Rien</td><td>La brancher, puis la regarder une fois par mois</td></tr>
            <tr><td>Votre site</td><td>Rien</td><td>Le construire et le tenir à jour. J&apos;ai détaillé <Link href="/blog/prix-site-vitrine">ce qui fait varier son prix</Link></td></tr>
            <tr><td>Google Ads</td><td>En général, chaque clic</td><td>Un budget, et quelqu&apos;un qui surveille. L&apos;annonce disparaît quand vous arrêtez de payer</td></tr>
          </tbody>
        </table>
      </div>
      <p>Faire de la publicité ne fait pas monter votre site dans les résultats gratuits&nbsp;: Google l&apos;écrit lui-même. La <Link href="/services/google-ads-sea">publicité</Link> sert à être vu tout de suite, pendant que le reste se construit.</p>

      <h2>Combien de temps ça prend</h2>
      <p>D&apos;après Google, certains changements se voient en quelques heures et d&apos;autres en plusieurs mois. Il conseille d&apos;attendre quelques semaines avant de juger. Notez donc aujourd&apos;hui le résultat de vos trois recherches, et refaites-les chaque mois au même endroit.</p>

      <h2>Ce que personne ne peut vous vendre</h2>
      <p>«&nbsp;Première page garantie&nbsp;», «&nbsp;partenaire privilégié de Google&nbsp;»&nbsp;: raccrochez. Google écrit qu&apos;aucune place ne s&apos;obtient sur demande ni contre paiement, et il conseille de changer de prestataire si on vous garantit la première. Je ne la promets pas non plus.</p>
      <p>Si vous n&apos;avez qu&apos;une heure cette semaine, faites les trois recherches, revendiquez votre fiche et envoyez le lien d&apos;avis à vos trois derniers clients.</p>
    </>
  );
}
