import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface SubscriptionSettingsProps {
  profile: {
    subscription_tier?: string;
    subscription_status?: string;
  };
}

export const SubscriptionSettings = ({ profile }: SubscriptionSettingsProps) => {
  const handleManageSubscription = () => {
    // TODO: Implement Stripe Customer Portal integration
    toast({
      title: "Coming Soon",
      description: "Stripe Customer Portal integration will be available soon",
    });
  };

  const tierLabels = {
    free: "Free",
    pro: "Pro",
    premium: "Premium",
  };

  const statusLabels = {
    active: "Active",
    inactive: "Inactive",
    canceled: "Canceled",
    past_due: "Past Due",
  };

  const tier = profile.subscription_tier || "free";
  const status = profile.subscription_status || "active";

  return (
    <div className="space-y-6">
      <div className="glass-surface p-6 rounded-[10px] space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-[hsl(var(--text))]">
              Current Plan
            </h3>
            <p className="text-sm text-[hsl(var(--text))]/70">
              Manage your subscription and billing
            </p>
          </div>
          <Badge
            variant={status === "active" ? "default" : "secondary"}
            className={status === "active" ? "gradient-primary" : ""}
          >
            {tierLabels[tier as keyof typeof tierLabels]}
          </Badge>
        </div>

        <div className="pt-4 border-t border-[hsl(var(--border))]">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-[hsl(var(--text))]/70">Status</p>
              <p className="font-medium text-[hsl(var(--text))]">
                {statusLabels[status as keyof typeof statusLabels]}
              </p>
            </div>
            <div>
              <p className="text-[hsl(var(--text))]/70">Billing Cycle</p>
              <p className="font-medium text-[hsl(var(--text))]">
                {tier === "free" ? "N/A" : "Monthly"}
              </p>
            </div>
          </div>
        </div>

        {tier === "free" && (
          <div className="pt-4">
            <h4 className="font-semibold text-[hsl(var(--text))] mb-2">
              Upgrade Benefits
            </h4>
            <ul className="space-y-2 text-sm text-[hsl(var(--text))]/70">
              <li className="flex items-start gap-2">
                <span className="text-[hsl(var(--primary))] mt-0.5">✓</span>
                <span>Unlimited job matches per month</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[hsl(var(--primary))] mt-0.5">✓</span>
                <span>Priority AI-powered resume optimization</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[hsl(var(--primary))] mt-0.5">✓</span>
                <span>Advanced analytics and insights</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[hsl(var(--primary))] mt-0.5">✓</span>
                <span>Personalized career coaching</span>
              </li>
            </ul>
          </div>
        )}
      </div>

      <Button
        onClick={handleManageSubscription}
        className="w-full gradient-primary hover-lift"
      >
        <ExternalLink size={16} className="mr-2" />
        Manage Subscription & Billing
      </Button>

      <p className="text-xs text-[hsl(var(--text))]/50 text-center">
        You'll be redirected to a secure billing portal to manage your subscription
      </p>
    </div>
  );
};
