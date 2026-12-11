import type { Metadata } from "next";
import SmoothScroll from "@/components/demos/SmoothScroll";
import DemoBadge from "@/components/demos/DemoBadge";

// Entreprises fictives : ces pages ne doivent pas apparaître sur Google.
export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SmoothScroll />
      {children}
      <DemoBadge />
    </>
  );
}
