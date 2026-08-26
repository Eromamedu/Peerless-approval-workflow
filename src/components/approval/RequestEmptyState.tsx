import {
  ClipboardList,
  SearchX,
} from "lucide-react";

interface RequestEmptyStateProps {
  hasFilters?: boolean;
  onClearFilters?: () => void;
}

export default function RequestEmptyState({
  hasFilters = false,
  onClearFilters,
}: RequestEmptyStateProps) {
  return (
    <div
      className="
        flex
        min-h-[320px]
        flex-col
        items-center
        justify-center
        rounded-2xl
        border
        border-white/10
        bg-white/[0.025]
        px-6
        py-12
        text-center
        shadow-2xl
        shadow-black/20
        backdrop-blur-xl
      "
    >
      {/* Icon */}
      <div
        className="
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-2xl
          border
          border-cyan-400/15
          bg-cyan-400/10
          text-cyan-300
          shadow-lg
          shadow-cyan-950/20
        "
      >
        {hasFilters ? (
          <SearchX
            size={25}
            aria-hidden="true"
          />
        ) : (
          <ClipboardList
            size={25}
            aria-hidden="true"
          />
        )}
      </div>

      {/* Heading */}
      <h2
        className="
          mt-5
          text-base
          font-bold
          text-white
        "
      >
        {hasFilters
          ? "No matching requests"
          : "No approval requests"}
      </h2>

      {/* Description */}
      <p
        className="
          mt-2
          max-w-md
          text-sm
          leading-6
          text-slate-500
        "
      >
        {hasFilters
          ? "Try adjusting your search or filters to find the request you're looking for."
          : "There are currently no approval requests available for review."}
      </p>

      {/* Clear filters */}
      {hasFilters && onClearFilters && (
        <button
          type="button"
          onClick={onClearFilters}
          className="
            mt-6
            inline-flex
            items-center
            justify-center
            rounded-lg
            border
            border-white/10
            bg-white/[0.04]
            px-4
            py-2.5
            text-sm
            font-semibold
            text-slate-300
            transition
            duration-200
            hover:border-cyan-400/30
            hover:bg-cyan-400/10
            hover:text-white
            focus:outline-none
            focus:ring-2
            focus:ring-cyan-400/50
            focus:ring-offset-2
            focus:ring-offset-[#080b12]
          "
        >
          Clear filters
        </button>
      )}
    </div>
  );
}


// import {
//   ClipboardList,
//   SearchX,
// } from "lucide-react";

// interface RequestEmptyStateProps {
//   hasFilters?: boolean;
//   onClearFilters?: () => void;
// }

// export default function RequestEmptyState({
//   hasFilters = false,
//   onClearFilters,
// }: RequestEmptyStateProps) {
//   return (
//     <div
//       className="
//         flex
//         min-h-[360px]
//         flex-col
//         items-center
//         justify-center
//         rounded-xl
//         border
//         border-slate-200
//         bg-white
//         px-6
//         py-12
//         text-center
//         shadow-sm
//       "
//     >
//       <div
//         className="
//           flex
//           h-12
//           w-12
//           items-center
//           justify-center
//           rounded-full
//           bg-slate-100
//           text-slate-500
//         "
//       >
//         {hasFilters ? (
//           <SearchX
//             size={23}
//             aria-hidden="true"
//           />
//         ) : (
//           <ClipboardList
//             size={23}
//             aria-hidden="true"
//           />
//         )}
//       </div>

//       <h2 className="mt-4 text-base font-bold text-slate-900">
//         {hasFilters
//           ? "No matching requests"
//           : "No approval requests"}
//       </h2>

//       <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
//         {hasFilters
//           ? "Try adjusting your search or filters to find the request you're looking for."
//           : "There are currently no approval requests available for review."}
//       </p>

//       {hasFilters && onClearFilters && (
//         <button
//           type="button"
//           onClick={onClearFilters}
//           className="
//             mt-5
//             rounded-lg
//             border
//             border-slate-300
//             bg-white
//             px-4
//             py-2.5
//             text-sm
//             font-semibold
//             text-slate-700
//             transition
//             hover:bg-slate-50
//             focus:outline-none
//             focus:ring-4
//             focus:ring-blue-100
//           "
//         >
//           Clear filters
//         </button>
//       )}
//     </div>
//   );
// }