import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TrustedBy from "@/components/sections/TrustedBy";
import Features from "@/components/sections/Features";
import TrilemmaBento from "@/components/sections/TrilemmaBento";
import Explorer from "@/components/sections/Explorer";
import Compare from "@/components/sections/Compare";
import Layers from "@/components/sections/Layers";
import Matrix from "@/components/sections/Matrix";
import Testimonials from "@/components/sections/Testimonials";
import Pricing from "@/components/sections/Pricing";
import Recommender from "@/components/sections/Recommender";
import FAQSection from "@/components/sections/FAQ";
import Glossary from "@/components/sections/Glossary";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <main className="relative bg-cream">
      <Navbar />
      <Hero />
      <TrustedBy />
      <Features />
      <TrilemmaBento />
      <Explorer />
      <Compare />
      <Layers />
      <Matrix />
      <Testimonials />
      <Pricing />
      <Recommender />
      <FAQSection />
      <Glossary />
      <CTA />
      <Footer />
    </main>
  );
}
