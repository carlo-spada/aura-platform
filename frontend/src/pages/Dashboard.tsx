import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppShell } from "@/components/shell/AppShell";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { UsageAlert } from "@/components/dashboard/UsageAlert";
import { UsageIndicator } from "@/components/dashboard/UsageIndicator";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { JobCard } from "@/components/dashboard/JobCard";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { Skeleton } from "@/components/ui/skeleton";
import { Target, TrendingUp, CheckCircle, Percent } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface UserProfile {
  subscription_tier: string;
  subscription_status: string;
  monthly_job_matches_limit: number;
  monthly_job_matches_used: number;
  badge_size: number;
}

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  highlights: string[];
  match_score: number;
  summary: string | null;
}

interface Application {
  job_id: string;
  rating: number | null;
  applied: boolean;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Record<string, Application>>({});

  useEffect(() => {
    const checkAuthAndFetch = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate("/auth/login");
        return;
      }

      // Fetch user profile
      const { data: profileData, error: profileError } = await supabase
        .from("user_profiles")
        .select("*")
        .eq("user_id", user.id)
        .single();

      if (profileError) {
        console.error("Error fetching profile:", profileError);
        toast({
          title: "Error",
          description: "Failed to load profile data.",
          variant: "destructive",
        });
        setLoading(false);
        return;
      }

      if (!profileData.onboarding_completed) {
        navigate("/onboarding");
        return;
      }

      setProfile(profileData);

      // Fetch jobs
      const { data: jobsData, error: jobsError } = await supabase
        .from("jobs")
        .select("*")
        .order("match_score", { ascending: false })
        .limit(profileData.badge_size);

      if (jobsError) {
        console.error("Error fetching jobs:", jobsError);
      } else {
        setJobs(jobsData || []);
      }

      // Fetch applications
      const { data: appsData, error: appsError } = await supabase
        .from("applications")
        .select("*")
        .eq("user_id", user.id);

      if (appsError) {
        console.error("Error fetching applications:", appsError);
      } else {
        const appsMap: Record<string, Application> = {};
        appsData?.forEach((app) => {
          appsMap[app.job_id] = app;
        });
        setApplications(appsMap);
      }

      setLoading(false);
    };

    checkAuthAndFetch();
  }, [navigate]);

  const handleRatingChange = (jobId: string, rating: number) => {
    setApplications((prev) => ({
      ...prev,
      [jobId]: { ...prev[jobId], job_id: jobId, rating, applied: prev[jobId]?.applied || false },
    }));
  };

  const totalMatches = jobs.length;
  const appliedCount = Object.values(applications).filter((app) => app.applied).length;
  const ratedCount = Object.values(applications).filter((app) => app.rating).length;
  const avgMatchScore = jobs.length > 0
    ? Math.round(jobs.reduce((sum, job) => sum + job.match_score, 0) / jobs.length)
    : 0;

  const isLimitReached = profile && profile.monthly_job_matches_used >= profile.monthly_job_matches_limit;
  const isFree = profile?.subscription_tier === "free";

  if (loading) {
    return (
      <AppShell>
        <div className="space-y-6">
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-24 w-full" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-32 w-full" />
            ))}
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-4xl font-bold mb-2 text-[hsl(var(--text))]">
            <span className="relative inline-block after:content-[''] after:absolute after:w-full after:h-0.5 after:bottom-0 after:left-0 after:bg-gradient-to-r after:from-[hsl(var(--primary-0))] after:to-[hsl(var(--primary-1))]">
              Welcome back
            </span>
          </h1>
          <p className="text-[hsl(var(--text))]/70 text-lg">
            Your personalized job matches await
          </p>
        </div>

        {isLimitReached && isFree && <UsageAlert />}

        <UsageIndicator
          used={profile?.monthly_job_matches_used || 0}
          limit={profile?.monthly_job_matches_limit || 6}
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Total Matches"
            value={totalMatches}
            icon={Target}
            gradient="bg-gradient-to-br from-[hsl(var(--primary-0))] to-[hsl(var(--primary-1))]"
          />
          <StatsCard
            title="Applied"
            value={appliedCount}
            icon={CheckCircle}
            gradient="bg-gradient-to-br from-[hsl(var(--success))] to-[hsl(var(--progress))]"
          />
          <StatsCard
            title="Rated"
            value={ratedCount}
            icon={TrendingUp}
            gradient="bg-gradient-to-br from-[hsl(var(--primary-1))] to-[hsl(var(--progress))]"
          />
          <StatsCard
            title="Avg Match"
            value={`${avgMatchScore}%`}
            icon={Percent}
            gradient="bg-gradient-to-br from-[hsl(var(--warning))] to-[hsl(var(--primary-0))]"
          />
        </div>

        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-[hsl(var(--text))]">
            Your Matches
          </h2>
          <div className="flex gap-3">
            <Button
              variant="secondary"
              onClick={() => navigate("/settings")}
            >
              Update Preferences
            </Button>
            <Button
              variant="default"
              disabled={isLimitReached}
              className="gradient-primary"
            >
              Find New Matches
            </Button>
          </div>
        </div>

        {jobs.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid gap-6">
            {jobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                rating={applications[job.id]?.rating || null}
                applied={applications[job.id]?.applied || false}
                isFree={isFree}
                onRatingChange={handleRatingChange}
              />
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
};

export default Dashboard;
