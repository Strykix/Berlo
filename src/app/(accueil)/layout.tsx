import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./accueil.css";

/** Sans JavaScript : tout est posé à la suite, rien n'est caché, les vidéos ont leurs boutons. */
const sansJs = `
.sc,.of,.me,.de{height:auto!important}.sc-cadre,.of-cadre,.me-cadre,.de-cadre{position:static;height:auto;padding-bottom:64px}
.sc-toile,.sc-pleine,.sc-iphone,.sc-mot,.of-vue,.me-fonds,.de-fenetre{display:none!important}
.sc-mac{position:static;transform:none;width:auto;aspect-ratio:auto;pointer-events:auto}.sc-mac>.sc-affiche,.sc-mac>.sc-affiche img{position:static;height:auto}.sc-mac>.sc-affiche{display:block;width:min(100%,1080px);margin:0 auto}
.sc-cadre{display:flex;flex-direction:column}.sc-titre{order:-1;position:static;padding:120px 16px 0}.sc-texte,.of h2,.of-listes>div,.of-prix,.me h2,.me-noms,.me-dits,.de h2,.de li{position:static;translate:none;width:auto;color:inherit;padding:16px clamp(16px,3.4vw,56px);text-align:left}
.sc-gauche{color:#fff}.sc-films{position:static;opacity:1;pointer-events:auto;width:min(100%,1080px);height:auto;margin:0 auto}.sc-films video{position:static;height:auto;display:block;margin-bottom:24px}
.sc-texte span,.de li span{transform:none!important;clip-path:none!important}.of-listes h3,.of-listes li{clip-path:none;translate:none}
.de li strong{font-size:min(15.8vw,58px)}.me-noms a{opacity:1}.me-dits{display:block}.me-dits>div{visibility:visible;opacity:1;margin-bottom:24px}`;

export default function AccueilLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="accueil" data-ton="nuit">
      <noscript><style>{sansJs}</style></noscript>
      <Nav />
      <div className="bords" aria-hidden><div><i hidden /><i hidden /></div><div><i hidden /><i hidden /></div></div>
      <main id="contenu">{children}</main>
      <Footer />
    </div>
  );
}
