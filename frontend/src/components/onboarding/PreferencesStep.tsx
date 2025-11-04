import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";

interface PreferencesStepProps {
  roles: string[];
  workStyle: string;
  industries: string[];
  goal: string;
  badgeSize: number;
  badgeFrequency: number;
  onUpdate: (data: { roles: string[]; workStyle: string; industries: string[]; goal: string; badgeSize: number; badgeFrequency: number }) => void;
  onNext: () => void;
  onBack: () => void;
}

export const PreferencesStep = ({
  roles,
  workStyle,
  industries,
  goal,
  badgeSize,
  badgeFrequency,
  onUpdate,
  onNext,
  onBack,
}: PreferencesStepProps) => {
  const [roleInput, setRoleInput] = useState("");
  const [industryInput, setIndustryInput] = useState("");

  const addRole = () => {
    if (roleInput.trim() && !roles.includes(roleInput.trim())) {
      onUpdate({ roles: [...roles, roleInput.trim()], workStyle, industries, goal, badgeSize, badgeFrequency });
      setRoleInput("");
    }
  };

  const removeRole = (role: string) => {
    onUpdate({ roles: roles.filter(r => r !== role), workStyle, industries, goal, badgeSize, badgeFrequency });
  };

  const addIndustry = () => {
    if (industryInput.trim() && !industries.includes(industryInput.trim())) {
      onUpdate({ roles, workStyle, industries: [...industries, industryInput.trim()], goal, badgeSize, badgeFrequency });
      setIndustryInput("");
    }
  };

  const removeIndustry = (industry: string) => {
    onUpdate({ roles, workStyle, industries: industries.filter(i => i !== industry), goal, badgeSize, badgeFrequency });
  };

  const workStyles = ["Remote", "Hybrid", "On-site"];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-[hsl(var(--text))] mb-2">
          Your Preferences
        </h2>
        <p className="text-[hsl(var(--text))]/70">
          Tell us about your ideal career path
        </p>
      </div>

      <div className="space-y-4">
        {/* Desired Roles */}
        <div className="space-y-2">
          <Label>Desired Roles</Label>
          <div className="flex gap-2">
            <Input
              value={roleInput}
              onChange={(e) => setRoleInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addRole())}
              placeholder="e.g., Software Engineer"
              className="glass-surface border-[hsl(var(--border))]"
            />
            <Button onClick={addRole} type="button">Add</Button>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {roles.map((role) => (
              <Badge key={role} className="gradient-primary">
                {role}
                <X
                  className="w-3 h-3 ml-2 cursor-pointer"
                  onClick={() => removeRole(role)}
                />
              </Badge>
            ))}
          </div>
        </div>

        {/* Work Style */}
        <div className="space-y-2">
          <Label>Work Style</Label>
          <div className="grid grid-cols-3 gap-2">
            {workStyles.map((style) => (
              <Button
                key={style}
                type="button"
                variant={workStyle === style ? "default" : "outline"}
                onClick={() => onUpdate({ roles, workStyle: style, industries, goal, badgeSize, badgeFrequency })}
                className={workStyle === style ? "gradient-primary" : "border-[hsl(var(--border))]"}
              >
                {style}
              </Button>
            ))}
          </div>
        </div>

        {/* Industries */}
        <div className="space-y-2">
          <Label>Industries</Label>
          <div className="flex gap-2">
            <Input
              value={industryInput}
              onChange={(e) => setIndustryInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addIndustry())}
              placeholder="e.g., Technology"
              className="glass-surface border-[hsl(var(--border))]"
            />
            <Button onClick={addIndustry} type="button">Add</Button>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {industries.map((industry) => (
              <Badge key={industry} className="gradient-primary">
                {industry}
                <X
                  className="w-3 h-3 ml-2 cursor-pointer"
                  onClick={() => removeIndustry(industry)}
                />
              </Badge>
            ))}
          </div>
        </div>

        {/* Primary Goal */}
        <div className="space-y-2">
          <Label>Primary Goal</Label>
          <Input
            value={goal}
            onChange={(e) => onUpdate({ roles, workStyle, industries, goal: e.target.value, badgeSize, badgeFrequency })}
            placeholder="What do you want to achieve?"
            className="glass-surface border-[hsl(var(--border))]"
          />
        </div>

        {/* Badge Size */}
        <div className="space-y-2">
          <Label>Badge Size (jobs per batch)</Label>
          <div className="grid grid-cols-3 gap-2">
            {[2, 4, 6].map((size) => (
              <Button
                key={size}
                type="button"
                variant={badgeSize === size ? "default" : "outline"}
                onClick={() => onUpdate({ roles, workStyle, industries, goal, badgeSize: size, badgeFrequency })}
                className={badgeSize === size ? "gradient-primary" : "border-[hsl(var(--border))]"}
              >
                {size} jobs
              </Button>
            ))}
          </div>
          <p className="text-xs text-[hsl(var(--text))]/60">
            How many job matches do you want to see at once?
          </p>
        </div>

        {/* Badge Frequency */}
        <div className="space-y-2">
          <Label>Badge Frequency (days)</Label>
          <Input
            type="number"
            min="1"
            max="30"
            value={badgeFrequency}
            onChange={(e) => onUpdate({ roles, workStyle, industries, goal, badgeSize, badgeFrequency: parseInt(e.target.value) || 7 })}
            className="glass-surface border-[hsl(var(--border))]"
          />
          <p className="text-xs text-[hsl(var(--text))]/60">
            How often do you want to receive new batches? (1-30 days)
          </p>
        </div>
      </div>

      <div className="flex gap-4">
        <Button
          onClick={onBack}
          variant="outline"
          className="flex-1 border-[hsl(var(--border))] bg-[hsl(var(--surface))]/40"
        >
          Back
        </Button>
        <Button
          onClick={onNext}
          disabled={roles.length === 0 || !workStyle || industries.length === 0 || !goal}
          className="flex-1 gradient-primary hover-lift"
        >
          Next
        </Button>
      </div>
    </div>
  );
};
