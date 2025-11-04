import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";

interface SkillsStepProps {
  skills: string[];
  onUpdate: (skills: string[]) => void;
  onNext: () => void;
  onBack: () => void;
}

export const SkillsStep = ({ skills, onUpdate, onNext, onBack }: SkillsStepProps) => {
  const [skillInput, setSkillInput] = useState("");

  const addSkill = () => {
    if (skillInput.trim() && !skills.includes(skillInput.trim())) {
      onUpdate([...skills, skillInput.trim()]);
      setSkillInput("");
    }
  };

  const removeSkill = (skill: string) => {
    onUpdate(skills.filter(s => s !== skill));
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-[hsl(var(--text))] mb-2">
          Your Skills
        </h2>
        <p className="text-[hsl(var(--text))]/70">
          List your key skills
        </p>
        <p className="text-sm text-[hsl(var(--text))]/60 mt-2">
          Aura will also analyze your CV for additional skills
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label>Add Skills</Label>
          <div className="flex gap-2">
            <Input
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
              placeholder="e.g., JavaScript, Project Management"
              className="glass-surface border-[hsl(var(--border))]"
            />
            <Button onClick={addSkill} type="button">Add</Button>
          </div>
        </div>

        <div className="min-h-[120px] glass-surface p-4 rounded-[10px]">
          <div className="flex flex-wrap gap-2">
            {skills.length === 0 ? (
              <p className="text-[hsl(var(--text))]/60 text-sm">
                No skills added yet. Add your first skill above.
              </p>
            ) : (
              skills.map((skill) => (
                <Badge key={skill} className="gradient-primary">
                  {skill}
                  <X
                    className="w-3 h-3 ml-2 cursor-pointer"
                    onClick={() => removeSkill(skill)}
                  />
                </Badge>
              ))
            )}
          </div>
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
          disabled={skills.length === 0}
          className="flex-1 gradient-primary hover-lift"
        >
          Next
        </Button>
      </div>
    </div>
  );
};
