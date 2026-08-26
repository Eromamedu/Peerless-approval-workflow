import type { RequestPriority } from "../../types/approval";

interface PriorityBadgeProps {
  priority: RequestPriority;
}

export default function PriorityBadge({
  priority,
}: PriorityBadgeProps) {
  const styles: Record<RequestPriority, string> = {
    High: "text-red-700",
    Medium: "text-amber-700",
    Low: "text-slate-600",
  };

  return (
    <span
      className={`
        text-xs
        font-semibold
        ${styles[priority]}
      `}
    >
      {priority}
    </span>
  );
}