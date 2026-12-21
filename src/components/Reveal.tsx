import type { ElementType, ReactNode } from "react";

/** Bloc de contenu affiché tout de suite (plus d'apparition en fondu au défilement). */
export default function Reveal({
  children,
  as: Tag = "div",
  className = "",
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
}) {
  return <Tag className={className || undefined}>{children}</Tag>;
}

export function SectionHead({
  title,
  text,
  center = false,
}: {
  title: ReactNode;
  text?: ReactNode;
  center?: boolean;
}) {
  return (
    <Reveal className={`mb-12 max-w-[720px] sm:mb-16 ${center ? "mx-auto text-center" : ""}`}>
      <h2 className="text-[clamp(32px,5vw,56px)] font-semibold leading-[1.02] tracking-[-0.04em]">{title}</h2>
      {text && <p className="mt-5 text-[17px] leading-relaxed text-muted">{text}</p>}
    </Reveal>
  );
}
