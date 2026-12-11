import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} · Votre site devient votre meilleur commercial`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#000",
          color: "#fff",
          backgroundImage:
            "radial-gradient(circle at 78% 40%, rgba(121,40,202,.55), transparent 40%), radial-gradient(circle at 90% 75%, rgba(255,0,128,.35), transparent 35%), radial-gradient(circle at 65% 20%, rgba(0,112,243,.4), transparent 35%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30 }}>
          {/* Logo du site (même dessin que src/app/icon.svg) */}
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="44" height="44">
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#00dfd8" />
                <stop offset=".5" stopColor="#7928ca" />
                <stop offset="1" stopColor="#ff0080" />
              </linearGradient>
            </defs>
            <rect width="32" height="32" rx="8" fill="#000" />
            <path d="M16 6 27 25H5L16 6Z" fill="url(#g)" />
            <path d="M16 13.5 21.2 22.5H10.8L16 13.5Z" fill="#000" />
          </svg>
          {site.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 80, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02 }}>
          <span>Votre site devient</span>
          <span style={{ backgroundImage: "linear-gradient(90deg,#7928ca,#ff0080)", backgroundClip: "text", color: "transparent" }}>
            votre meilleur commercial.
          </span>
        </div>
        <div style={{ display: "flex", gap: 28, fontSize: 28, color: "#a1a1a1" }}>
          <span>Sites 3D</span>
          <span>SEO · SEA · GEO</span>
          <span>Vidéo motion 3D</span>
        </div>
      </div>
    ),
    size,
  );
}
