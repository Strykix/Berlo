import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Orb from "@/components/Orb";
import { services } from "@/lib/site";

export const metadata: Metadata = { title: "Page introuvable" };

/** Page 404 : même habillage que le site, en français, avec des liens pour repartir. */
export default function NotFound() {
  return (
    <>
      <Orb />
      <Nav />
      <main id="contenu">
        <section className="pb-24 pt-36">
          <div className="wrap max-w-[760px]">
            <p className="eyebrow mb-4">Erreur 404</p>
            <h1 className="text-4xl font-semibold tracking-tight">Cette page n&apos;existe pas.</h1>
            <p className="mt-6 leading-relaxed text-muted">
              L&apos;adresse est peut-être mal saisie, ou la page a été déplacée. Voici où repartir :
            </p>
            <ul className="mt-6 space-y-2.5 text-muted">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/" className="btn btn-primary mt-10">
              Retour à l&apos;accueil
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
