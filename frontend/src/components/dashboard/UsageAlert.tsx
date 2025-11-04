import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";

export const UsageAlert = () => {
  return (
    <div className="glass-surface border-[hsl(var(--warning))] p-6 rounded-[10px] mb-6">
      <div className="flex items-start gap-4">
        <AlertCircle className="w-6 h-6 text-[hsl(var(--warning))] flex-shrink-0 mt-1" />
        <div className="flex-1">
          <h3 className="text-lg font-semibold mb-2 text-[hsl(var(--text))]">
            Monthly Match Limit Reached
          </h3>
          <p className="text-[hsl(var(--text))]/70 mb-4">
            You've reached your monthly match limit. Upgrade to unlock more opportunities.
          </p>
          <Button asChild variant="default" className="gradient-primary">
            <Link to="/pricing">Upgrade to Plus</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};
