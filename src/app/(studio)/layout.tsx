import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Orb from "@/components/Orb";

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Orb />
      <Nav />
      <main id="contenu">{children}</main>
      <Footer />
    </>
  );
}
