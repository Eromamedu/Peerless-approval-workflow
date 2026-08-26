import type { RequestStatus } from "../../types/approval";

interface StatusBadgeProps {
  status: RequestStatus;
}

export default function StatusBadge({
  status,
}: StatusBadgeProps) {
  const styles: Record<RequestStatus, string> = {
    "Pending Review":
      "bg-blue-50 text-blue-700 ring-blue-600/20",

    Approved:
      "bg-emerald-50 text-emerald-700 ring-emerald-600/20",

    Rejected:
      "bg-red-50 text-red-700 ring-red-600/20",

    Returned:
      "bg-amber-50 text-amber-700 ring-amber-600/20",
  };

  const labels: Record<RequestStatus, string> = {
    "Pending Review": "Pending Review",
    Approved: "Approved",
    Rejected: "Rejected",
    Returned: "Returned",
  };

  return (
    <span
      className={`
        inline-flex
        items-center
        gap-1.5
        rounded-full
        px-2.5
        py-1
        text-xs
        font-semibold
        ring-1
        ring-inset
        ${styles[status]}
      `}
    >
      <span
        className="h-1.5 w-1.5 rounded-full bg-current"
        aria-hidden="true"
      />

      {labels[status]}
    </span>
  );
}