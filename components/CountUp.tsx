"use client";

import { useEffect, useRef, useState } from "react";

export default function CountUp({ n, pre = "", suf = "" }: { n: number; pre?: string; suf?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(n);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (t: number) => {
          const p = Math.min((t - start) / 1400, 1);
          setValue(Math.round(n * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        setValue(0);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [n]);

  return (
    <div ref={ref} className="text-[38px] leading-[1.05] font-extrabold tracking-[-0.02em] text-brand tabular-nums">
      {pre}
      {value}
      {suf}
    </div>
  );
}
