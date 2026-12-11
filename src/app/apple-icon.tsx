import { ImageResponse } from "next/og";

/** Icône d'écran d'accueil (iPhone) et logo des données structurées : le logo de icon.svg en PNG. */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="180" height="180">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#00dfd8" />
            <stop offset=".5" stopColor="#7928ca" />
            <stop offset="1" stopColor="#ff0080" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" fill="#000" />
        <path d="M16 6 27 25H5L16 6Z" fill="url(#g)" />
        <path d="M16 13.5 21.2 22.5H10.8L16 13.5Z" fill="#000" />
      </svg>
    ),
    size,
  );
}
