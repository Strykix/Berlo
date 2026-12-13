import Link from "next/link";
import { site, services } from "@/lib/site";
import { Logo } from "./Nav";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10" data-orb="0.6,-0.6,0.45,0.2,0.35,1.6">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex items-center gap-2.5 font-medium">
            <Logo />
            {site.name}
          </Link>
          <p className="mt-4 max-w-[340px] text-sm leading-relaxed text-muted">{site.tagline}. Basé dans les {site.region}, à distance en France et aux États-Unis.</p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-xs text-muted">
            <span className="pulse-dot" /> Nouveaux projets ouverts
          </p>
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
        <nav aria-label="Studio">
          <p className="eyebrow mb-4">Studio</p>
          <ul className="space-y-2.5 text-sm text-muted">
            <li><Link href="/#direct" className="hover:text-white">Votre site en direct</Link></li>
            <li><Link href="/#methode" className="hover:text-white">Méthode</Link></li>
            <li><Link href="/#offres" className="hover:text-white">Offres</Link></li>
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
