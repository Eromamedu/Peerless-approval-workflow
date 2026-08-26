import { FileSearch } from "lucide-react";

import type { ApprovalRequest } from "../../types/approval";
import RequestTableRow from "./RequestTableRow";

interface RequestTableProps {
  requests: ApprovalRequest[];
}

export default function RequestTable({
  requests,
}: RequestTableProps) {
  if (requests.length === 0) {
    return (
      <div
        className="
          flex
          min-h-[280px]
          flex-col
          items-center
          justify-center
          rounded-xl
          border
          border-white/10
          bg-white/[0.035]
          px-6
          py-12
          text-center
          shadow-xl
          shadow-black/10
        "
      >
        <div
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            border
            border-white/10
            bg-white/[0.05]
            text-slate-500
          "
        >
          <FileSearch
            size={22}
            aria-hidden="true"
          />
        </div>

        <h3 className="mt-4 text-sm font-semibold text-white">
          No requests found
        </h3>

        <p className="mt-1 max-w-sm text-sm leading-6 text-slate-500">
          No approval requests match your current
          search or filter selections.
        </p>
      </div>
    );
  }

  return (
    <div
      className="
        overflow-hidden
        rounded-xl
        border
        border-white/10
        bg-[#0b0f17]
      "
    >
      {/* Horizontal scrolling on smaller screens */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[950px] border-collapse">
          <caption className="sr-only">
            Approval requests
          </caption>

          <thead>
            <tr className="border-b border-white/10 bg-white/[0.035]">
              <th
                scope="col"
                className="
                  px-5
                  py-3.5
                  text-left
                  text-xs
                  font-semibold
                  uppercase
                  tracking-wide
                  text-slate-500
                "
              >
                Request
              </th>

              <th
                scope="col"
                className="
                  px-4
                  py-3.5
                  text-left
                  text-xs
                  font-semibold
                  uppercase
                  tracking-wide
                  text-slate-500
                "
              >
                Department
              </th>

              <th
                scope="col"
                className="
                  px-4
                  py-3.5
                  text-left
                  text-xs
                  font-semibold
                  uppercase
                  tracking-wide
                  text-slate-500
                "
              >
                Amount
              </th>

              <th
                scope="col"
                className="
                  px-4
                  py-3.5
                  text-left
                  text-xs
                  font-semibold
                  uppercase
                  tracking-wide
                  text-slate-500
                "
              >
                Priority
              </th>

              <th
                scope="col"
                className="
                  px-10
                  py-3.5
                  text-left
                  text-xs
                  font-semibold
                  uppercase
                  tracking-wide
                  text-slate-500
                "
              >
                Status
              </th>

              <th
                scope="col"
                className="
                  px-12
                  py-3.5
                  text-right
                  text-xs
                  font-semibold
                  uppercase
                  tracking-wide
                  text-slate-500
                "
              >
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/[0.06]">
            {requests.map((request) => (
              <RequestTableRow
                key={request.id}
                request={request}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Table footer */}
      <div
        className="
          border-t
          border-white/[0.08]
          bg-white/[0.02]
          px-5
          py-3
        "
      >
        <p className="text-xs text-slate-500">
          Showing{" "}
          <span className="font-semibold text-slate-300">
            {requests.length}
          </span>{" "}
          request
          {requests.length !== 1 ? "s" : ""}
        </p>
      </div>
    </div>
  );
}

// import { FileSearch } from "lucide-react";

// import type { ApprovalRequest } from "../../types/approval";
// import RequestTableRow from "./RequestTableRow";

// interface RequestTableProps {
//   requests: ApprovalRequest[];
// }

// export default function RequestTable({
//   requests,
// }: RequestTableProps) {
//   if (requests.length === 0) {
//     return (
//       <div
//         className="
//           flex
//           min-h-[280px]
//           flex-col
//           items-center
//           justify-center
//           rounded-xl
//           border
//           border-slate-200
//           bg-white
//           px-6
//           py-12
//           text-center
//           shadow-sm
//         "
//       >
//         <div
//           className="
//             flex
//             h-12
//             w-12
//             items-center
//             justify-center
//             rounded-full
//             bg-slate-100
//             text-slate-500
//           "
//         >
//           <FileSearch
//             size={22}
//             aria-hidden="true"
//           />
//         </div>

//         <h3 className="mt-4 text-sm font-semibold text-slate-900">
//           No requests found
//         </h3>

//         <p className="mt-1 max-w-sm text-sm leading-6 text-slate-500">
//           No approval requests match your current
//           search or filter selections.
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div
//       className="
//         overflow-hidden
//         rounded-xl
//         border
//         border-slate-200
//         bg-white
//         shadow-sm
//       "
//     >
//       {/* Mobile/Tablet horizontal scrolling */}
//       <div className="overflow-x-auto">
//         <table className="w-full min-w-[950px] border-collapse">
//           <caption className="sr-only">
//             Approval requests
//           </caption>

//           <thead>
//             <tr className="border-b border-slate-200 bg-slate-50">
//               <th
//                 scope="col"
//                 className="
//                   px-5
//                   py-3.5
//                   text-left
//                   text-xs
//                   font-semibold
//                   uppercase
//                   tracking-wide
//                   text-slate-500
//                 "
//               >
//                 Request
//               </th>

//               <th
//                 scope="col"
//                 className="
//                   px-4
//                   py-3.5
//                   text-left
//                   text-xs
//                   font-semibold
//                   uppercase
//                   tracking-wide
//                   text-slate-500
//                 "
//               >
//                 Department
//               </th>

//               <th
//                 scope="col"
//                 className="
//                   px-4
//                   py-3.5
//                   text-left
//                   text-xs
//                   font-semibold
//                   uppercase
//                   tracking-wide
//                   text-slate-500
//                 "
//               >
//                 Amount
//               </th>

//               <th
//                 scope="col"
//                 className="
//                   px-4
//                   py-3.5
//                   text-left
//                   text-xs
//                   font-semibold
//                   uppercase
//                   tracking-wide
//                   text-slate-500
//                 "
//               >
//                 Priority
//               </th>

//               <th
//                 scope="col"
//                 className="
//                   px-10
//                   py-3.5
//                   text-left
//                   text-xs
//                   font-semibold
//                   uppercase
//                   tracking-wide
//                   text-slate-500
//                 "
//               >
//                 Status
//               </th>

//               <th
//                 scope="col"
//                 className="
//                   px-12
//                   py-3.5
//                   text-right
//                   text-xs
//                   font-semibold
//                   uppercase
//                   tracking-wide
//                   text-slate-500
//                 "
//               >
//                 Action
//               </th>
//             </tr>
//           </thead>

//           <tbody className="divide-y divide-slate-100">
//             {requests.map((request) => (
//               <RequestTableRow
//                 key={request.id}
//                 request={request}
//               />
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Table footer */}
//       <div
//         className="
//           border-t
//           border-slate-200
//           bg-slate-50/70
//           px-5
//           py-3
//         "
//       >
//         <p className="text-xs text-slate-500">
//           Showing{" "}
//           <span className="font-semibold text-slate-700">
//             {requests.length}
//           </span>{" "}
//           request
//           {requests.length !== 1 ? "s" : ""}
//         </p>
//       </div>
//     </div>
//   );
// }