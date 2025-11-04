import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  gradient: string;
}

export const StatsCard = ({ title, value, icon: Icon, gradient }: StatsCardProps) => {
  return (
    <Card className="glass-surface hover-lift">
      <CardHeader className="pb-3">
        <div className={`w-10 h-10 rounded-full ${gradient} flex items-center justify-center mb-3`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <CardTitle className="text-sm font-medium text-[hsl(var(--text))]/70">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-[hsl(var(--text))]">
          {value}
        </div>
      </CardContent>
    </Card>
  );
};
