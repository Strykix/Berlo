import Link from "next/link";
import { legal, site, services } from "@/lib/site";
import { articles } from "@/lib/blog";
import { metiers } from "@/lib/metiers";
import { Logo } from "./Nav";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10" data-orb="0.6,-0.6,0.45,0.2,0.35,1.6">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr_.8fr]">
        <div>
          <Link href="/" className="flex items-center gap-2.5 font-medium">
            <Logo />
            {site.name}
          </Link>
          <p className="mt-4 max-w-[340px] text-sm leading-relaxed text-muted">{site.tagline}. Basé à {legal.postal.locality}, près de Douai, à distance en France et aux États-Unis.</p>
          <address className="mt-4 text-sm not-italic leading-relaxed text-muted">
            {legal.person} EI
            <br />
            {legal.postal.street}, {legal.postal.postalCode} {legal.postal.locality}
            <br />
            <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="hover:text-white">{site.contact.phoneDisplay}</a>
            <br />
            <a href={`mailto:${site.contact.email}`} className="hover:text-white">{site.contact.email}</a>
          </address>
          <p className="mt-4 text-sm text-muted">Premier appel de 20 minutes, sans engagement.</p>
        </div>
        <nav aria-label="Services">
          <p className="eyebrow mb-4">Services</p>
          <ul className="space-y-2.5 text-sm text-muted">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Sites par métier">
          <p className="eyebrow mb-4">Métiers</p>
          <ul className="space-y-2.5 text-sm text-muted">
            {metiers.map((m) => (
              <li key={m.slug}><Link href={`/sites/${m.slug}`} className="hover:text-white">{m.lien}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Blog">
          <p className="eyebrow mb-4">Blog</p>
          <ul className="space-y-2.5 text-sm text-muted">
            {articles.map((a) => (
              <li key={a.slug}><Link href={`/blog/${a.slug}`} className="hover:text-white">{a.titre}</Link></li>
            ))}
            <li><Link href="/blog" className="hover:text-white">Tous les articles</Link></li>
          </ul>
        </nav>
        <nav aria-label="Studio">
          <p className="eyebrow mb-4">Studio</p>
          <ul className="space-y-2.5 text-sm text-muted">
            <li><Link href="/loic-berger" className="hover:text-white">À propos</Link></li>
            <li><Link href="/creation-site-internet-douai" className="hover:text-white">Site internet à Douai</Link></li>
            <li><Link href="/#methode" className="hover:text-white">Méthode</Link></li>
            <li><Link href="/#offres" className="hover:text-white">Offre</Link></li>
            <li><Link href="/#faq" className="hover:text-white">Questions fréquentes</Link></li>
            <li><Link href="/#contact" className="hover:text-white">Contact</Link></li>
            <li>
              <a href={site.profiles.linkedin} className="hover:text-white" target="_blank" rel="noopener me">
                LinkedIn<span className="sr-only"> (nouvelle fenêtre)</span>
              </a>
            </li>
            <li><Link href="/mentions-legales" className="hover:text-white">Mentions légales</Link></li>
            <li><Link href="/politique-de-confidentialite" className="hover:text-white">Confidentialité</Link></li>
            <li><Link href="/politique-cookies" className="hover:text-white">Cookies</Link></li>
          </ul>
        </nav>
      </div>
      <div className="wrap flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-dim sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {site.name} · {site.founder}</p>
        <p className="font-mono">Conçu et codé à la main, en 3D, dans votre navigateur.</p>
      </div>
    </footer>
  );
}
