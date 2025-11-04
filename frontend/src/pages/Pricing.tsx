import { PricingCard } from "@/components/marketing/PricingCard";
import { Footer } from "@/components/layout/Footer";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const Pricing = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleFreePlan = () => {
    navigate("/auth/signup?plan=free");
  };

  const handlePaidPlan = (plan: "plus" | "premium") => {
    const priceId = plan === "plus" 
      ? import.meta.env.VITE_STRIPE_PLUS_PRICE_ID
      : import.meta.env.VITE_STRIPE_PREMIUM_PRICE_ID;
    
    const successUrl = `${window.location.origin}/onboarding`;
    const cancelUrl = `${window.location.origin}/pricing`;
    
    if (!priceId) {
      toast({
        title: "Configuration Required",
        description: "Stripe is not yet configured. Please contact support.",
        variant: "destructive",
      });
      return;
    }

    // Construct Stripe Checkout URL
    const checkoutUrl = `https://checkout.stripe.com/c/pay/${priceId}#fidkdWxOYHwnPyd1blpxYHZxWjA0TXd2Mk5RXWh9YnFSVmJhMG5MN2B3SUJMXWBsaU5%2FakZuXEpKZ1VJZU00bWB3QExGaUFQdUpOajBMYGBpMTN3PURJYkpSRUxSdkM8MjB8NDVuMTxDMGYyUlRTdF0wcScpJ2N3amhWYHdzYHcnP3F3cGApJ2lkfGpwcVF8dWAnPyd2bGtiaWBabHFgaCcpJ2BrZGdpYFVpZGZgbWppYWB3Jz9xd3BgeCUl`;
    
    window.location.href = checkoutUrl;
  };

  return (
    <div className="min-h-screen bg-[hsl(var(--bg))]">
      {/* Header */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-[hsl(var(--text))]">
            Choose Your Path to Career Mastery
          </h1>
          <p className="text-xl text-[hsl(var(--text))]/70 max-w-3xl mx-auto">
            Unlock the full potential of Aura.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          <PricingCard
            name="Free"
            price="Free"
            features={[
              "2 AI Matches per month",
              "Basic Resume Optimizer",
              "Community Access",
              "Email Support"
            ]}
            ctaText="Choose Free"
            onSelect={handleFreePlan}
          />
          
          <PricingCard
            name="Plus"
            price="$29"
            features={[
              "6 AI Matches per month",
              "Smart Applications",
              "Progress Tracking",
              "Interview Prep Tools",
              "Priority Support"
            ]}
            featured
            ctaText="Choose Plus"
            onSelect={() => handlePaidPlan("plus")}
          />
          
          <PricingCard
            name="Premium"
            price="$99"
            features={[
              "Unlimited AI Matches",
              "Autonomous Agent",
              "Advanced Analytics",
              "1-on-1 Career Coaching",
              "White-glove Support"
            ]}
            ctaText="Choose Premium"
            onSelect={() => handlePaidPlan("premium")}
          />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pricing;
