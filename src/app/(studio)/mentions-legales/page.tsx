import type { Metadata } from "next";
import Link from "next/link";
import { site, legal } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { LegalPage, LegalSection, legalLink } from "@/components/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Mentions légales",
  description: `Mentions légales du site ${site.name} : éditeur, directeur de la publication, hébergeur, propriété intellectuelle.`,
  path: "/mentions-legales",
});

export default function MentionsLegales() {
  return (
    <LegalPage title="Mentions légales">
      <LegalSection title="Éditeur du site">
        <p>
          {site.name} est le nom commercial de {legal.person}, {legal.status}.
          <br />
          Adresse : {legal.address}
          <br />
          Téléphone : <a className={legalLink} href={`tel:${site.contact.phone.replace(/\s/g, "")}`}>{site.contact.phoneDisplay}</a>
          <br />
          E-mail : <a className={legalLink} href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
          <br />
          SIREN : {legal.siren} · SIRET du siège : {legal.siret}
          <br />
          Immatriculation : {legal.registration}
          <br />
          N° de TVA intracommunautaire : {legal.vatNumber} · {legal.vatNote}
          <br />
          Activité : {legal.activity}.
        </p>
        <p className="mt-3">Les prestations de {site.name} s&apos;adressent exclusivement aux professionnels (entreprises et indépendants).</p>
      </LegalSection>
      <LegalSection title="Directeur de la publication">
        <p>{legal.person}</p>
      </LegalSection>
      <LegalSection title="Hébergement">
        <p>
          {legal.host.name}, {legal.host.address}. Téléphone : {legal.host.phone}. Contact : {legal.host.contact}. Site : {legal.host.url.replace("https://", "")}.
        </p>
      </LegalSection>
      <LegalSection title="Propriété intellectuelle et crédits">
        <p>
          Les textes, le design, les animations et le code de ce site sont la propriété de {legal.person}, sauf mention contraire. Toute reproduction sans autorisation est interdite.
        </p>
        <p className="mt-3">
          Polices Geist et Geist Mono, Fraunces et Instrument Serif : licence SIL Open Font License 1.1. Bibliothèques three.js, Lenis, React et Next.js : licence MIT. Les entreprises présentées dans les démos sont fictives.
        </p>
      </LegalSection>
      <LegalSection title="Données personnelles">
        <p>
          Les informations envoyées par le formulaire de contact servent uniquement à répondre à votre demande et à suivre nos échanges. Le détail de leur utilisation et vos droits sont décrits dans la{" "}
          <Link className={legalLink} href="/politique-de-confidentialite">politique de confidentialité</Link>.
        </p>
      </LegalSection>
      <LegalSection title="Cookies">
        <p>
          Ce site ne dépose aucun cookie soumis à consentement : ni mesure d&apos;audience, ni publicité. Détails dans la{" "}
          <Link className={legalLink} href="/politique-cookies">politique cookies</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
