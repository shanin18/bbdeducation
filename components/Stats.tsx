import { stats } from "@/lib/content";
import CountUp from "./CountUp";
import Reveal from "./Reveal";
import LogoCarousel from "./LogoCarousel";

export default function Stats() {
  return (
    <section id="numbers" className="relative overflow-hidden bg-navy py-12 text-white nav:py-16">
      {/* large ring behind the content */}
      <div className="pointer-events-none absolute -top-[150px] -right-[60px] size-[760px] rounded-full border-[140px] border-white/[0.035]" aria-hidden />
      <div className="gutter relative mx-auto max-w-[884px]">
        <Reveal>
          <div className="mb-7 flex flex-col items-start justify-between gap-3 nav:flex-row nav:items-end nav:gap-8">
            <div>
              <div className="eyebrow !text-brand">By the numbers</div>
              <h2 className="max-w-[420px] text-[27px] leading-[1.14] font-extrabold tracking-[-0.025em] nav:text-[32px]">A decade of excellence and achievements.</h2>
            </div>
            <p className="max-w-[340px] text-[12.5px] leading-[1.65] text-soft">Opening schools and advising investors and governments across the Middle East, Asia and the United Kingdom.</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 min-[541px]:grid-cols-2 min-[961px]:grid-cols-3">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={(i % 3) * 0.08}>
              <div className="group flex h-full min-h-[104px] items-start gap-4 rounded-xl border border-navy-line bg-navy-2 p-[22px] transition duration-300 ease-soft hover:-translate-y-1 hover:border-brand/50 hover:bg-[#1b2435]">
                <div className="mt-2 grid size-[42px] flex-none place-items-center rounded-full bg-brand/[0.18] text-brand transition duration-400 ease-soft group-hover:-rotate-[8deg] group-hover:scale-110 group-hover:bg-brand/[0.28]">
                  <svg viewBox="0 0 24 24" className="size-[18px] fill-none stroke-current" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d={s.icon} />
                  </svg>
                </div>
                <div>
                  <CountUp n={s.n} pre={s.pre} suf={s.suf} />
                  <div className="mt-0.5 text-[11.5px] leading-[1.45] text-[#d3d8e4]">{s.label}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 border-t border-navy-line pt-[30px]">
          <LogoCarousel />
        </Reveal>
      </div>
    </section>
  );
}
