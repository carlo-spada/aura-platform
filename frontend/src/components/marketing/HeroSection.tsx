import { AuraOrb } from "@/components/brand/AuraOrb";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(var(--primary-0))]/20 via-[hsl(var(--bg))] to-[hsl(var(--primary-1))]/20 backdrop-blur-3xl" />
      
      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <AuraOrb className="mb-12" />
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-[hsl(var(--text))]">
          Find Your Future, Faster.
        </h1>
        
        <p className="text-xl md:text-2xl mb-12 text-[hsl(var(--text))]/80 max-w-3xl mx-auto">
          An intelligent companion for your career — from discovery to mastery.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={() => navigate("/pricing")}
            className="gradient-primary hover-lift text-lg px-8 py-6"
          >
            Sign Up Free
          </Button>
          <Button
            onClick={() => navigate("/auth/login")}
            variant="outline"
            className="text-lg px-8 py-6 border-[hsl(var(--border))] bg-[hsl(var(--surface))]/40 backdrop-blur-md hover:bg-[hsl(var(--surface))]/60"
          >
            Log In
          </Button>
        </div>
      </div>
    </section>
  );
};
