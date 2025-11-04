import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Briefcase, MapPin, CheckCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

interface JobCardProps {
  job: {
    id: string;
    title: string;
    company: string;
    location: string;
    highlights: string[];
    match_score: number;
    summary: string | null;
  };
  rating: number | null;
  applied: boolean;
  isFree: boolean;
  onRatingChange: (jobId: string, rating: number) => void;
}

export const JobCard = ({ job, rating, applied, isFree, onRatingChange }: JobCardProps) => {
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);
  const [isRating, setIsRating] = useState(false);

  const handleRating = async (stars: number) => {
    if (isRating) return;
    setIsRating(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { error } = await supabase
        .from("applications")
        .upsert({
          job_id: job.id,
          user_id: user.id,
          rating: stars,
        });

      if (error) throw error;

      onRatingChange(job.id, stars);
      toast({
        title: "Rating saved",
        description: "Your feedback helps improve future matches.",
      });
    } catch (error) {
      console.error("Error saving rating:", error);
      toast({
        title: "Error",
        description: "Failed to save rating. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsRating(false);
    }
  };

  return (
    <div className="glass-surface rounded-[10px] p-6 hover-lift transition-all duration-300 border border-[hsl(var(--border))]">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[hsl(var(--primary-0))] to-[hsl(var(--primary-1))] flex items-center justify-center">
            <Briefcase className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[hsl(var(--text))]">
              {job.title}
            </h3>
            <div className="flex items-center gap-2 text-sm text-[hsl(var(--text))]/70">
              <span>{job.company}</span>
              <span>•</span>
              <div className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                <span>{job.location}</span>
              </div>
            </div>
          </div>
        </div>
        <Badge 
          className="gradient-primary text-white border-0"
        >
          {Math.round(job.match_score)}% Match
        </Badge>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {job.highlights.map((highlight, index) => (
          <Badge key={index} variant="secondary" className="text-xs">
            {highlight}
          </Badge>
        ))}
      </div>

      <p className="text-sm text-[hsl(var(--text))]/70 mb-6">
        {job.summary || "Aura is analyzing this opportunity..."}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => handleRating(star)}
              onMouseEnter={() => setHoveredStar(star)}
              onMouseLeave={() => setHoveredStar(null)}
              disabled={isRating}
              className="transition-transform hover:scale-125 disabled:opacity-50"
            >
              <Star
                className={`w-5 h-5 transition-colors ${
                  (hoveredStar !== null ? star <= hoveredStar : rating && star <= rating)
                    ? "fill-[hsl(var(--warning))] text-[hsl(var(--warning))]"
                    : "text-[hsl(var(--text))]/30"
                }`}
              />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {applied && (
            <Badge variant="outline" className="flex items-center gap-1 text-[hsl(var(--success))]">
              <CheckCircle className="w-3 h-3" />
              Applied
            </Badge>
          )}
          <Button 
            variant="default" 
            size="sm"
            disabled={isFree}
            className="gradient-primary"
          >
            Generate Application
          </Button>
          <Button variant="secondary" size="sm">
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
};
