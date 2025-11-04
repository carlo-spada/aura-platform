import { useEffect, useState } from "react";

const keywords = ["Empathy", "Intelligence", "Fulfillment", "Growth"];

export const ManifestoSection = () => {
  const [currentKeyword, setCurrentKeyword] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentKeyword((prev) => (prev + 1) % keywords.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 px-6 bg-[hsl(var(--bg))]">
      <div className="max-w-6xl mx-auto glass-surface p-12">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Manifesto text */}
          <div>
            <p className="font-serif text-2xl md:text-3xl leading-relaxed text-[hsl(var(--text))]/90">
              We believe career exploration should be deeply personal, intelligently guided, 
              and fundamentally human. Aura combines cutting-edge AI with genuine empathy 
              to help you discover not just what you could do, but what you should do.
            </p>
          </div>
          
          {/* Right: Rotating keywords */}
          <div className="flex items-center justify-center">
            <div className="relative h-32">
              {keywords.map((keyword, index) => (
                <div
                  key={keyword}
                  className={`absolute inset-0 flex items-center justify-center transition-opacity duration-1000 ${
                    index === currentKeyword ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <span className="text-5xl md:text-6xl font-bold gradient-primary bg-clip-text text-transparent">
                    {keyword}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
