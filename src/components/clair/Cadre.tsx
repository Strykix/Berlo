import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Ton from "./Ton";
import "./clair.css";

/** Habillage des pages claires (sites par métier, blog). `ton` : celui de la première section, sous la barre du haut. */
export default function Cadre({ ton, children }: { ton: "clair" | "nuit"; children: React.ReactNode }) {
  return (
    <div className="cl" data-ton={ton}>
      <Ton />
      <Nav />
      <div className="bords" aria-hidden><div><i hidden /><i hidden /></div><div><i hidden /><i hidden /></div></div>
      <main id="contenu">{children}</main>
      <Footer />
    </div>
  );
}
