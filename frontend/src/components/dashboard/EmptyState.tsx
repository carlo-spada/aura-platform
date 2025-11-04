import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export const EmptyState = () => {
  return (
    <div className="glass-surface rounded-[10px] p-12 text-center">
      <div className="flex justify-center mb-6">
        <div className="w-24 h-24 rounded-full bg-[hsl(var(--bg-subtle))] flex items-center justify-center">
          <SearchX className="w-12 h-12 text-[hsl(var(--text))]/30" />
        </div>
      </div>
      <h3 className="text-xl font-semibold mb-2 text-[hsl(var(--text))]">
        No New Matches Yet
      </h3>
      <p className="text-[hsl(var(--text))]/70 mb-4">
        Update your preferences or check back soon.
      </p>
      <p className="text-sm text-[hsl(var(--text))]/50 mb-6">
        In any case, we'll notify you as soon as your next batch is ready.
      </p>
      <Button asChild variant="secondary">
        <Link to="/settings">Update Preferences</Link>
      </Button>
    </div>
  );
};
