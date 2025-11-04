import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GripVertical } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface ApplicationCardProps {
  id: string;
  jobTitle: string;
  company: string;
  updatedAt: string;
  status: string;
}

const statusColors = {
  saved: "hsl(var(--primary))",
  applied: "hsl(var(--chart-2))",
  interviewing: "hsl(var(--chart-3))",
  offer: "#00B37E",
  rejected: "#E74C3C",
};

export const ApplicationCard = ({
  id,
  jobTitle,
  company,
  updatedAt,
  status,
}: ApplicationCardProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    borderLeftColor: statusColors[status as keyof typeof statusColors],
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`${isDragging ? "opacity-50 scale-105" : ""}`}
    >
      <Card className="glass-surface border-l-4 hover-lift cursor-grab active:cursor-grabbing">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing mt-1">
              <GripVertical size={16} className="text-[hsl(var(--text))]/40" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-[hsl(var(--text))] truncate">
                {jobTitle}
              </h3>
              <p className="text-sm text-[hsl(var(--text))]/70 truncate">
                {company}
              </p>
              <p className="text-xs text-[hsl(var(--text))]/50 mt-2">
                Updated {formatDistanceToNow(new Date(updatedAt), { addSuffix: true })}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
