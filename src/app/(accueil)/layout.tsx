import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./accueil.css";

/** Sans JavaScript : tout est posé à la suite, rien n'est caché, les vidéos ont leurs boutons. */
const sansJs = `
.sc,.of,.de{height:auto!important}.sc-cadre,.of-cadre,.de-cadre{position:static;height:auto;padding-bottom:64px}
.sc-fond,.sc-nuit,.sc-jour,.sc-pleine,.sc-iphone,.sc-barre,.sc-mot,.sc-recherche,.of-vue,.de-fenetre{display:none!important}
.sc-mac{position:static;transform:none;width:auto;aspect-ratio:auto;pointer-events:auto}.sc-mac>.sc-affiche,.sc-mac>.sc-affiche img{position:static;height:auto}.sc-mac>.sc-affiche{display:block;width:min(100%,1080px);margin:0 auto}
.sc-cadre{display:flex;flex-direction:column}.sc-titre{order:-1;position:static;padding:120px 16px 0}.sc-texte,.of h2,.of-listes>div,.of-prix,.de h2,.de li{position:static;translate:none;width:auto;color:inherit;padding:16px clamp(16px,3.4vw,56px);text-align:left}
.sc-gauche{color:#fff}.sc-ecran{visibility:visible;position:static;width:min(100%,1080px);height:auto;margin:0 auto;border-radius:0}.sc-ecran::after{display:none}.sc-site{position:static}.sc-ecran video{position:static;transform:none!important;height:auto;display:block;margin-bottom:24px}
.sc-texte span,.de li span{transform:none!important;clip-path:none!important}.of-listes h3,.of-listes li{clip-path:none;translate:none}`;

export default function AccueilLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="accueil" data-ton="nuit">
      <noscript><style>{sansJs}</style></noscript>
      <Nav />
      <main id="contenu">{children}</main>
      <Footer />
    </div>
  );
}
