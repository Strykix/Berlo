import { ImageResponse } from "next/og";

/** Icône d'écran d'accueil (iPhone) et logo des données structurées : le logo de icon.svg en PNG. */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="180" height="180">
        <defs>
          <linearGradient id="v" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#46464f" />
            <stop offset=".55" stopColor="#131317" />
            <stop offset="1" stopColor="#3c3c45" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" fill="url(#v)" />
        <path fillRule="evenodd" d="M16 6 27 25H5L16 6ZM16 13.5 10.8 22.5H21.2L16 13.5Z" fill="#fff" />
      </svg>
    ),
    size,
  );
}
