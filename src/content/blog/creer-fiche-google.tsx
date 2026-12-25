import Link from "next/link";

const Aide = ({ n, children }: { n: number; children: React.ReactNode }) => (
  <a href={`https://support.google.com/business/answer/${n}?hl=fr`} rel="noopener" target="_blank">{children}<span className="sr-only"> (nouvelle fenêtre)</span></a>
);

export default function Texte() {
  return (
    <>
      <p className="bref">La fiche Google est gratuite et se crée sur <a href="https://business.google.com/add" rel="noopener" target="_blank">business.google.com/add<span className="sr-only"> (nouvelle fenêtre)</span></a>. Vous y avez droit si vous rencontrez vos clients, chez vous ou chez eux. Si vous ne recevez personne, votre adresse reste masquée et vous indiquez les communes où vous allez. L&apos;étape à préparer est la validation, car Google peut vous demander une vidéo tournée sur place.</p>

      <h2>Avez-vous droit à une fiche&nbsp;?</h2>
      <p>Google pose une condition&nbsp;: être en contact direct avec ses clients, aux horaires annoncés. Le reste dépend de l&apos;endroit où vous les rencontrez.</p>
      <div className="defile" tabIndex={0} role="region" aria-label="Votre situation, votre droit à une fiche et l'adresse à indiquer">
        <table>
          <thead><tr><th scope="col">Votre situation</th><th scope="col">Une fiche&nbsp;?</th><th scope="col">L&apos;adresse</th></tr></thead>
          <tbody>
            <tr><td>Boutique, atelier ou cabinet avec une enseigne fixe</td><td>Oui</td><td>Affichée</td></tr>
            <tr><td>Artisan ou service à domicile, vous allez chez vos clients</td><td>Oui, une seule pour toute votre zone</td><td>Masquée, avec vos communes</td></tr>
            <tr><td>Vous recevez et vous vous déplacez</td><td>Oui</td><td>Affichée si vous avez une enseigne fixe, avec vos communes</td></tr>
            <tr><td>Bureau dans un espace de coworking</td><td>Oui, si votre nom est affiché, si vous y recevez et si vous y êtes présent aux horaires annoncés</td><td>Affichée</td></tr>
            <tr><td>Société de domiciliation ou boîte postale</td><td>Pas à cette adresse</td><td>Voir plus bas</td></tr>
            <tr><td>Boutique uniquement en ligne</td><td colSpan={2}>Non</td></tr>
            <tr><td>Gîte ou maison de vacances à louer</td><td colSpan={2}>Non, sauf pour l&apos;agence qui gère les locations</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Vous travaillez chez vous, ou votre société est domiciliée</h2>
      <p>Un plombier qui gère son entreprise depuis sa maison donne son adresse à Google, mais ne l&apos;affiche pas. Ses clients voient son nom, son téléphone et les communes où il se déplace. Google demande de masquer l&apos;adresse dès que vous ne recevez personne.</p>
      <p>Vous pouvez indiquer jusqu&apos;à 20&nbsp;zones, par ville ou par code postal. Un rayon en kilomètres n&apos;est plus accepté. Google conseille de rester à moins de deux heures de route.</p>
      <p>Pour une société domiciliée, l&apos;adresse du domiciliataire ne convient pas, sauf si votre équipe y travaille aux heures d&apos;ouverture. Si vous vous déplacez chez vos clients, indiquez l&apos;endroit d&apos;où vous travaillez au quotidien, et masquez-le. Gardez une facture d&apos;électricité, de téléphone ou d&apos;internet au nom de l&apos;entreprise et à cette adresse&nbsp;: c&apos;est le genre de justificatif que Google accepte en cas de litige.</p>

      <h2>Vérifiez d&apos;abord que la fiche n&apos;existe pas</h2>
      <p>Cherchez votre nom et votre commune sur Google Maps. Trois cas se présentent.</p>
      <ul>
        <li>Rien ne sort&nbsp;: vous pouvez créer la fiche.</li>
        <li>Une fiche existe et propose «&nbsp;Revendiquer cet établissement&nbsp;»&nbsp;: revendiquez-la, avec ses photos et ses avis, au lieu d&apos;en ouvrir une deuxième.</li>
        <li>Quelqu&apos;un d&apos;autre la gère, par exemple un ancien prestataire&nbsp;: passez par business.google.com/add, choisissez votre entreprise, puis «&nbsp;Demander l&apos;accès&nbsp;». Il a trois jours pour répondre. Sans réponse, Google vous laisse parfois la revendiquer. Si vous n&apos;avez pas de local, la demande passe par <Aide n={4566671}>l&apos;assistance de Google</Aide>.</li>
      </ul>

      <h2>Ce qu&apos;il faut écrire dans chaque case</h2>
      <p>Ouvrez la fiche avec un compte Google à vous, pas avec celui de votre neveu ou de votre prestataire. C&apos;est ce compte qui en sera propriétaire.</p>
      <div className="defile" tabIndex={0} role="region" aria-label="Ce qu'il faut écrire dans chaque case, et ce qu'il faut éviter">
        <table>
          <thead><tr><th scope="col">La case</th><th scope="col">Ce que vous écrivez</th><th scope="col">Ce qui pose problème</th></tr></thead>
          <tbody>
            <tr><td>Nom</td><td>Martin Toiture, comme sur vos factures</td><td>Martin Toiture couvreur Douai pas cher</td></tr>
            <tr><td>Catégorie</td><td>Ce que vous êtes&nbsp;: couvreur</td><td>Une catégorie pour chaque prestation</td></tr>
            <tr><td>Téléphone</td><td>Un numéro auquel vous répondez</td><td>Un numéro surtaxé</td></tr>
            <tr><td>Horaires</td><td>Les heures où l&apos;on peut vous joindre ou venir</td><td>24&nbsp;h/24 si personne ne décroche la nuit</td></tr>
            <tr><td>Description</td><td>Votre métier, depuis quand, pour qui, en 750&nbsp;caractères au plus</td><td>Un lien, un prix ou une promotion</td></tr>
          </tbody>
        </table>
      </div>
      <p>Martin Toiture est un exemple inventé. Le nom gonflé avec des mots-clés mérite votre attention&nbsp;: Google écrit qu&apos;il peut entraîner la suspension de la fiche.</p>

      <h2>La vidéo de validation, préparée avant de filmer</h2>
      <p>C&apos;est Google qui choisit la méthode&nbsp;: un code par téléphone, SMS, e-mail ou courrier, un appel vidéo, ou une vidéo que vous filmez. Quand il propose cette dernière, il la recommande. Elle se tourne en direct depuis votre téléphone, en une seule prise d&apos;au moins 30&nbsp;secondes. Une vidéo déjà enregistrée ne passe pas.</p>
      <div className="defile" tabIndex={0} role="region" aria-label="Les trois preuves à filmer, selon que vous avez un local ou non">
        <table>
          <thead><tr><th scope="col">Ce que Google veut voir</th><th scope="col">Sans local</th><th scope="col">Avec un local</th></tr></thead>
          <tbody>
            <tr><td>L&apos;endroit</td><td>La plaque de votre rue, un repère du quartier</td><td>La rue, le numéro, les commerces voisins</td></tr>
            <tr><td>L&apos;activité</td><td>Vos outils, votre matériel, un vêtement à votre nom</td><td>L&apos;enseigne, avec le même nom que sur la fiche</td></tr>
            <tr><td>Que c&apos;est bien vous</td><td>Vous ouvrez la camionnette à votre nom, ou vous montrez une facture</td><td>Vous ouvrez la caisse, la réserve ou la cuisine</td></tr>
          </tbody>
        </table>
      </div>
      <p>Pour un couvreur installé chez lui, cela donne une promenade d&apos;une minute. Il filme la plaque de la rue, marche jusqu&apos;à la camionnette, l&apos;ouvre avec sa clé, montre les échelles et les crochets, puis finit sur une facture à son en-tête. Il cache avant de filmer le nom du client et ses coordonnées bancaires, et ne filme le visage de personne d&apos;autre.</p>
      <p>Google répond en général sous cinq jours ouvrés. Si vous recevez un code, ne le donnez à personne&nbsp;: Google ne vous le demandera jamais, au téléphone non plus.</p>

      <h2>La vidéo est refusée, ou la fiche suspendue</h2>
      <p>Après un refus, touchez «&nbsp;Examiner les problèmes&nbsp;» sur votre fiche. Google y donne ses raisons, par exemple un nom illisible sur la vitrine ou un quartier impossible à reconnaître. Filmez de nouveau l&apos;ensemble, pas seulement la partie manquante.</p>
      <p>Une suspension demande plus de soin, car vous ne pouvez faire appel qu&apos;une fois.</p>
      <ol>
        <li>Ne créez pas une deuxième fiche, Google l&apos;interdit.</li>
        <li>Relisez la vôtre et corrigez&nbsp;: un nom avec des mots-clés, l&apos;adresse d&apos;une société de domiciliation, une adresse affichée alors que vous ne recevez personne.</li>
        <li>Rassemblez vos justificatifs&nbsp;: immatriculation, attestation fiscale, facture d&apos;électricité ou de téléphone. Le nom et l&apos;adresse doivent être ceux de la fiche.</li>
        <li>Faites appel depuis <Aide n={4569145}>l&apos;outil de Google</Aide>, qui affiche aussi le motif de la décision. Expliquez ce que vous avez corrigé et joignez tout du premier coup.</li>
      </ol>
      <p>Si l&apos;appel est refusé, vous pouvez encore demander un nouvel examen, avec d&apos;autres pièces.</p>

      <h2>Si quelqu&apos;un vous propose de s&apos;en occuper</h2>
      <p>Vous pouvez confier votre fiche à un prestataire, et c&apos;est un travail que je fais. Google fixe des règles à ceux qui s&apos;en chargent, moi compris.</p>
      <ul>
        <li>Vous restez propriétaire de la fiche. Le prestataire est ajouté comme administrateur, sans votre mot de passe.</li>
        <li>Il vous écrit que la fiche est gratuite et que vous payez son travail, avant de commencer.</li>
        <li>Si vous arrêtez, il vous rend la main sous sept jours ouvrés.</li>
        <li>Il ne garantit aucune place et ne se fait pas passer pour Google.</li>
      </ul>
      <p>Google a rédigé <Aide n={7163406}>des conseils pour travailler avec un prestataire</Aide>. Lisez-les avant de signer, avec moi comme avec un autre.</p>

      <h2>Une fois la fiche validée</h2>
      <p>Ajoutez des photos nettes de votre travail, sans filtre, puis demandez un avis après chaque chantier. Une fiche validée ne garantit pas de sortir en premier&nbsp;: la distance, les avis et votre site comptent aussi. J&apos;explique la suite dans <Link href="/blog/etre-visible-sur-google">Comment être visible sur Google</Link>.</p>
      <p>Avant d&apos;ouvrir l&apos;ordinateur, posez sur la table une facture récente, la liste de vos communes et votre téléphone chargé. Vous aurez de quoi remplir la fiche et tourner la vidéo.</p>
    </>
  );
}
