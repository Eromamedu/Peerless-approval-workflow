import { CheckCircle2 } from "lucide-react";

import type { ApprovalRequest } from "../../types/approval";

interface RequestTimelineProps {
  request: ApprovalRequest;
}

export default function RequestTimeline({
  request,
}: RequestTimelineProps) {
  return (
    <section
      aria-labelledby="timeline-heading"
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
      <div className="border-b border-white/10 px-5 py-4 sm:px-6">
        <h2
          id="timeline-heading"
          className="text-sm font-bold text-white"
        >
          Activity timeline
        </h2>

        <p className="mt-1 text-xs text-slate-500">
          History of actions taken on this request
        </p>
      </div>

      {request.timeline.length === 0 ? (
        <div className="px-5 py-8 text-center sm:px-6">
          <p className="text-sm text-slate-500">
            No activity recorded yet.
          </p>
        </div>
      ) : (
        <ol className="px-5 py-5 sm:px-6">
          {request.timeline.map(
            (item, index) => {
              const isLast =
                index ===
                request.timeline.length - 1;

              return (
                <li
                  key={item.id}
                  className="relative flex gap-4"
                >
                  {!isLast && (
                    <span
                      className="
                        absolute
                        left-[9px]
                        top-6
                        h-full
                        w-px
                        bg-white/10
                      "
                      aria-hidden="true"
                    />
                  )}

                  <div
                    className="
                      relative
                      z-10
                      flex
                      h-5
                      w-5
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-emerald-400/20
                      bg-emerald-400/10
                      text-emerald-300
                      ring-4
                      ring-[#0b0f17]
                    "
                  >
                    <CheckCircle2
                      size={15}
                      aria-hidden="true"
                    />
                  </div>

                  <div
                    className={`
                      min-w-0
                      flex-1
                      ${
                        !isLast
                          ? "pb-7"
                          : ""
                      }
                    `}
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                      <h3 className="text-sm font-semibold text-slate-200">
                        {item.title}
                      </h3>

                      <time className="shrink-0 text-xs text-slate-600">
                        {item.timestamp}
                      </time>
                    </div>

                    <p className="mt-1 text-sm leading-6 text-slate-400">
                      {item.description}
                    </p>

                    <p className="mt-2 text-xs font-medium text-slate-500">
                      By {item.actor}
                    </p>
                  </div>
                </li>
              );
            }
          )}
        </ol>
      )}
    </section>
  );
}

// import { CheckCircle2 } from "lucide-react";

// import type { ApprovalRequest } from "../../types/approval";

// interface RequestTimelineProps {
//   request: ApprovalRequest;
// }

// export default function RequestTimeline({
//   request,
// }: RequestTimelineProps) {
//   return (
//     <section
//       aria-labelledby="timeline-heading"
//       className="
//         rounded-xl
//         border
//         border-slate-200
//         bg-white
//         shadow-sm
//       "
//     >
//       <div className="border-b border-slate-200 px-5 py-4 sm:px-6">
//         <h2
//           id="timeline-heading"
//           className="text-sm font-bold text-slate-900"
//         >
//           Activity timeline
//         </h2>

//         <p className="mt-1 text-xs text-slate-500">
//           History of actions taken on this request
//         </p>
//       </div>

//       {request.timeline.length === 0 ? (
//         <div className="px-5 py-8 text-center sm:px-6">
//           <p className="text-sm text-slate-500">
//             No activity recorded yet.
//           </p>
//         </div>
//       ) : (
//         <ol className="px-5 py-5 sm:px-6">
//           {request.timeline.map(
//             (item, index) => {
//               const isLast =
//                 index ===
//                 request.timeline.length - 1;

//               return (
//                 <li
//                   key={item.id}
//                   className="relative flex gap-4"
//                 >
//                   {!isLast && (
//                     <span
//                       className="
//                         absolute
//                         left-[9px]
//                         top-6
//                         h-full
//                         w-px
//                         bg-slate-200
//                       "
//                       aria-hidden="true"
//                     />
//                   )}

//                   <div
//                     className="
//                       relative
//                       z-10
//                       flex
//                       h-5
//                       w-5
//                       shrink-0
//                       items-center
//                       justify-center
//                       rounded-full
//                       bg-emerald-50
//                       text-emerald-600
//                       ring-4
//                       ring-white
//                     "
//                   >
//                     <CheckCircle2
//                       size={15}
//                       aria-hidden="true"
//                     />
//                   </div>

//                   <div
//                     className={`
//                       min-w-0
//                       flex-1
//                       ${
//                         !isLast
//                           ? "pb-7"
//                           : ""
//                       }
//                     `}
//                   >
//                     <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
//                       <h3 className="text-sm font-semibold text-slate-900">
//                         {item.title}
//                       </h3>

//                       <time className="shrink-0 text-xs text-slate-400">
//                         {item.timestamp}
//                       </time>
//                     </div>

//                     <p className="mt-1 text-sm leading-6 text-slate-600">
//                       {item.description}
//                     </p>

//                     <p className="mt-2 text-xs font-medium text-slate-500">
//                       By {item.actor}
//                     </p>
//                   </div>
//                 </li>
//               );
//             }
//           )}
//         </ol>
//       )}
//     </section>
//   );
// }