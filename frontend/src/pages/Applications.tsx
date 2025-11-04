import { useEffect, useState } from "react";
import { AppShell } from "@/components/shell/AppShell";
import { KanbanBoard } from "@/components/applications/KanbanBoard";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

const Applications = () => {
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchApplications = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from("applications")
        .select(`
          id,
          job_id,
          status,
          updated_at,
          jobs (
            title,
            company
          )
        `)
        .eq("user_id", user.id)
        .order("updated_at", { ascending: false });

      if (error) throw error;
      setApplications(data || []);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load applications",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Applications</h1>
          <p className="text-[hsl(var(--text))]/70 mt-1">
            Manage and track your applications
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="animate-spin text-[hsl(var(--primary))]" size={32} />
          </div>
        ) : applications.length === 0 ? (
          <div className="glass-surface p-12 rounded-[10px] text-center">
            <p className="text-[hsl(var(--text))]/70">
              No applications yet. Start applying to jobs to track your progress here.
            </p>
          </div>
        ) : (
          <KanbanBoard applications={applications} onUpdate={fetchApplications} />
        )}
      </div>
    </AppShell>
  );
};

export default Applications;
