import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import { Cases, Contact, Footer, Insights, Journey, Partners, Team } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <Stats />
        <Partners />
        <Journey />
        <Cases />
        <Team />
        <Insights />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
