import {
  Building2,
  CalendarDays,
  Mail,
  UserRound,
  WalletCards,
} from "lucide-react";

import type { ApprovalRequest } from "../../types/approval";

import PriorityBadge from "../ui/PriorityBadge";
import StatusBadge from "../ui/StatusBadge";

import { formatCurrency } from "../../utils/approvalHelpers";

interface RequestDetailsProps {
  request: ApprovalRequest;
}

export default function RequestDetails({
  request,
}: RequestDetailsProps) {
  return (
    <section
      aria-labelledby="request-details-heading"
      className="
        rounded-xl
        border
        border-white/10
        bg-white/[0.035]
        shadow-xl
        shadow-black/10
        backdrop-blur-xl
      "
    >
      {/* Header */}
      <div
        className="
          border-b
          border-white/10
          px-5
          py-5
          sm:px-6
        "
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">
              {request.id}
            </p>

            <h2
              id="request-details-heading"
              className="
                mt-1
                text-xl
                font-bold
                text-white
              "
            >
              {request.title}
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Submitted by {request.requester} on{" "}
              {request.submittedAt}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge
              status={request.status}
            />

            <PriorityBadge
              priority={request.priority}
            />
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="grid gap-px border-b border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
        <InfoItem
          icon={Building2}
          label="Department"
          value={request.department}
        />

        <InfoItem
          icon={UserRound}
          label="Requester"
          value={request.requester}
        />

        <InfoItem
          icon={WalletCards}
          label="Amount"
          value={formatCurrency(
            request.amount
          )}
        />

        <InfoItem
          icon={CalendarDays}
          label="Submitted"
          value={request.submittedAt}
        />
      </div>

      {/* Requester contact */}
      <div className="border-b border-white/10 px-5 py-5 sm:px-6">
        <h3 className="text-sm font-semibold text-white">
          Requester contact
        </h3>

        <div className="mt-3 flex items-center gap-2 text-sm text-slate-400">
          <Mail
            size={16}
            className="text-slate-600"
            aria-hidden="true"
          />

          <a
            href={`mailto:${request.requesterEmail}`}
            className="
              transition
              hover:text-cyan-300
              focus:outline-none
              focus:ring-2
              focus:ring-cyan-400/50
            "
          >
            {request.requesterEmail}
          </a>
        </div>
      </div>

      {/* Description */}
      <div className="px-5 py-5 sm:px-6">
        <h3 className="text-sm font-semibold text-white">
          Request description
        </h3>

        <p className="mt-2 text-sm leading-7 text-slate-400">
          {request.description}
        </p>
      </div>
    </section>
  );
}

interface InfoItemProps {
  icon: React.ElementType;
  label: string;
  value: string;
}

function InfoItem({
  icon: Icon,
  label,
  value,
}: InfoItemProps) {
  return (
    <div className="bg-[#0b0f17] px-5 py-4">
      <div className="flex items-center gap-2">
        <Icon
          size={16}
          className="text-slate-600"
          aria-hidden="true"
        />

        <span className="text-xs font-medium text-slate-500">
          {label}
        </span>
      </div>

      <p className="mt-2 text-sm font-semibold text-slate-200">
        {value}
      </p>
    </div>
  );
}

// import {
//   Building2,
//   CalendarDays,
//   Mail,
//   UserRound,
//   WalletCards,
// } from "lucide-react";

// import type { ApprovalRequest } from "../../types/approval";

// import PriorityBadge from "../ui/PriorityBadge";
// import StatusBadge from "../ui/StatusBadge";

// import { formatCurrency } from "../../utils/approvalHelpers";

// interface RequestDetailsProps {
//   request: ApprovalRequest;
// }

// export default function RequestDetails({
//   request,
// }: RequestDetailsProps) {
//   return (
//     <section
//       aria-labelledby="request-details-heading"
//       className="
//         rounded-xl
//         border
//         border-slate-200
//         bg-white
//         shadow-sm
//       "
//     >
//       {/* Header */}
//       <div
//         className="
//           border-b
//           border-slate-200
//           px-5
//           py-5
//           sm:px-6
//         "
//       >
//         <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
//           <div>
//             <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
//               {request.id}
//             </p>

//             <h2
//               id="request-details-heading"
//               className="
//                 mt-1
//                 text-xl
//                 font-bold
//                 text-slate-900
//               "
//             >
//               {request.title}
//             </h2>

//             <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
//               Submitted by {request.requester} on{" "}
//               {request.submittedAt}
//             </p>
//           </div>

//           <div className="flex flex-wrap items-center gap-2">
//             <StatusBadge
//               status={request.status}
//             />

//             <PriorityBadge
//               priority={request.priority}
//             />
//           </div>
//         </div>
//       </div>

//       {/* Summary */}
//       <div className="grid gap-px border-b border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
//         <InfoItem
//           icon={Building2}
//           label="Department"
//           value={request.department}
//         />

//         <InfoItem
//           icon={UserRound}
//           label="Requester"
//           value={request.requester}
//         />

//         <InfoItem
//           icon={WalletCards}
//           label="Amount"
//           value={formatCurrency(
//             request.amount
//           )}
//         />

//         <InfoItem
//           icon={CalendarDays}
//           label="Submitted"
//           value={request.submittedAt}
//         />
//       </div>

//       {/* Requester contact */}
//       <div className="border-b border-slate-200 px-5 py-5 sm:px-6">
//         <h3 className="text-sm font-semibold text-slate-900">
//           Requester contact
//         </h3>

//         <div className="mt-3 flex items-center gap-2 text-sm text-slate-600">
//           <Mail
//             size={16}
//             className="text-slate-400"
//             aria-hidden="true"
//           />

//           <a
//             href={`mailto:${request.requesterEmail}`}
//             className="
//               transition
//               hover:text-blue-700
//               focus:outline-none
//               focus:ring-2
//               focus:ring-blue-500
//             "
//           >
//             {request.requesterEmail}
//           </a>
//         </div>
//       </div>

//       {/* Description */}
//       <div className="px-5 py-5 sm:px-6">
//         <h3 className="text-sm font-semibold text-slate-900">
//           Request description
//         </h3>

//         <p className="mt-2 text-sm leading-7 text-slate-600">
//           {request.description}
//         </p>
//       </div>
//     </section>
//   );
// }

// interface InfoItemProps {
//   icon: React.ElementType;
//   label: string;
//   value: string;
// }

// function InfoItem({
//   icon: Icon,
//   label,
//   value,
// }: InfoItemProps) {
//   return (
//     <div className="bg-white px-5 py-4">
//       <div className="flex items-center gap-2">
//         <Icon
//           size={16}
//           className="text-slate-400"
//           aria-hidden="true"
//         />

//         <span className="text-xs font-medium text-slate-500">
//           {label}
//         </span>
//       </div>

//       <p className="mt-2 text-sm font-semibold text-slate-900">
//         {value}
//       </p>
//     </div>
//   );
// }