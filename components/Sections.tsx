import Image from "next/image";
import { bandLinks, cases, insights, journey, partners } from "@/lib/content";
import Reveal from "./Reveal";
import ContactForm from "./ContactForm";

const wrap = "gutter mx-auto max-w-[884px]";
const title = "text-[27px] leading-[1.14] font-extrabold tracking-[-0.025em] nav:text-[32px]";
const head = "mb-7 flex flex-col items-start justify-between gap-3 nav:flex-row nav:items-end nav:gap-8";
const linkCls = "whitespace-nowrap text-[11.5px] font-bold text-brand-ink transition-all duration-250 hover:tracking-[.02em] hover:text-brand";
const card = "rounded-xl border border-line bg-white transition duration-300 ease-soft hover:-translate-y-[5px] hover:border-brand-line hover:shadow-[0_16px_36px_rgba(14,22,38,0.09)]";

export function Partners() {
  return (
    <section id="partners" className="py-12 nav:py-16">
      <div className={wrap}>
        <Reveal>
          <div className={head}>
            <div>
              <div className="eyebrow">Who we work with</div>
              <h2 className={title}>Expert support at every stage, for every partner.</h2>
            </div>
            <p className="max-w-[340px] text-[12.5px] leading-[1.65] text-body">Since 2013, BBD Education has helped investors, school groups and governments plan, open and run international schools.</p>
          </div>
        </Reveal>
        <div className="grid gap-4 nav:grid-cols-3">
          {partners.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className={`${card} h-full min-h-[124px] p-[22px]`}>
                <h3 className="mb-1.5 text-[15px] font-bold tracking-[-0.01em]">{p.title}</h3>
                <p className="text-xs leading-[1.65] text-body">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <section id="journey" className="bg-grey py-12 nav:py-16">
      <div className={wrap}>
        <Reveal>
          <div className={`${head} !mb-3`}>
            <div>
              <div className="eyebrow">The school journey</div>
              <h2 className={title}>From first idea to a thriving school.</h2>
              <p className="mt-3.5 max-w-[470px] text-[12.5px] leading-[1.7] text-body">Every school goes through the same stages. Here is how we support you at each one.</p>
            </div>
            <a href="#journey" className={linkCls}>Explore the full journey →</a>
          </div>
        </Reveal>

        <div className="mt-7 grid grid-cols-1 gap-x-4 gap-y-6 min-[541px]:grid-cols-2 min-[821px]:grid-cols-3 min-[961px]:grid-cols-5 min-[961px]:gap-y-4">
          {journey.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.07}>
              <div className="group h-full">
                <div className="mb-3 flex items-center">
                  <b className={`relative z-[1] grid size-[30px] flex-none place-items-center rounded-full text-xs font-extrabold transition duration-300 ease-soft group-hover:scale-[1.14] ${s.dark ? "bg-navy text-white" : "bg-brand text-navy"}`}>{i + 1}</b>
                  {i < 4 && (
                    <i className={`ml-1 -mr-4 hidden h-0.5 flex-1 min-[961px]:block ${i === 3 ? "bg-gradient-to-r from-[#a85a1a] to-navy" : "bg-gradient-to-r from-brand to-[#a85a1a]"}`} />
                  )}
                </div>
                <div className={`${card} flex min-h-[312px] flex-col gap-1.5 px-4 py-[18px] max-[960px]:min-h-0 ${s.dark ? "!border-navy !bg-navy text-white" : ""}`}>
                  <span className={`text-[9.5px] font-bold tracking-[.1em] uppercase ${s.dark ? "text-brand" : "text-brand-ink"}`}>{s.kicker}</span>
                  <h3 className="text-[14.5px] leading-tight font-bold tracking-[-0.01em]">{s.title}</h3>
                  <p className={`text-[11.5px] leading-[1.55] ${s.dark ? "text-soft" : "text-body"}`}>{s.text}</p>
                  <div className={`pt-2.5 text-[10px] font-semibold ${s.dark ? "text-soft" : "text-muted"}`}>How we support</div>
                  <div className="mt-1 flex flex-col items-start gap-1.5">
                    {s.chips.map((c) => (
                      <span
                        key={c}
                        className={`whitespace-nowrap rounded-full border px-2.5 py-1 text-[10.5px] leading-[1.3] font-semibold transition duration-250 ease-soft hover:translate-x-[3px] ${
                          s.dark ? "border-brand text-white hover:bg-brand hover:text-navy" : "border-brand-line bg-brand-tint text-navy hover:bg-brand"
                        }`}
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-7">
          <div className="flex flex-col gap-1.5 rounded-xl bg-navy p-6 text-white">
            <h3 className="text-[17px] font-bold tracking-[-0.01em]">Already running a school, or investing in one?</h3>
            <p className="text-xs text-soft">Our services also support existing schools, buyers and sellers.</p>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {bandLinks.map((b) => (
                <a key={b} href="#contact" className="rounded-full bg-brand px-3 py-2 text-[11px] font-semibold text-navy transition duration-250 ease-soft hover:-translate-y-0.5 hover:bg-brand-hover">{b}</a>
              ))}
              <a href="#partners" className="rounded-full border-[1.5px] border-white px-3 py-2 text-[11px] font-semibold text-white transition duration-250 ease-soft hover:-translate-y-0.5 hover:bg-white hover:text-navy">All services →</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Cases() {
  return (
    <section id="cases" className="bg-grey pt-6 pb-12 nav:pb-16">
      <div className={wrap}>
        <Reveal>
          <div className={head}>
            <div>
              <div className="eyebrow">Case studies</div>
              <h2 className={title}>Schools we helped bring to life.</h2>
            </div>
            <a href="#cases" className={linkCls}>View all projects →</a>
          </div>
        </Reveal>
        <div className="grid gap-4 nav:grid-cols-3">
          {cases.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <article className={`${card} group flex h-full flex-col overflow-hidden`}>
                <div className="relative grid aspect-[1.6] place-items-center overflow-hidden bg-[#e9e2d8] text-[11px] text-[#6b665e]">
                  {c.img ? (
                    <Image src={c.img} alt={c.alt ?? ""} fill sizes="(min-width: 832px) 284px, 100vw" className="object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.06]" />
                  ) : (
                    "School photo"
                  )}
                </div>
                <div className="px-5 pt-4 pb-[22px]">
                  <div className="text-[9.5px] font-semibold tracking-[.08em] text-muted uppercase">{c.kicker}</div>
                  <h3 className="mt-1 mb-1.5 text-base leading-tight font-bold tracking-[-0.01em]">{c.title}</h3>
                  <p className="text-xs leading-[1.6] text-body">{c.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Team() {
  return (
    <section id="who" className="grid min-h-[346px] nav:grid-cols-2">
      <Reveal className="flex flex-col justify-center py-11 pl-[max(16px,env(safe-area-inset-left,0px))] pr-[max(16px,env(safe-area-inset-right,0px))] nav:py-12 nav:pr-10 nav:pl-[max(16px,calc((100vw-852px)/2))]">
        <div className="eyebrow">Get to know us</div>
        <h2 className="text-[27px] leading-[1.14] font-extrabold tracking-[-0.025em] nav:text-[30px]">Who we are.</h2>
        <p className="mt-3.5 max-w-[340px] text-[12.5px] leading-[1.75] text-body">A team of education specialists, school leaders and investment advisers, backed by an international education group.</p>
        <a href="#who" className={`${linkCls} mt-4 inline-block`}>Meet the team →</a>
      </Reveal>
      <div className="relative aspect-[1.6] overflow-hidden nav:aspect-auto nav:min-h-[260px]">
        <Image src="/img/team.jpg" alt="The BBD Education team seated and standing in a modern lounge" fill sizes="(min-width: 832px) 50vw, 100vw" className="object-cover" />
      </div>
    </section>
  );
}

export function Insights() {
  return (
    <section id="insights" className="bg-grey pt-12 pb-12 nav:pb-16">
      <div className={wrap}>
        <Reveal>
          <div className={head}>
            <div>
              <div className="eyebrow">Insights &amp; research</div>
              <h2 className={title}>Market intelligence from the region.</h2>
            </div>
            <a href="#insights" className={linkCls}>All insights →</a>
          </div>
        </Reveal>
        <div className="grid gap-4 nav:grid-cols-3">
          {insights.map((n, i) => (
            <Reveal key={n.title} delay={i * 0.08}>
              <a href="#insights" className={`${card} block h-full min-h-[130px] px-5 pt-5 pb-[18px]`}>
                <span className="inline-block rounded-full bg-brand-tint px-[9px] py-[3px] text-[9.5px] font-bold text-[#8a3d05]">{n.tag}</span>
                <h3 className="mt-3 mb-2.5 text-[15.5px] leading-[1.3] font-bold tracking-[-0.01em]">{n.title}</h3>
                <small className="text-[10px] text-muted">BBD Research · [Date]</small>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="py-12 nav:py-16">
      <div className={`${wrap} grid items-start gap-7 nav:grid-cols-2 nav:gap-12`}>
        <Reveal>
          <div className="eyebrow">Contact us</div>
          <h2 className={title}>Speak to our team.</h2>
          <p className="mt-3.5 max-w-[390px] text-[12.5px] leading-[1.7] text-body">Whether you are planning a new school, improving an existing one or exploring an investment, we are here to help.</p>
          <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-[18px] min-[541px]:grid-cols-2">
            {[
              ["Phone", "+971 4 425 7319"],
              ["Email", "solutions@bbd.ae"],
              ["Office", "[Office address], Dubai, UAE"],
              ["WhatsApp", "[WhatsApp number]"],
            ].map(([k, v]) => (
              <div key={k}>
                <small className="block text-[10px] text-muted">{k}</small>
                <b className="block text-xs font-bold [overflow-wrap:anywhere]">{v}</b>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const links: [string, string, boolean?][] = [
    ["Home", "#top"], ["About Us", "#who"], ["Our Services", "#partners"], ["The School Journey", "#journey", true],
    ["Our Clients", "#cases"], ["In The News", "#insights"], ["Contact Us", "#contact"],
  ];
  return (
    <footer className="bg-navy pt-12 text-white">
      <div className={wrap}>
        <div className="grid gap-x-12 gap-y-8 min-[541px]:grid-cols-2 nav:grid-cols-[1.3fr_1.1fr_1fr]">
          <div className="min-[541px]:col-span-2 nav:col-span-1">
            <div className="text-[17px] font-bold tracking-[-0.01em]">BBD <span className="text-brand">Education</span></div>
            <p className="mt-3 text-[11px] text-[#d3d8e4]">Specialists in international education.</p>
          </div>
          <nav aria-label="Footer" className="flex flex-col">
            {links.map(([l, h, on]) => (
              <a key={l} href={h} className={`py-[3px] text-[11px] transition duration-200 hover:translate-x-[3px] hover:text-brand ${on ? "font-bold text-brand" : "text-[#d3d8e4]"}`}>{l}</a>
            ))}
          </nav>
          <div className="text-[11px] text-[#d3d8e4]">
            <p className="py-[3px]">+971 4 425 7319</p>
            <p className="py-[3px]">solutions@bbd.ae</p>
            <p className="py-[3px]">[Office address], Dubai, UAE</p>
            <h4 className="mt-3 mb-2 text-[10px] font-bold text-white">Follow us</h4>
            <div className="flex gap-2">
              {[["in", "LinkedIn"], ["f", "Facebook"], ["◎", "Instagram"]].map(([t, n]) => (
                <a key={n} href="#top" aria-label={n} className="grid size-[34px] place-items-center rounded-full bg-brand text-[11px] font-extrabold text-navy transition duration-300 ease-soft hover:-translate-y-[3px] hover:scale-110 hover:bg-brand-hover">{t}</a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-[38px] border-t border-navy-line pt-[18px] pb-[22px] text-[10px] text-[#aeb5c6]">© 2026 BBD Education. All rights reserved.</div>
      </div>
    </footer>
  );
}
