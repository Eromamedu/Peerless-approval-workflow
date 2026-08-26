import {
  ArrowRight,
  UserRound,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import type { ApprovalRequest } from "../../types/approval";

import PriorityBadge from "../ui/PriorityBadge";
import StatusBadge from "../ui/StatusBadge";

import { formatCurrency } from "../../utils/approvalHelpers";

interface RequestTableRowProps {
  request: ApprovalRequest;
}

export default function RequestTableRow({
  request,
}: RequestTableRowProps) {
  const navigate = useNavigate();

  const handleReview = () => {
    navigate(`/requests/${request.id}`);
  };

  return (
    <tr
      className="
        group
        border-b
        border-white/[0.04]
        transition
        duration-150
        hover:bg-white/[0.035]
      "
    >
      {/* Request */}
      <td className="px-5 py-4">
        <div className="min-w-[240px]">
          <button
            type="button"
            onClick={handleReview}
            className="
              text-left
              text-sm
              font-semibold
              text-slate-100
              transition
              hover:text-cyan-300
              focus:outline-none
              focus:ring-2
              focus:ring-cyan-400/50
              focus:ring-offset-2
              focus:ring-offset-[#0b0f17]
            "
          >
            {request.title}
          </button>

          <p className="mt-1 text-xs text-slate-600">
            {request.id}
          </p>

          <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
            <UserRound
              size={13}
              aria-hidden="true"
            />

            <span>{request.requester}</span>
          </div>
        </div>
      </td>

      {/* Department */}
      <td className="px-4 py-4">
        <span className="text-sm text-slate-400">
          {request.department}
        </span>
      </td>

      {/* Amount */}
      <td className="px-4 py-4">
        <span className="whitespace-nowrap text-sm font-semibold text-slate-200">
          {formatCurrency(request.amount)}
        </span>
      </td>

      {/* Priority */}
      <td className="px-4 py-4">
        <PriorityBadge
          priority={request.priority}
        />
      </td>

      {/* Status */}
      <td className="px-4 py-4">
        <StatusBadge
          status={request.status}
        />
      </td>

      {/* Action */}
      <td className="px-5 py-4 text-right">
        <button
          type="button"
          onClick={handleReview}
          className="
            inline-flex
            items-center
            gap-1.5
            rounded-lg
            border
            border-transparent
            px-3
            py-2
            text-sm
            font-semibold
            text-cyan-400
            transition
            duration-150
            hover:border-cyan-400/10
            hover:bg-cyan-400/10
            hover:text-cyan-300
            focus:outline-none
            focus:ring-2
            focus:ring-cyan-400/50
            focus:ring-offset-2
            focus:ring-offset-[#0b0f17]
          "
        >
          Review

          <ArrowRight
            size={15}
            aria-hidden="true"
            className="
              transition-transform
              group-hover:translate-x-0.5
            "
          />
        </button>
      </td>
    </tr>
  );
}


// import {
//   ArrowRight,
//   UserRound,
// } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// import type { ApprovalRequest } from "../../types/approval";

// import PriorityBadge from "../ui/PriorityBadge";
// import StatusBadge from "../ui/StatusBadge";
// import { formatCurrency } from "../../utils/approvalHelpers";

// interface RequestTableRowProps {
//   request: ApprovalRequest;
// }

// export default function RequestTableRow({
//   request,
// }: RequestTableRowProps) {
//   const navigate = useNavigate();

//   const handleReview = () => {
//     navigate(`/requests/${request.id}`);
//   };

//   return (
//     <tr
//       className="
//         group
//         transition
//         hover:bg-slate-50
//       "
//     >
//       {/* Request */}
//       <td className="px-5 py-4">
//         <div className="min-w-[240px]">
//           <button
//             type="button"
//             onClick={handleReview}
//             className="
//               text-left
//               text-sm
//               font-semibold
//               text-slate-900
//               transition
//               hover:text-blue-700
//               focus:outline-none
//               focus:ring-2
//               focus:ring-blue-500
//               focus:ring-offset-2
//             "
//           >
//             {request.title}
//           </button>

//           <p className="mt-1 text-xs text-slate-500">
//             {request.id}
//           </p>

//           <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
//             <UserRound
//               size={13}
//               aria-hidden="true"
//             />

//             <span>{request.requester}</span>
//           </div>
//         </div>
//       </td>

//       {/* Department */}
//       <td className="px-4 py-4">
//         <span className="text-sm text-slate-700">
//           {request.department}
//         </span>
//       </td>

//       {/* Amount */}
//       <td className="px-4 py-4">
//         <span className="whitespace-nowrap text-sm font-semibold text-slate-900">
//           {formatCurrency(request.amount)}
//         </span>
//       </td>

//       {/* Priority */}
//       <td className="px-4 py-4">
//         <PriorityBadge
//           priority={request.priority}
//         />
//       </td>

//       {/* Status */}
//       <td className="px-4 py-4">
//         <StatusBadge status={request.status} />
//       </td>

//       {/* Action */}
//       <td className="px-5 py-4 text-right">
//         <button
//           type="button"
//           onClick={handleReview}
//           className="
//             inline-flex
//             items-center
//             gap-1.5
//             rounded-lg
//             px-3
//             py-2
//             text-sm
//             font-semibold
//             text-blue-700
//             transition
//             hover:bg-blue-50
//             focus:outline-none
//             focus:ring-2
//             focus:ring-blue-500
//             focus:ring-offset-2
//           "
//         >
//           Review

//           <ArrowRight
//             size={15}
//             aria-hidden="true"
//             className="
//               transition-transform
//               group-hover:translate-x-0.5
//             "
//           />
//         </button>
//       </td>
//     </tr>
//   );
// }