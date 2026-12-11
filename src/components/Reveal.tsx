"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

export default function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

export function SectionHead({
  index,
  kicker,
  title,
  text,
  center = false,
}: {
  index: string;
  kicker: string;
  title: ReactNode;
  text?: ReactNode;
  center?: boolean;
}) {
  return (
    <Reveal className={`mb-12 max-w-[720px] sm:mb-16 ${center ? "mx-auto text-center" : ""}`}>
      <p className={`eyebrow mb-5 flex items-center gap-3 ${center ? "justify-center" : ""}`}>
        <span className="text-white">{index}</span>
        <span className="h-px w-8 bg-white/20" />
        {kicker}
      </p>
      <h2 className="text-[clamp(32px,5vw,56px)] font-semibold leading-[1.02] tracking-[-0.04em]">{title}</h2>
      {text && <p className="mt-5 text-[17px] leading-relaxed text-muted">{text}</p>}
    </Reveal>
  );
}
