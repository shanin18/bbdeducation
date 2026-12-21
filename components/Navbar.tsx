"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(scrollY > 8);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  const link =
    "group relative whitespace-nowrap text-[14px] nav:text-[11.5px] font-medium py-[13px] nav:py-1 border-b border-line nav:border-0 transition-colors hover:text-brand-ink";
  const underline =
    "hidden nav:block absolute left-0 right-0 -bottom-0.5 h-0.5 bg-brand origin-left scale-x-0 transition-transform duration-300 ease-soft group-hover:scale-x-100";

  return (
    <header
      className={`sticky top-[env(safe-area-inset-top,0px)] z-50 h-[54px] bg-white transition-shadow duration-300 ${stuck ? "shadow-[0_4px_20px_rgba(14,22,38,0.08)]" : ""}`}
    >
      <div className="fixed inset-x-0 top-0 z-[60] h-[env(safe-area-inset-top,0px)] bg-white" aria-hidden />
      <div className="gutter mx-auto flex h-full max-w-[884px] items-center gap-3.5 nav:gap-6">
        <a href="#top" aria-label="BBD Education home" className="shrink-0">
          <Image src="/img/logo.jpg" alt="BBD Education" width={211} height={119} priority className="block h-[38px] w-auto" />
        </a>

        <button
          type="button"
          className="relative ml-auto block size-11 nav:hidden"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`absolute left-[11px] right-[11px] h-0.5 rounded bg-navy transition-all duration-300 ease-soft ${
                i === 0 ? (open ? "top-[21px] rotate-45" : "top-4") : i === 1 ? (open ? "top-[21px] opacity-0" : "top-[21px]") : open ? "top-[21px] -rotate-45" : "top-[26px]"
              }`}
            />
          ))}
        </button>

        <nav
          id="menu"
          aria-label="Main"
          className={`absolute inset-x-0 top-[54px] flex flex-col overflow-hidden bg-white px-[max(16px,env(safe-area-inset-left,0px))] shadow-[0_18px_30px_rgba(14,22,38,0.12)] transition-all duration-500 ease-soft
            ${open ? "visible max-h-[560px] pb-4 pt-1.5 opacity-100" : "invisible max-h-0 opacity-0"}
            nav:visible nav:static nav:ml-2 nav:max-h-none nav:flex-1 nav:flex-row nav:items-center nav:gap-5 nav:overflow-visible nav:p-0 nav:opacity-100 nav:shadow-none`}
        >
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className={`${link} ${l.active ? "font-semibold text-brand" : ""}`}>
              {l.label}
              <span className={underline} />
            </a>
          ))}
          <span className="hidden nav:block nav:flex-1" />
          <a href="#top" lang="ar" dir="rtl" className="py-[13px] text-[14px] font-semibold nav:py-0 nav:text-xs">
            العربية
          </a>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-3.5 inline-flex items-center justify-center rounded-md bg-brand px-3.5 py-2.5 text-[11.5px] font-semibold text-navy transition hover:-translate-y-0.5 hover:bg-brand-hover nav:hidden"
          >
            Speak to Our Team →
          </a>
        </nav>

        <a
          href="#contact"
          className="hidden whitespace-nowrap rounded-md bg-brand px-3.5 py-2.5 text-[11.5px] font-semibold text-navy transition duration-250 ease-soft hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-[0_8px_20px_rgba(242,138,46,0.35)] nav:inline-flex"
        >
          Speak to Our Team →
        </a>
      </div>
    </header>
  );
}
