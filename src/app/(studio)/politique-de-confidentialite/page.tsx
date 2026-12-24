import type { Metadata } from "next";
import Link from "next/link";
import { site, legal } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { LegalPage, LegalSection, legalLink } from "@/components/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Politique de confidentialité",
  description: `Comment ${site.name} utilise les informations envoyées par le formulaire de contact, combien de temps elles sont gardées et comment exercer vos droits.`,
  path: "/politique-de-confidentialite",
});

export default function PolitiqueConfidentialite() {
  const mail = (
    <a className={legalLink} href={`mailto:${site.contact.email}`}>
      {site.contact.email}
    </a>
  );
  return (
    <LegalPage title="Politique de confidentialité">
      <LegalSection title="Qui est responsable de vos données">
        <p>
          {legal.person}, {legal.status}, sous le nom commercial {site.name}, {legal.address}. Pour toute question sur vos données : {mail}.
        </p>
      </LegalSection>

      <LegalSection title="Quelles données, et d'où elles viennent">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Le formulaire de contact : votre prénom et un moyen de vous recontacter (téléphone ou e-mail), obligatoires ; votre activité et votre ville, facultatives. Sans prénom ni moyen de contact, il est impossible de vous répondre.
          </li>
          <li>
            Si vous arrivez par une de nos publicités : le nom de la campagne, par exemple « sites-internet », lu dans l&apos;adresse de la page et joint à votre demande. Il est le même pour toutes les personnes qui voient cette publicité, ne vous identifie pas et n&apos;est pas enregistré dans votre navigateur.
          </li>
          <li>Les échanges qui suivent votre demande, par e-mail, téléphone ou visio.</li>
          <li>
            Des données techniques de connexion (adresse IP, navigateur, page demandée), traitées par l&apos;hébergeur pour faire fonctionner et protéger le site.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Pourquoi, et sur quelle base">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Répondre à votre demande et préparer une proposition : mesures précontractuelles prises à votre demande (article 6.1.b du RGPD).
          </li>
          <li>
            Suivre nos échanges dans un fichier clients et prospects : intérêt légitime à gérer la relation commerciale (article 6.1.f du RGPD).
          </li>
          <li>Réaliser une prestation et la facturer, si nous travaillons ensemble : contrat et obligations légales comptables.</li>
          <li>Savoir quelles publicités amènent des demandes : intérêt légitime à mesurer l&apos;utilité de nos dépenses.</li>
          <li>Sécurité et bon fonctionnement du site : intérêt légitime.</li>
        </ul>
        <p className="mt-3">
          Vos informations ne sont ni revendues, ni cédées, ni utilisées pour de la prospection. Aucune décision automatisée ni aucun profilage n&apos;est fait à partir de vos données.
        </p>
      </LegalSection>

      <LegalSection title="Qui y a accès">
        <p>
          {legal.person}, et le cas échéant son comptable pour la facturation. Les prestataires techniques suivants interviennent, chacun pour sa seule mission :
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>
            {legal.host.name} ({legal.host.address}) : hébergement du site et exécution du formulaire.
          </li>
          <li>
            {legal.mailer.name}, {legal.mailer.country} : acheminement de l&apos;e-mail qui transmet votre demande.
          </li>
          <li>Hébergement de la boîte de réception {site.contact.email} : {legal.mailbox}.</li>
          <li>Fichier clients : {legal.crm}.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Transferts hors de l'Union européenne">
        <p>
          Vercel, Resend et ImprovMX sont des sociétés américaines, et Gmail appartient au groupe Google : vos données peuvent être transférées aux États-Unis. Ces transferts sont encadrés par les clauses contractuelles types de la Commission européenne et, lorsque le prestataire y est inscrit, par le cadre de protection des données UE–États-Unis (Data Privacy Framework).
        </p>
      </LegalSection>

      <LegalSection title="Combien de temps">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Demandes de contact et échanges sans suite : au plus {legal.retention}, puis suppression.</li>
          <li>Clients : pendant la relation commerciale, puis au plus {legal.retention}.</li>
          <li>Factures et pièces comptables : 10 ans, comme l&apos;exige la loi.</li>
          <li>
            Journaux techniques de l&apos;hébergeur et de l&apos;outil d&apos;envoi : durées propres à chaque prestataire, indiquées dans leur politique de confidentialité.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Vos droits">
        <p>
          Vous pouvez demander l&apos;accès à vos données, leur rectification, leur effacement, la limitation de leur traitement, vous opposer à leur traitement, demander leur portabilité et définir des directives sur leur sort après votre décès. Écrivez à {mail} : réponse sous un mois au plus. Une pièce d&apos;identité ne vous sera demandée qu&apos;en cas de doute raisonnable sur votre identité.
        </p>
        <p className="mt-3">
          Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL (cnil.fr).
        </p>
      </LegalSection>

      <LegalSection title="Sécurité">
        <p>
          Le site est servi uniquement en connexion chiffrée (HTTPS). Il ne stocke aucune donnée de formulaire : votre demande est transmise par e-mail, puis conservée dans le fichier clients de {legal.person}, dont l&apos;accès lui est réservé.
        </p>
      </LegalSection>

      <LegalSection title="Cookies">
        <p>
          Ce site ne dépose aucun cookie soumis à consentement : ni mesure d&apos;audience, ni publicité. Voir la{" "}
          <Link className={legalLink} href="/politique-cookies">politique cookies</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
