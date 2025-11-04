/**
 * AuraOrb - Luminescent sphere logo with pulsing glow effect
 */
export const AuraOrb = ({ className = "" }: { className?: string }) => {
  return (
    <div className={`relative ${className}`}>
      <div className="relative w-20 h-20 mx-auto">
        {/* Outer glow */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[hsl(var(--primary-0))] to-[hsl(var(--primary-1))] opacity-30 blur-xl animate-pulse-glow" />
        
        {/* Main orb */}
        <div className="absolute inset-2 rounded-full bg-gradient-to-br from-[hsl(var(--primary-0))] to-[hsl(var(--primary-1))] shadow-aura">
          {/* Inner highlight */}
          <div className="absolute inset-2 rounded-full bg-gradient-to-br from-white/20 to-transparent" />
        </div>
      </div>
      
      {/* AURA text */}
      <div className="mt-4 text-center">
        <span className="text-2xl font-bold tracking-wider gradient-primary bg-clip-text text-transparent">
          AURA
        </span>
      </div>
    </div>
  );
};
