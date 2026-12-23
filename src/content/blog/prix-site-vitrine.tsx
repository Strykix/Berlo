import Link from "next/link";
import { prices } from "@/lib/site";

const euros = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, "\u00a0") + "\u00a0€";
const MARGE = 400; // exemple de calcul, annoncé comme tel dans le texte
const clients = Math.ceil(prices.site / MARGE);

export default function Texte() {
  return (
    <>
      <p className="bref">Chez moi, un site vitrine démarre à {euros(prices.site)}, et le suivi du référencement à {euros(prices.seoPerMonth)} par mois. Voici d&apos;où viennent ces montants, et comment comparer deux devis qui ne se ressemblent pas.</p>

      <h2>Ce que contient le prix</h2>
      <p>Un site vitrine réunit quatre métiers dans une facture : une personne qui écrit, une qui dessine, une qui code et une qui vous rend visible sur Google. Quand un devis est très bas, l&apos;un des quatre manque, ou bien c&apos;est vous qui vous en chargez.</p>
      <p>Ce n&apos;est pas forcément un mauvais calcul. Si vous aimez écrire et que vous avez de belles photos, vous enlevez du travail à votre prestataire. Il faut juste le savoir avant de signer.</p>

      <h2>Ce qui fait monter le devis</h2>
      <div className="defile" tabIndex={0} role="region" aria-label="Ce qui fait varier le prix d'un site">
        <table>
          <tbody>
            <tr><th scope="row">Les pages</th><td>Chaque service mérite la sienne, écrite et mise en page. Quinze pages demandent bien plus de travail que cinq.</td></tr>
            <tr><th scope="row">Les textes</th><td>Fournis par vous, ou rédigés après un entretien.</td></tr>
            <tr><th scope="row">Les images</th><td>Vos photos telles quelles, vos photos retouchées, ou des objets créés en 3D.</td></tr>
            <tr><th scope="row">L&apos;animation</th><td>Une page fixe, ou une mise en scène qui suit le défilement et qu&apos;il faut régler pour chaque taille d&apos;écran.</td></tr>
            <tr><th scope="row">Les fonctions</th><td>Prise de rendez-vous, paiement, espace client, plusieurs langues.</td></tr>
            <tr><th scope="row">Google</th><td>Les bases posées pendant la construction, ou un travail suivi chaque mois.</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Les frais qui reviennent chaque année</h2>
      <p>Le devis n&apos;est que la première dépense. Trois autres reviennent ensuite. Demandez toujours le prix de renouvellement, car celui de la première année est souvent réduit.</p>
      <ul>
        <li><strong>Le nom de domaine</strong> est votre adresse sur internet. Il doit être enregistré à votre nom et avec votre e-mail, même si quelqu&apos;un d&apos;autre s&apos;occupe du site.</li>
        <li><strong>L&apos;hébergement</strong> est l&apos;ordinateur qui garde votre site allumé jour et nuit.</li>
        <li><strong>L&apos;entretien</strong> regroupe les mises à jour, les corrections et les nouvelles pages. Faites écrire ce qui est compris et ce qui est facturé en plus.</li>
      </ul>
      <p>Regardez de près les sites « offerts » contre un abonnement de plusieurs années. Faites le total des mensualités, puis demandez à qui appartient le site le jour où vous arrêtez de payer.</p>

      <h2>Combien de clients pour le rembourser</h2>
      <p>Avant de comparer deux prix, calculez ce que le site doit vous ramener. Voici un exemple, avec une marge que j&apos;ai choisie pour montrer le calcul : un artisan garde {euros(MARGE)} sur une intervention moyenne. Un site à {euros(prices.site)} est remboursé au {clients}<sup>e</sup> client. Refaites-le avec votre propre marge.</p>
      <p>Si le résultat dépasse le nombre de clients que vous pouvez espérer en un an, commencez plus petit ou attendez. Je préfère vous le dire pendant l&apos;appel.</p>

      <h2>Sept questions à poser avant de signer</h2>
      <ol>
        <li>Le nom de domaine sera-t-il à mon nom ?</li>
        <li>Qui écrit les textes, et combien de corrections sont comprises ?</li>
        <li>Puis-je ouvrir maintenant, sur mon téléphone, un site que vous avez fait ?</li>
        <li>Que devient mon site si j&apos;arrête de travailler avec vous ?</li>
        <li>Combien vais-je payer la deuxième année, au total ?</li>
        <li>Qu&apos;avez-vous prévu pour que Google comprenne mes pages ?</li>
        <li>À quelle date le site sera-t-il en ligne, et de quoi dépend cette date ?</li>
      </ol>

      <h2>Ce qui est obligatoire, même sur le site le moins cher</h2>
      <p>Pour un entrepreneur individuel, les mentions légales donnent le nom suivi de « EI », l&apos;adresse, un e-mail, un téléphone, l&apos;immatriculation, le numéro de TVA s&apos;il existe, ainsi que le nom, l&apos;adresse et le téléphone de l&apos;hébergeur. Un formulaire de contact oblige aussi à expliquer ce que vous faites des données reçues, et la vente en ligne demande des conditions générales de vente. La liste complète est sur le site <a href="https://entreprendre.service-public.gouv.fr/vosdroits/F37351" rel="noopener" target="_blank">Service-Public Entreprendre</a>.</p>

      <h2>Comment je fixe mon prix</h2>
      <p>On commence par un appel de 20 minutes. Vous me racontez votre métier, je vous dis combien de pages il vous faut et ce qui peut attendre. Vous recevez ensuite un montant écrit. Si vous ajoutez quelque chose en route, je vous donne le nouveau prix avant de m&apos;y mettre.</p>
      <p>Le contenu dépend beaucoup de votre activité : un <Link href="/sites/artisan">artisan</Link> a besoin de montrer ses chantiers, un <Link href="/sites/prestataire-de-services">prestataire de services</Link> d&apos;expliquer sa méthode, une <Link href="/sites/e-commerce">boutique en ligne</Link> d&apos;encaisser et de livrer.</p>
    </>
  );
}
