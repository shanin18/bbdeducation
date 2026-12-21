export const navLinks = [
  { label: "Home", href: "#top" },
  { label: "About Us", href: "#who" },
  { label: "Our Services", href: "#partners" },
  { label: "The School Journey", href: "#journey", active: true },
  { label: "Our Projects", href: "#cases" },
  { label: "In The News", href: "#insights" },
  { label: "Contact Us", href: "#contact" },
];

export const stats = [
  { n: 20, label: "Schools opened in 5 cities", icon: "M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6" },
  { n: 3, pre: "AED ", suf: "bn", label: "Value of projects delivered", icon: "M4 20V10M10 20V4M16 20v-7M21 20H3" },
  { n: 10, label: "Countries we operate in", icon: "M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" },
  { n: 8, label: "School groups advised", icon: "M9 5a3 3 0 100 6 3 3 0 000-6zM3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M16 5a3 3 0 010 6M18 14c2 .7 3 2.8 3 5" },
  { n: 6, label: "MENA government projects", icon: "M3 10l9-6 9 6M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18" },
  { n: 8, label: "Investment conferences chaired in the UAE and KSA", icon: "M12 3a3 3 0 013 3v5a3 3 0 01-6 0V6a3 3 0 013-3zM5 11a7 7 0 0014 0M12 18v3" },
];

/**
 * Client logos. Until official files are added, each card shows a monogram badge and the name.
 * To use a real logo, save it in /public/logos and set `src`, e.g. src: "/logos/adani.svg".
 */
export type ClientLogo = { name: string; short: string; tone: "navy" | "orange" | "slate"; src?: string };

export const logos: ClientLogo[] = [
  { name: "Adani International School", short: "AIS", tone: "navy" },
  { name: "Lippo Group", short: "LG", tone: "orange" },
  { name: "Al Salam Community School", short: "AS", tone: "slate" },
  { name: "The City School", short: "CS", tone: "navy" },
  { name: "BISR", short: "BISR", tone: "orange" },
  { name: "Lycée Libanais Francophone Privé", short: "LL", tone: "slate" },
  { name: "Oman Ministry of Finance", short: "MoF", tone: "navy" },
];

export const partners = [
  { title: "Investors & developers", text: "Feasibility studies, financial models and investment advice that stand up to boards and banks." },
  { title: "School groups & operators", text: "Start-up, licensing, recruitment and management support to open on time and run well." },
  { title: "Governments & regulators", text: "K-12 regulation, future planning and public-private partnership programmes." },
];

export const journey = [
  { kicker: "Explore", title: "Feasibility", text: "Market research, site and demand, benchmarking.", chips: ["School Feasibility"] },
  { kicker: "Plan", title: "Investment & planning", text: "School concept, financial model, investment.", chips: ["Investment Advisory", "School Start-Up"] },
  { kicker: "Approve", title: "Licensing", text: "Academic and operational plan, regulator approval.", chips: ["School Licensing"] },
  { kicker: "Build", title: "Design, build & recruit", text: "Building the campus, hiring leaders and teachers.", chips: ["School Design", "School Partners", "Executive Search", "HR Services"] },
  { kicker: "Open & grow", title: "Launch & manage", text: "Marketing, enrolment, opening and running the school.", chips: ["School Start-Up", "School Management"], dark: true },
];

export const bandLinks = ["Investment Advisory →", "School Management →", "Executive Search →", "HR Services →"];

export const cases = [
  { kicker: "UAE · Start-up", title: "Al Salam Community School", text: "Opened in 2019 with 850 students. BBD helped raise AED 110 million.", img: "/img/al-salam.jpg", alt: "Al Salam Community School campus" },
  { kicker: "UAE · School improvement", title: "Shining Star International School", text: "ADEK rating raised from Acceptable to Good, for a school of 2,000+ students.", img: "/img/shining-star.jpg", alt: "Modern school campus building with palm trees" },
  { kicker: "India", title: "The Adani International School", text: "[Key outcome to add]", img: "/img/adani.jpg", alt: "The Adani International School building" },
];

export const insights = [
  { tag: "Market Intelligence", title: "Saudi Arabia: what 1,000 parents told us" },
  { tag: "Market Intelligence", title: "Qatar’s private education market" },
  { tag: "Education Investment", title: "Oman’s private education market" },
];
