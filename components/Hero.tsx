import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative flex flex-col overflow-hidden bg-white nav:block nav:h-[391px]">
      <div className="relative order-2 h-[230px] animate-zoom origin-[70%_50%] nav:absolute nav:inset-0 nav:h-auto">
        <Image
          src="/img/hero.jpg"
          alt="Students walking past a modern school campus with palm trees"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_center] nav:object-right"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,#fff_0,#fff_28%,rgba(255,255,255,0.55)_42%,rgba(255,255,255,0)_54%)] nav:block" />

      <div className="gutter relative z-10 mx-auto flex w-full max-w-[884px] flex-col justify-center py-8 nav:h-full nav:py-0 [&>*]:animate-up">
        <div className="eyebrow [animation-delay:.05s]">Specialists in international education</div>
        <h1 className="max-w-[430px] text-[33px] leading-[1.02] font-extrabold tracking-[-0.035em] [animation-delay:.15s] min-[541px]:text-[36px] nav:text-[44px]">
          Developing schools. <em className="block not-italic text-brand">Shaping education.</em>
        </h1>
        <p className="mt-[22px] max-w-[410px] text-sm leading-[1.7] text-[#1f2635] [animation-delay:.27s]">
          Supporting investors, developers, school operators, school leaders and regulators in the United Kingdom, Middle East and Far East.
        </p>
        <div className="mt-[22px] flex flex-wrap gap-2.5 [animation-delay:.4s]">
          <a href="#partners" className="rounded-md border-[1.5px] border-transparent bg-brand px-4 py-[11px] text-[11.5px] font-semibold text-navy transition duration-250 ease-soft hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-[0_8px_20px_rgba(242,138,46,0.35)]">
            Explore Our Expertise →
          </a>
          <a href="#contact" className="rounded-md border-[1.5px] border-navy bg-white px-4 py-[11px] text-[11.5px] font-semibold text-navy transition duration-250 ease-soft hover:-translate-y-0.5 hover:bg-navy hover:text-white">
            Speak to Our Team
          </a>
        </div>
      </div>
    </section>
  );
}
