"use client";

import Image from "next/image";
import { useRef } from "react";
import { logos } from "@/lib/content";

export default function LogoCarousel() {
  const track = useRef<HTMLDivElement>(null);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-sm font-semibold">Trusted by schools, investors and governments</h3>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous logos" onClick={() => step(-1)} className="size-8 rounded-full border border-[#4a5366] text-[13px] leading-none text-white transition duration-250 ease-soft hover:scale-110">
            ←
          </button>
          <button type="button" aria-label="Next logos" onClick={() => step(1)} className="size-8 rounded-full border border-brand bg-brand text-[13px] leading-none text-navy transition duration-250 ease-soft hover:scale-110">
            →
          </button>
        </div>
      </div>
      <div
        ref={track}
        tabIndex={0}
        aria-label="Client logos"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="mt-[18px] flex min-w-0 snap-x snap-mandatory gap-3 overflow-x-auto pt-1 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {logos.map((l) => (
          <div
            key={l.name}
            title={l.name}
            className="flex h-[72px] flex-[1_0_132px] snap-start items-center justify-center gap-2 rounded-lg bg-white p-2 transition duration-300 ease-soft hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(0,0,0,0.35)] min-[541px]:flex-[1_0_112px] min-[541px]:flex-col min-[541px]:gap-1"
          >
            {l.src ? (
              <Image src={l.src} alt={`${l.name} logo`} width={96} height={48} className="h-auto max-h-12 w-auto max-w-full object-contain" />
            ) : (
              <>
                <span
                  aria-hidden
                  className={`grid h-7 min-w-7 place-items-center rounded-md px-1.5 text-[11px] leading-none font-extrabold tracking-tight text-white ${
                    l.tone === "orange" ? "bg-brand !text-navy" : l.tone === "slate" ? "bg-[#59607a]" : "bg-navy"
                  }`}
                >
                  {l.short}
                </span>
                <span className="text-center text-[9px] leading-[1.25] font-semibold text-[#3b4358]">{l.name}</span>
              </>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
