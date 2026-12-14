"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { ReliefScene } from "./relief-gl";

/**
 * Sur PC Windows, la 3D en CSS rend mal (bords crénelés, faces qui scintillent) : on la redessine en WebGL.
 * Partout ailleurs, sans WebGL, ou quand le visiteur coupe les animations, la version CSS reste.
 * Pour comparer depuis un autre ordinateur : ?relief=webgl ou ?relief=css dans l'adresse.
 */
function prefersWebGL(): boolean {
  const forced = new URLSearchParams(window.location.search).get("relief");
  if (forced === "webgl") return true;
  if (forced === "css") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  return nav.userAgentData?.platform === "Windows" || /^Win/.test(navigator.platform) || /Windows NT/.test(navigator.userAgent);
}

/**
 * Enveloppe une scène 3D en CSS. En mode WebGL, la version CSS reste en place, invisible et immobile
 * (elle garde la mise en page et sert de mesure), et un canevas la redessine par-dessus.
 * Le canevas occupe l'ancêtre positionné le plus proche, qui doit être centré sur l'élément portant la perspective.
 */
export default function Relief({ scene, children }: { scene: ReliefScene; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [gl, setGl] = useState(false);

  useEffect(() => {
    if (prefersWebGL()) setGl(true);
  }, []);

  useEffect(() => {
    if (!gl) return;
    let stop: (() => void) | null = null;
    let cancelled = false;
    import("./relief-gl")
      .then(({ mountRelief }) => {
        if (cancelled || !canvas.current || !root.current) return;
        stop = mountRelief(canvas.current, root.current, scene);
        if (!stop) setGl(false); // WebGL indisponible : on garde le CSS
      })
      .catch(() => setGl(false));
    return () => {
      cancelled = true;
      stop?.();
    };
  }, [gl, scene]);

  return (
    <>
      <div ref={root} className="contents" data-relief={gl ? "gl" : "css"}>
        {children}
      </div>
      {gl && <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 size-full" />}
    </>
  );
}
