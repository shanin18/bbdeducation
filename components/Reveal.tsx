"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Fades and lifts its children in as they scroll into view.
 * Content is visible by default: only blocks that start below the fold are primed.
 */
export default function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "pre" | "in">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    if (el.getBoundingClientRect().top > innerHeight * 0.95) setState("pre");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setState("in");
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const motion =
    state === "pre"
      ? "opacity-0 translate-y-7"
      : state === "in"
        ? "opacity-100 translate-y-0 transition duration-800 ease-soft"
        : "";

  return (
    <div ref={ref} className={`${motion} ${className}`} style={state === "in" ? { transitionDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}
