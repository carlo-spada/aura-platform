import { HeroSection } from "@/components/marketing/HeroSection";
import { ManifestoSection } from "@/components/marketing/ManifestoSection";
import { Footer } from "@/components/layout/Footer";

const Landing = () => {
  return (
    <div className="min-h-screen bg-[hsl(var(--bg))]">
      <HeroSection />
      <ManifestoSection />
      <Footer />
    </div>
  );
};

export default Landing;
