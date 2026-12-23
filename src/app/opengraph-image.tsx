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
              <linearGradient id="v" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#46464f" />
                <stop offset=".55" stopColor="#131317" />
                <stop offset="1" stopColor="#3c3c45" />
              </linearGradient>
              <linearGradient id="s" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#00dfd8" />
                <stop offset=".34" stopColor="#00dfd8" stopOpacity="0" />
                <stop offset=".6" stopColor="#9650ff" stopOpacity="0" />
                <stop offset=".8" stopColor="#9650ff" />
                <stop offset="1" stopColor="#ff0080" />
              </linearGradient>
              <linearGradient id="b" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#fff" />
                <stop offset=".35" stopColor="#fff" stopOpacity=".28" />
                <stop offset=".65" stopColor="#fff" stopOpacity=".28" />
                <stop offset="1" stopColor="#fff" />
              </linearGradient>
            </defs>
            <rect width="32" height="32" rx="9" fill="url(#v)" />
            <rect x="2" y="2" width="28" height="28" rx="7.4" fill="none" stroke="url(#s)" strokeWidth="1.6" strokeOpacity=".8" />
            <rect x=".65" y=".65" width="30.7" height="30.7" rx="8.4" fill="none" stroke="url(#b)" strokeWidth="1.3" />
            <path fillRule="evenodd" d="M16 6 27 25H5L16 6ZM16 13.5 10.8 22.5H21.2L16 13.5Z" fill="#fff" />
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
