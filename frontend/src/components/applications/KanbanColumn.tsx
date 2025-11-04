import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Badge } from "@/components/ui/badge";
import { ApplicationCard } from "./ApplicationCard";

interface Application {
  id: string;
  job_id: string;
  status: string;
  updated_at: string;
  jobs: {
    title: string;
    company: string;
  };
}

interface KanbanColumnProps {
  id: string;
  title: string;
  applications: Application[];
  count: number;
}

export const KanbanColumn = ({ id, title, applications, count }: KanbanColumnProps) => {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div className="flex-shrink-0 w-80">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold text-[hsl(var(--text))]">{title}</h3>
        <Badge variant="secondary" className="rounded-full">
          {count}
        </Badge>
      </div>
      <div
        ref={setNodeRef}
        className={`min-h-[200px] p-4 rounded-[10px] border-2 border-dashed transition-colors ${
          isOver
            ? "border-[hsl(var(--primary))] bg-[hsl(var(--primary))]/5"
            : "border-[hsl(var(--border))] bg-[hsl(var(--bg-subtle))]/30"
        }`}
      >
        <SortableContext items={applications.map((a) => a.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-3">
            {applications.map((app) => (
              <ApplicationCard
                key={app.id}
                id={app.id}
                jobTitle={app.jobs.title}
                company={app.jobs.company}
                updatedAt={app.updated_at}
                status={app.status}
              />
            ))}
          </div>
        </SortableContext>
        {applications.length === 0 && (
          <p className="text-sm text-[hsl(var(--text))]/40 text-center py-8">
            No applications yet
          </p>
        )}
      </div>
    </div>
  );
};
