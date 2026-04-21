import ScrollProgress from "@/components/ScrollProgress";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import PortfolioPreview from "@/components/PortfolioPreview";
import Experience from "@/components/Experience";
import CTABanner from "@/components/CTABanner";
import Portfolio from "@/components/Portfolio";
import Skills from "@/components/Skills";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <About />
        <PortfolioPreview />
        <Experience />
        <CTABanner />
        <Portfolio />
        <Skills />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
