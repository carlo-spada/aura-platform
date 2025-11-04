import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { X, Plus } from "lucide-react";

interface PreferencesSettingsProps {
  profile: {
    user_id: string;
    roles?: string[];
    work_style?: string;
    industries?: string[];
    skills?: string[];
    goal?: string;
    badge_size?: number;
    badge_frequency?: number;
  };
  onUpdate: () => void;
}

export const PreferencesSettings = ({ profile, onUpdate }: PreferencesSettingsProps) => {
  const [roles, setRoles] = useState<string[]>(profile.roles || []);
  const [roleInput, setRoleInput] = useState("");
  const [workStyle, setWorkStyle] = useState(profile.work_style || "");
  const [industries, setIndustries] = useState<string[]>(profile.industries || []);
  const [industryInput, setIndustryInput] = useState("");
  const [skills, setSkills] = useState<string[]>(profile.skills || []);
  const [skillInput, setSkillInput] = useState("");
  const [goal, setGoal] = useState(profile.goal || "");
  const [badgeSize, setBadgeSize] = useState(profile.badge_size || 2);
  const [saving, setSaving] = useState(false);

  const addRole = () => {
    if (roleInput.trim() && !roles.includes(roleInput.trim())) {
      setRoles([...roles, roleInput.trim()]);
      setRoleInput("");
    }
  };

  const removeRole = (role: string) => {
    setRoles(roles.filter((r) => r !== role));
  };

  const addIndustry = () => {
    if (industryInput.trim() && !industries.includes(industryInput.trim())) {
      setIndustries([...industries, industryInput.trim()]);
      setIndustryInput("");
    }
  };

  const removeIndustry = (industry: string) => {
    setIndustries(industries.filter((i) => i !== industry));
  };

  const addSkill = () => {
    if (skillInput.trim() && !skills.includes(skillInput.trim())) {
      setSkills([...skills, skillInput.trim()]);
      setSkillInput("");
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const { error } = await supabase
        .from("user_profiles")
        .update({
          roles,
          work_style: workStyle,
          industries,
          skills,
          goal,
          badge_size: badgeSize,
        })
        .eq("user_id", profile.user_id);

      if (error) throw error;

      toast({
        title: "Preferences updated",
        description: "Your career preferences have been saved",
      });
      onUpdate();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update preferences",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label>Desired Roles</Label>
        <div className="flex gap-2">
          <Input
            value={roleInput}
            onChange={(e) => setRoleInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addRole()}
            placeholder="Add a role"
          />
          <Button onClick={addRole} size="icon" variant="outline">
            <Plus size={16} />
          </Button>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {roles.map((role) => (
            <Badge key={role} variant="secondary" className="gap-1">
              {role}
              <X
                size={14}
                className="cursor-pointer"
                onClick={() => removeRole(role)}
              />
            </Badge>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label>Work Style</Label>
        <div className="grid grid-cols-3 gap-2">
          {["Remote", "Hybrid", "On-site"].map((style) => (
            <Button
              key={style}
              variant={workStyle === style ? "default" : "outline"}
              onClick={() => setWorkStyle(style)}
              className={workStyle === style ? "gradient-primary" : ""}
            >
              {style}
            </Button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label>Industries</Label>
        <div className="flex gap-2">
          <Input
            value={industryInput}
            onChange={(e) => setIndustryInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addIndustry()}
            placeholder="Add an industry"
          />
          <Button onClick={addIndustry} size="icon" variant="outline">
            <Plus size={16} />
          </Button>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {industries.map((industry) => (
            <Badge key={industry} variant="secondary" className="gap-1">
              {industry}
              <X
                size={14}
                className="cursor-pointer"
                onClick={() => removeIndustry(industry)}
              />
            </Badge>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label>Skills</Label>
        <div className="flex gap-2">
          <Input
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addSkill()}
            placeholder="Add a skill"
          />
          <Button onClick={addSkill} size="icon" variant="outline">
            <Plus size={16} />
          </Button>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          {skills.map((skill) => (
            <Badge key={skill} variant="secondary" className="gap-1">
              {skill}
              <X
                size={14}
                className="cursor-pointer"
                onClick={() => removeSkill(skill)}
              />
            </Badge>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="goal">Primary Goal</Label>
        <Input
          id="goal"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="e.g., Find a senior role in 3 months"
        />
      </div>

      <div className="space-y-2">
        <Label>Application Batch Size</Label>
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((size) => (
            <Button
              key={size}
              variant={badgeSize === size ? "default" : "outline"}
              onClick={() => setBadgeSize(size)}
              className={badgeSize === size ? "gradient-primary" : ""}
            >
              {size} {size === 1 ? "job" : "jobs"}
            </Button>
          ))}
        </div>
      </div>

      <Button
        onClick={handleSave}
        disabled={saving}
        className="gradient-primary hover-lift"
      >
        {saving ? "Saving..." : "Save Preferences"}
      </Button>
    </div>
  );
};
