import { Progress } from "@/components/ui/progress";

interface UsageIndicatorProps {
  used: number;
  limit: number;
}

export const UsageIndicator = ({ used, limit }: UsageIndicatorProps) => {
  const percentage = (used / limit) * 100;

  return (
    <div className="glass-surface p-6 rounded-[10px] mb-6">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-[hsl(var(--text))]">
          Monthly Matches
        </span>
        <span className="text-sm text-[hsl(var(--text))]/70">
          {used} of {limit} used
        </span>
      </div>
      <Progress 
        value={percentage} 
        className="h-2 bg-[hsl(var(--bg-subtle))]"
      />
    </div>
  );
};
