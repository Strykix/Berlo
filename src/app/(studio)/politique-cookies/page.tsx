import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { LegalPage, LegalSection, legalLink } from "@/components/LegalPage";

export const metadata: Metadata = pageMetadata({
  title: "Politique cookies",
  description: `Le site ${site.name} ne dépose aucun cookie de mesure d'audience ni de publicité : pas de bandeau, rien à accepter.`,
  path: "/politique-cookies",
});

export default function PolitiqueCookies() {
  return (
    <LegalPage title="Politique cookies">
      <LegalSection title="Un cookie, c'est quoi">
        <p>
          Un cookie (ou traceur) est un petit fichier ou une information enregistrée dans votre navigateur par un site, pour vous reconnaître ou suivre votre navigation.
        </p>
      </LegalSection>
      <LegalSection title="Ce que fait ce site">
        <p>
          Ce site ne dépose aucun cookie soumis à consentement : ni mesure d&apos;audience, ni publicité. Il n&apos;intègre aucun bouton de réseau social, aucune vidéo ni aucune carte, et rien n&apos;est enregistré dans votre navigateur. Les polices de caractères sont servies directement par le site, sans appel à un service extérieur.
        </p>
        <p className="mt-3">
          En cas d&apos;attaque, l&apos;hébergeur peut déposer temporairement un cookie technique de sécurité, strictement nécessaire et donc exempté de consentement.
        </p>
      </LegalSection>
      <LegalSection title="Pourquoi il n'y a pas de bandeau">
        <p>
          Rien ne l&apos;exige aujourd&apos;hui : aucun traceur soumis à consentement n&apos;est utilisé. Si un outil de mesure d&apos;audience ou de publicité est ajouté un jour, cette page sera mise à jour et votre accord vous sera demandé avant tout dépôt.
        </p>
      </LegalSection>
      <LegalSection title="Liens vers d'autres sites">
        <p>
          Si vous quittez ce site par un lien vers un autre site, c&apos;est la politique du site visité qui s&apos;applique.
        </p>
      </LegalSection>
      <LegalSection title="Régler votre navigateur">
        <p>
          Vous pouvez à tout moment consulter et supprimer les cookies depuis les réglages de votre navigateur. Pour vos données personnelles, voir la{" "}
          <Link className={legalLink} href="/politique-de-confidentialite">politique de confidentialité</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
