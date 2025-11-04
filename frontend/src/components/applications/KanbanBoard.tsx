import { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  closestCorners,
} from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { KanbanColumn } from "./KanbanColumn";
import { ApplicationCard } from "./ApplicationCard";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";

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

interface KanbanBoardProps {
  applications: Application[];
  onUpdate: () => void;
}

const columns = [
  { id: "saved", title: "Saved" },
  { id: "applied", title: "Applied" },
  { id: "interviewing", title: "Interviewing" },
  { id: "offer", title: "Offer" },
  { id: "rejected", title: "Rejected" },
];

export const KanbanBoard = ({ applications, onUpdate }: KanbanBoardProps) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [localApplications, setLocalApplications] = useState(applications);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // Check if dropping on a column
    const isOverColumn = columns.some((col) => col.id === overId);
    if (isOverColumn) {
      const newStatus = overId;
      setLocalApplications((apps) =>
        apps.map((app) =>
          app.id === activeId ? { ...app, status: newStatus } : app
        )
      );
    }
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // Determine new status
    const activeApp = localApplications.find((app) => app.id === activeId);
    if (!activeApp) return;

    const newStatus = columns.some((col) => col.id === overId)
      ? overId
      : localApplications.find((app) => app.id === overId)?.status;

    if (!newStatus || newStatus === activeApp.status) return;

    // Optimistic update
    setLocalApplications((apps) =>
      apps.map((app) =>
        app.id === activeId ? { ...app, status: newStatus } : app
      )
    );

    // Update in database
    const { error } = await supabase
      .from("applications")
      .update({ status: newStatus as "saved" | "applied" | "interviewing" | "offer" | "rejected" })
      .eq("id", activeId);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to update application status",
        variant: "destructive",
      });
      // Rollback optimistic update
      setLocalApplications(applications);
    } else {
      toast({
        title: "Success",
        description: "Application status updated",
      });
      onUpdate();
    }
  };

  const activeApplication = activeId
    ? localApplications.find((app) => app.id === activeId)
    : null;

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-6 overflow-x-auto pb-4">
        {columns.map((column) => {
          const columnApps = localApplications.filter(
            (app) => app.status === column.id
          );
          return (
            <KanbanColumn
              key={column.id}
              id={column.id}
              title={column.title}
              applications={columnApps}
              count={columnApps.length}
            />
          );
        })}
      </div>
      <DragOverlay>
        {activeApplication ? (
          <ApplicationCard
            id={activeApplication.id}
            jobTitle={activeApplication.jobs.title}
            company={activeApplication.jobs.company}
            updatedAt={activeApplication.updated_at}
            status={activeApplication.status}
          />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
};
