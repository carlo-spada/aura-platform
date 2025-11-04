import { Button } from "@/components/ui/button";
import { AuraOrb } from "@/components/brand/AuraOrb";

interface WelcomeStepProps {
  onNext: () => void;
}

export const WelcomeStep = ({ onNext }: WelcomeStepProps) => {
  return (
    <div className="text-center space-y-8 py-12">
      <AuraOrb />
      
      <div className="space-y-4">
        <h2 className="text-3xl font-bold text-[hsl(var(--text))]">
          Welcome to Aura
        </h2>
        <p className="text-lg text-[hsl(var(--text))]/70 max-w-md mx-auto">
          Let's build your career co-pilot. This will take just a few minutes.
        </p>
      </div>
      
      <Button
        onClick={onNext}
        className="gradient-primary hover-lift text-lg px-8 py-6"
      >
        Begin
      </Button>
    </div>
  );
};
