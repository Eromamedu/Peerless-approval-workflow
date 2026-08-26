import Skeleton from "../ui/Skeleton";

export default function RequestLoadingState() {
  return (
    <div
      aria-label="Loading requests"
      aria-busy="true"
      className="space-y-6"
    >
      {/* =====================================================
          PAGE HEADING
      ====================================================== */}

      <div
        className="
          rounded-2xl
          border
          border-white/10
          bg-white/[0.035]
          p-6
          shadow-2xl
          shadow-black/20
          backdrop-blur-xl
          sm:p-8
        "
      >
        <div className="space-y-4">
          <Skeleton className="h-3 w-28" />

          <Skeleton className="h-9 w-64 max-w-full" />

          <Skeleton className="h-4 w-full max-w-2xl" />

          <Skeleton className="h-4 w-3/4 max-w-xl" />
        </div>
      </div>

      {/* =====================================================
          STATISTICS
      ====================================================== */}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map(
          (_, index) => (
            <div
              key={index}
              className="
                rounded-2xl
                border
                border-white/10
                bg-white/[0.035]
                p-5
                shadow-xl
                shadow-black/10
                backdrop-blur-xl
              "
            >
              <div className="flex items-center justify-between">
                <div className="space-y-3">
                  <Skeleton className="h-3 w-28" />

                  <Skeleton className="h-8 w-16" />
                </div>

                <Skeleton className="h-10 w-10 rounded-xl" />
              </div>
            </div>
          )
        )}
      </div>

      {/* =====================================================
          FILTERS
      ====================================================== */}

      <div
        className="
          rounded-2xl
          border
          border-white/10
          bg-white/[0.035]
          p-4
          shadow-xl
          shadow-black/10
          backdrop-blur-xl
          sm:p-5
        "
      >
        <Skeleton className="h-4 w-20" />

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <Skeleton className="h-11 w-full rounded-lg" />

          <Skeleton className="h-11 w-full rounded-lg" />

          <Skeleton className="h-11 w-full rounded-lg" />
        </div>
      </div>

      {/* =====================================================
          REQUEST HEADER
      ====================================================== */}

      <div className="space-y-2">
        <Skeleton className="h-5 w-44" />

        <Skeleton className="h-3 w-64 max-w-full" />
      </div>

      {/* =====================================================
          TABLE
      ====================================================== */}

      <div
        className="
          overflow-hidden
          rounded-2xl
          border
          border-white/10
          bg-white/[0.025]
          shadow-2xl
          shadow-black/20
          backdrop-blur-xl
        "
      >
        {/* Table header */}
        <div
          className="
            border-b
            border-white/10
            bg-white/[0.025]
            px-5
            py-4
          "
        >
          <div
            className="
              grid
              min-w-[950px]
              grid-cols-6
              gap-4
            "
          >
            {Array.from({ length: 6 }).map(
              (_, index) => (
                <Skeleton
                  key={index}
                  className="h-3 w-20"
                />
              )
            )}
          </div>
        </div>

        {/* Rows */}
        <div className="overflow-x-auto">
          <div className="min-w-[950px] divide-y divide-white/[0.06]">
            {Array.from({ length: 5 }).map(
              (_, index) => (
                <div
                  key={index}
                  className="
                    grid
                    grid-cols-6
                    items-center
                    gap-4
                    px-5
                    py-5
                  "
                >
                  {/* Request */}
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-40" />

                    <Skeleton className="h-3 w-20" />

                    <Skeleton className="h-3 w-28" />
                  </div>

                  {/* Department */}
                  <Skeleton className="h-4 w-24" />

                  {/* Amount */}
                  <Skeleton className="h-4 w-24" />

                  {/* Priority */}
                  <Skeleton className="h-6 w-16 rounded-full" />

                  {/* Status */}
                  <Skeleton className="h-6 w-24 rounded-full" />

                  {/* Action */}
                  <Skeleton className="ml-auto h-9 w-20 rounded-lg" />
                </div>
              )
            )}
          </div>
        </div>

        {/* Footer */}
        <div
          className="
            border-t
            border-white/10
            bg-white/[0.02]
            px-5
            py-3
          "
        >
          <Skeleton className="h-3 w-32" />
        </div>
      </div>
    </div>
  );
}


// import Skeleton from "../ui/Skeleton";

// export default function RequestLoadingState() {
//   return (
//     <div
//       aria-label="Loading requests"
//       aria-busy="true"
//       className="space-y-6"
//     >
//       {/* Page heading */}
//       <div className="space-y-3">
//         <Skeleton className="h-7 w-52" />

//         <Skeleton className="h-4 w-80 max-w-full" />
//       </div>

//       {/* Statistics */}
//       <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
//         {Array.from({ length: 4 }).map(
//           (_, index) => (
//             <div
//               key={index}
//               className="
//                 rounded-xl
//                 border
//                 border-slate-200
//                 bg-white
//                 p-5
//                 shadow-sm
//               "
//             >
//               <Skeleton className="h-4 w-28" />

//               <Skeleton className="mt-3 h-8 w-16" />
//             </div>
//           )
//         )}
//       </div>

//       {/* Filters */}
//       <div
//         className="
//           rounded-xl
//           border
//           border-slate-200
//           bg-white
//           p-4
//           shadow-sm
//         "
//       >
//         <Skeleton className="h-4 w-20" />

//         <div className="mt-4 grid gap-3 md:grid-cols-3">
//           <Skeleton className="h-11 w-full" />
//           <Skeleton className="h-11 w-full" />
//           <Skeleton className="h-11 w-full" />
//         </div>
//       </div>

//       {/* Table */}
//       <div
//         className="
//           overflow-hidden
//           rounded-xl
//           border
//           border-slate-200
//           bg-white
//           shadow-sm
//         "
//       >
//         <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
//           <Skeleton className="h-4 w-full" />
//         </div>

//         <div className="divide-y divide-slate-100">
//           {Array.from({ length: 5 }).map(
//             (_, index) => (
//               <div
//                 key={index}
//                 className="
//                   grid
//                   min-w-[900px]
//                   grid-cols-6
//                   items-center
//                   gap-4
//                   px-5
//                   py-5
//                 "
//               >
//                 <div className="space-y-2">
//                   <Skeleton className="h-4 w-40" />
//                   <Skeleton className="h-3 w-20" />
//                 </div>

//                 <Skeleton className="h-4 w-24" />

//                 <Skeleton className="h-4 w-24" />

//                 <Skeleton className="h-4 w-16" />

//                 <Skeleton className="h-6 w-24 rounded-full" />

//                 <Skeleton className="ml-auto h-9 w-20" />
//               </div>
//             )
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }