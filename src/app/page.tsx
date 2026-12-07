import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SelectedWork from "@/components/SelectedWork";
import CapabilitiesAndFounder from "@/components/CapabilitiesAndFounder";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-obsidian text-bone">
      <Navbar />
      <Hero />
      <SelectedWork />
      <CapabilitiesAndFounder />
      <Footer />
    </main>
  );
}
