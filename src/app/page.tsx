import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Partners } from "@/components/Partners";
import { Solutions } from "@/components/Solutions";
import { Testimonials } from "@/components/Testimonials";
import { TrialBanner } from "@/components/TrialBanner";
import { Value } from "@/components/Value";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Partners />
        <Value />
        <Testimonials />
        <TrialBanner />
        <Solutions />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
