import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Edit } from "lucide-react";

interface SummaryStepProps {
  cvUrl: string | null;
  roles: string[];
  workStyle: string;
  industries: string[];
  goal: string;
  skills: string[];
  badgeSize: number;
  badgeFrequency: number;
  onEdit: (step: number) => void;
  onSubmit: () => void;
  onBack: () => void;
  submitting: boolean;
}

export const SummaryStep = ({
  cvUrl,
  roles,
  workStyle,
  industries,
  goal,
  skills,
  badgeSize,
  badgeFrequency,
  onEdit,
  onSubmit,
  onBack,
  submitting,
}: SummaryStepProps) => {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-[hsl(var(--text))] mb-2">
          Review Your Profile
        </h2>
        <p className="text-[hsl(var(--text))]/70">
          Make sure everything looks good before continuing
        </p>
      </div>

      <div className="space-y-4">
        {/* CV */}
        <div className="glass-surface p-4 rounded-[10px]">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-[hsl(var(--text))]">CV</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(1)}
              className="text-[hsl(var(--primary-0))]"
            >
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </Button>
          </div>
          {cvUrl && (
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-[hsl(var(--success))]" />
              <span className="text-sm text-[hsl(var(--text))]/70">CV uploaded</span>
            </div>
          )}
        </div>

        {/* Preferences */}
        <div className="glass-surface p-4 rounded-[10px]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-[hsl(var(--text))]">Preferences</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(2)}
              className="text-[hsl(var(--primary-0))]"
            >
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </Button>
          </div>
          <div className="space-y-3 text-sm">
            <div>
              <p className="text-[hsl(var(--text))]/60 mb-1">Desired Roles</p>
              <div className="flex flex-wrap gap-1">
                {roles.map((role) => (
                  <Badge key={role} variant="outline" className="text-xs">
                    {role}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[hsl(var(--text))]/60 mb-1">Work Style</p>
              <Badge variant="outline" className="text-xs">{workStyle}</Badge>
            </div>
            <div>
              <p className="text-[hsl(var(--text))]/60 mb-1">Industries</p>
              <div className="flex flex-wrap gap-1">
                {industries.map((industry) => (
                  <Badge key={industry} variant="outline" className="text-xs">
                    {industry}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[hsl(var(--text))]/60 mb-1">Primary Goal</p>
              <p className="text-[hsl(var(--text))]">{goal}</p>
            </div>
            <div>
              <p className="text-[hsl(var(--text))]/60 mb-1">Match Preferences</p>
              <div className="space-y-1">
                <p className="text-[hsl(var(--text))] text-xs">Badge Size: {badgeSize} jobs per batch</p>
                <p className="text-[hsl(var(--text))] text-xs">Frequency: Every {badgeFrequency} days</p>
              </div>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="glass-surface p-4 rounded-[10px]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-[hsl(var(--text))]">Skills</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(3)}
              className="text-[hsl(var(--primary-0))]"
            >
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </Button>
          </div>
          <div className="flex flex-wrap gap-1">
            {skills.map((skill) => (
              <Badge key={skill} variant="outline" className="text-xs">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-4">
        <Button
          onClick={onBack}
          variant="outline"
          className="flex-1 border-[hsl(var(--border))] bg-[hsl(var(--surface))]/40"
          disabled={submitting}
        >
          Back
        </Button>
        <Button
          onClick={onSubmit}
          className="flex-1 gradient-primary hover-lift"
          disabled={submitting}
        >
          {submitting ? "Completing..." : "Complete Setup"}
        </Button>
      </div>
    </div>
  );
};
