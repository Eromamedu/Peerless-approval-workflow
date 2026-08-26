import {
  Search,
  SlidersHorizontal,
} from "lucide-react";

import type { RequestStatus } from "../../types/approval";

interface ApprovalFiltersProps {
  search: string;
  status: RequestStatus | "All";
  department: string;
  departments: string[];
  onSearchChange: (value: string) => void;
  onStatusChange: (
    value: RequestStatus | "All"
  ) => void;
  onDepartmentChange: (value: string) => void;
}

export default function ApprovalFilters({
  search,
  status,
  department,
  departments,
  onSearchChange,
  onStatusChange,
  onDepartmentChange,
}: ApprovalFiltersProps) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
      {/* Header */}
      <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-200">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-cyan-400/15 bg-cyan-400/10 text-cyan-400">
          <SlidersHorizontal
            size={15}
            aria-hidden="true"
          />
        </div>

        Filters
      </div>

      {/* Filter controls */}
      <div className="grid gap-3 md:grid-cols-3">
        {/* Search */}
        <div className="relative">
          <Search
            size={17}
            className="
              absolute
              left-3
              top-1/2
              -translate-y-1/2
              text-slate-500
            "
            aria-hidden="true"
          />

          <label
            htmlFor="request-search"
            className="sr-only"
          >
            Search requests
          </label>

          <input
            id="request-search"
            type="search"
            value={search}
            onChange={(event) =>
              onSearchChange(event.target.value)
            }
            placeholder="Search requests..."
            className="
              w-full
              rounded-lg
              border
              border-white/10
              bg-[#080b12]/70
              py-2.5
              pl-10
              pr-3
              text-sm
              text-slate-200
              outline-none
              transition
              duration-200
              placeholder:text-slate-600
              hover:border-white/15
              focus:border-cyan-400/40
              focus:bg-[#080b12]
              focus:ring-4
              focus:ring-cyan-400/10
            "
          />
        </div>

        {/* Status */}
        <div>
          <label
            htmlFor="status-filter"
            className="sr-only"
          >
            Filter by status
          </label>

          <select
            id="status-filter"
            value={status}
            onChange={(event) =>
              onStatusChange(
                event.target
                  .value as RequestStatus | "All"
              )
            }
            className="
              w-full
              rounded-lg
              border
              border-white/10
              bg-[#080b12]/70
              px-3
              py-2.5
              text-sm
              text-slate-200
              outline-none
              transition
              duration-200
              hover:border-white/15
              focus:border-cyan-400/40
              focus:bg-[#080b12]
              focus:ring-4
              focus:ring-cyan-400/10
            "
          >
            <option
              value="All"
              className="bg-[#080b12] text-slate-200"
            >
              All statuses
            </option>

            <option
              value="Pending Review"
              className="bg-[#080b12] text-slate-200"
            >
              Pending Review
            </option>

            <option
              value="Approved"
              className="bg-[#080b12] text-slate-200"
            >
              Approved
            </option>

            <option
              value="Rejected"
              className="bg-[#080b12] text-slate-200"
            >
              Rejected
            </option>

            <option
              value="Returned"
              className="bg-[#080b12] text-slate-200"
            >
              Returned
            </option>
          </select>
        </div>

        {/* Department */}
        <div>
          <label
            htmlFor="department-filter"
            className="sr-only"
          >
            Filter by department
          </label>

          <select
            id="department-filter"
            value={department}
            onChange={(event) =>
              onDepartmentChange(
                event.target.value
              )
            }
            className="
              w-full
              rounded-lg
              border
              border-white/10
              bg-[#080b12]/70
              px-3
              py-2.5
              text-sm
              text-slate-200
              outline-none
              transition
              duration-200
              hover:border-white/15
              focus:border-cyan-400/40
              focus:bg-[#080b12]
              focus:ring-4
              focus:ring-cyan-400/10
            "
          >
            <option
              value="All"
              className="bg-[#080b12] text-slate-200"
            >
              All departments
            </option>

            {departments.map((item) => (
              <option
                key={item}
                value={item}
                className="bg-[#080b12] text-slate-200"
              >
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

// import {
//   Search,
//   SlidersHorizontal,
// } from "lucide-react";

// import type { RequestStatus } from "../../types/approval";

// interface ApprovalFiltersProps {
//   search: string;
//   status: RequestStatus | "All";
//   department: string;
//   departments: string[];
//   onSearchChange: (value: string) => void;
//   onStatusChange: (
//     value: RequestStatus | "All"
//   ) => void;
//   onDepartmentChange: (value: string) => void;
// }

// export default function ApprovalFilters({
//   search,
//   status,
//   department,
//   departments,
//   onSearchChange,
//   onStatusChange,
//   onDepartmentChange,
// }: ApprovalFiltersProps) {
//   return (
//     <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
//       <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-900">
//         <SlidersHorizontal size={17} />
//         Filters
//       </div>

//       <div className="grid gap-3 md:grid-cols-3">
//         <div className="relative">
//           <Search
//             size={18}
//             className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
//             aria-hidden="true"
//           />

//           <label
//             htmlFor="request-search"
//             className="sr-only"
//           >
//             Search requests
//           </label>

//           <input
//             id="request-search"
//             type="search"
//             value={search}
//             onChange={(event) =>
//               onSearchChange(event.target.value)
//             }
//             placeholder="Search requests..."
//             className="
//               w-full
//               rounded-lg
//               border
//               border-slate-300
//               bg-white
//               py-2.5
//               pl-10
//               pr-3
//               text-sm
//               text-slate-900
//               outline-none
//               transition
//               placeholder:text-slate-400
//               focus:border-blue-500
//               focus:ring-4
//               focus:ring-blue-100
//             "
//           />
//         </div>

//         <div>
//           <label
//             htmlFor="status-filter"
//             className="sr-only"
//           >
//             Filter by status
//           </label>

//           <select
//             id="status-filter"
//             value={status}
//             onChange={(event) =>
//               onStatusChange(
//                 event.target
//                   .value as RequestStatus | "All"
//               )
//             }
//             className="
//               w-full
//               rounded-lg
//               border
//               border-slate-300
//               bg-white
//               px-3
//               py-2.5
//               text-sm
//               text-slate-900
//               outline-none
//               focus:border-blue-500
//               focus:ring-4
//               focus:ring-blue-100
//             "
//           >
//             <option value="All">
//               All statuses
//             </option>

//             <option value="Pending Review">
//               Pending Review
//             </option>

//             <option value="Approved">
//               Approved
//             </option>

//             <option value="Rejected">
//               Rejected
//             </option>

//             <option value="Returned">
//               Returned
//             </option>
//           </select>
//         </div>

//         <div>
//           <label
//             htmlFor="department-filter"
//             className="sr-only"
//           >
//             Filter by department
//           </label>

//           <select
//             id="department-filter"
//             value={department}
//             onChange={(event) =>
//               onDepartmentChange(
//                 event.target.value
//               )
//             }
//             className="
//               w-full
//               rounded-lg
//               border
//               border-slate-300
//               bg-white
//               px-3
//               py-2.5
//               text-sm
//               text-slate-900
//               outline-none
//               focus:border-blue-500
//               focus:ring-4
//               focus:ring-blue-100
//             "
//           >
//             <option value="All">
//               All departments
//             </option>

//             {departments.map((item) => (
//               <option key={item} value={item}>
//                 {item}
//               </option>
//             ))}
//           </select>
//         </div>
//       </div>
//     </div>
//   );
// }