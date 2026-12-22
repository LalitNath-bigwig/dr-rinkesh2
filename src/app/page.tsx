import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProcedureTabs from "@/components/ProcedureTabs";
import Booking from "@/components/Booking";
import { About, Conditions, EusSpotlight, Faq, Stats, Transplant } from "@/components/Sections";
import { FloatingContact, Footer } from "@/components/Footer";
import { RevealObserver } from "@/components/Motion";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Conditions />
        <EusSpotlight />
        <ProcedureTabs />
        <Transplant />
        <About />
        <Booking />
        <Faq />
      </main>
      <Footer />
      <FloatingContact />
      <RevealObserver />
    </>
  );
}
