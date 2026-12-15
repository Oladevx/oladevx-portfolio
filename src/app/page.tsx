import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CapabilitiesStrip from "@/components/CapabilitiesStrip";
import DigitalEcosystem from "@/components/DigitalEcosystem";
import PortfolioExperience from "@/components/PortfolioExperience";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main id="main-content" className="min-h-screen bg-paper text-ink">
      <Navbar />
      <Hero />
      <CapabilitiesStrip />
      <DigitalEcosystem />
      <PortfolioExperience />
      <Footer />
    </main>
  );
}
