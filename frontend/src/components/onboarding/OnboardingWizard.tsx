import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { WelcomeStep } from "./WelcomeStep";
import { CVUploadStep } from "./CVUploadStep";
import { PreferencesStep } from "./PreferencesStep";
import { SkillsStep } from "./SkillsStep";
import { SummaryStep } from "./SummaryStep";

interface OnboardingData {
  cvUrl: string | null;
  roles: string[];
  workStyle: string;
  industries: string[];
  goal: string;
  skills: string[];
  badgeSize: number;
  badgeFrequency: number;
}

export const OnboardingWizard = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const [data, setData] = useState<OnboardingData>({
    cvUrl: null,
    roles: [],
    workStyle: "",
    industries: [],
    goal: "",
    skills: [],
    badgeSize: 2,
    badgeFrequency: 7,
  });

  const totalSteps = 5;
  const progressPercentage = ((currentStep + 1) / totalSteps) * 100;

  const handleSubmit = async () => {
    setSubmitting(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { error } = await supabase
        .from('user_profiles')
        .update({
          cv_url: data.cvUrl,
          roles: data.roles,
          work_style: data.workStyle,
          industries: data.industries,
          goal: data.goal,
          skills: data.skills,
          badge_size: data.badgeSize,
          badge_frequency: data.badgeFrequency,
          onboarding_completed: true,
        })
        .eq('user_id', user.id);

      if (error) throw error;

      toast({
        title: "Profile completed",
        description: "Welcome to Aura! Let's find your future.",
      });

      navigate("/dashboard");
    } catch (error: any) {
      toast({
        title: "Error saving profile",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <WelcomeStep onNext={() => setCurrentStep(1)} />;
      case 1:
        return (
          <CVUploadStep
            cvUrl={data.cvUrl}
            onCvUpload={(url) => setData({ ...data, cvUrl: url })}
            onNext={() => setCurrentStep(2)}
            onBack={() => setCurrentStep(0)}
          />
        );
      case 2:
        return (
          <PreferencesStep
            roles={data.roles}
            workStyle={data.workStyle}
            industries={data.industries}
            goal={data.goal}
            badgeSize={data.badgeSize}
            badgeFrequency={data.badgeFrequency}
            onUpdate={(prefs) => setData({ ...data, ...prefs })}
            onNext={() => setCurrentStep(3)}
            onBack={() => setCurrentStep(1)}
          />
        );
      case 3:
        return (
          <SkillsStep
            skills={data.skills}
            onUpdate={(skills) => setData({ ...data, skills })}
            onNext={() => setCurrentStep(4)}
            onBack={() => setCurrentStep(2)}
          />
        );
      case 4:
        return (
          <SummaryStep
            cvUrl={data.cvUrl}
            roles={data.roles}
            workStyle={data.workStyle}
            industries={data.industries}
            goal={data.goal}
            skills={data.skills}
            badgeSize={data.badgeSize}
            badgeFrequency={data.badgeFrequency}
            onEdit={(step) => setCurrentStep(step)}
            onSubmit={handleSubmit}
            onBack={() => setCurrentStep(3)}
            submitting={submitting}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Progress bar */}
      <div className="mb-8">
        <div className="h-2 bg-[hsl(var(--surface))] rounded-full overflow-hidden">
          <div
            className="h-full bg-[hsl(var(--success))] transition-all duration-500 shadow-[0_0_10px_hsl(var(--success))]"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        <p className="text-sm text-[hsl(var(--text))]/60 mt-2 text-center">
          Step {currentStep + 1} of {totalSteps}
        </p>
      </div>

      {/* Step content */}
      <div className="glass-surface p-8 animate-fade-in">
        {renderStep()}
      </div>
    </div>
  );
};
