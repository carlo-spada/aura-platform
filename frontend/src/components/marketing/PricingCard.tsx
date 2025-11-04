import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

interface PricingCardProps {
  name: string;
  price: string;
  features: string[];
  featured?: boolean;
  onSelect: () => void;
  ctaText: string;
}

export const PricingCard = ({
  name,
  price,
  features,
  featured = false,
  onSelect,
  ctaText,
}: PricingCardProps) => {
  return (
    <div
      className={`glass-surface p-8 transition-all duration-300 hover:scale-105 hover:shadow-aura-lg ${
        featured ? "scale-105 border-[hsl(var(--progress))]/40" : ""
      }`}
    >
      {featured && (
        <div className="text-center mb-4">
          <span className="inline-block px-4 py-1 rounded-full text-sm font-medium bg-[hsl(var(--progress))]/20 text-[hsl(var(--progress))]">
            Most Popular
          </span>
        </div>
      )}
      
      <h3 className="text-2xl font-bold text-[hsl(var(--text))] mb-2">{name}</h3>
      <div className="mb-6">
        <span className="text-4xl font-bold gradient-primary bg-clip-text text-transparent">
          {price}
        </span>
        {price !== "Free" && <span className="text-[hsl(var(--text))]/60">/month</span>}
      </div>
      
      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <Check className="w-5 h-5 text-[hsl(var(--success))] flex-shrink-0 mt-0.5" />
            <span className="text-[hsl(var(--text))]/80">{feature}</span>
          </li>
        ))}
      </ul>
      
      <Button
        onClick={onSelect}
        className={`w-full ${
          featured ? "gradient-primary hover-lift" : "bg-[hsl(var(--surface))] hover:bg-[hsl(var(--surface))]/80"
        }`}
      >
        {ctaText}
      </Button>
    </div>
  );
};
