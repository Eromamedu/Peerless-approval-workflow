import {
  MessageSquare,
  UserRound,
} from "lucide-react";

import type { ApprovalRequest } from "../../types/approval";

interface RequestCommentsProps {
  request: ApprovalRequest;
}

export default function RequestComments({
  request,
}: RequestCommentsProps) {
  return (
    <section
      aria-labelledby="comments-heading"
      className="
        overflow-hidden
        rounded-2xl
        border
        border-white/10
        bg-white/[0.035]
        shadow-2xl
        shadow-black/20
        backdrop-blur-xl
      "
    >
      {/* Header */}
      <div
        className="
          border-b
          border-white/10
          px-5
          py-4
          sm:px-6
        "
      >
        <div className="flex items-center gap-2">
          <div
            className="
              flex
              h-8
              w-8
              items-center
              justify-center
              rounded-lg
              border
              border-cyan-400/20
              bg-cyan-400/10
              text-cyan-300
            "
          >
            <MessageSquare
              size={16}
              aria-hidden="true"
            />
          </div>

          <div>
            <h2
              id="comments-heading"
              className="
                text-sm
                font-bold
                text-white
              "
            >
              Review comments
            </h2>

            <p className="mt-0.5 text-xs text-slate-500">
              Comments and notes from reviewers
            </p>
          </div>
        </div>
      </div>

      {/* Empty state */}
      {request.comments.length === 0 ? (
        <div
          className="
            flex
            min-h-[180px]
            flex-col
            items-center
            justify-center
            px-5
            py-8
            text-center
            sm:px-6
          "
        >
          <div
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-full
              border
              border-white/10
              bg-white/[0.04]
              text-slate-500
            "
          >
            <MessageSquare
              size={21}
              aria-hidden="true"
            />
          </div>

          <p className="mt-3 text-sm font-semibold text-slate-300">
            No comments yet
          </p>

          <p className="mt-1 max-w-sm text-xs leading-5 text-slate-500">
            A review comment will appear here after
            an action is taken.
          </p>
        </div>
      ) : (
        /* Comments */
        <div className="divide-y divide-white/[0.06]">
          {request.comments.map((comment) => (
            <article
              key={comment.id}
              className="
                px-5
                py-5
                transition
                duration-200
                hover:bg-white/[0.02]
                sm:px-6
              "
            >
              <div className="flex items-start gap-3">
                {/* Avatar */}
                <div
                  className="
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-cyan-400/15
                    bg-cyan-400/10
                    text-cyan-300
                  "
                >
                  <UserRound
                    size={16}
                    aria-hidden="true"
                  />
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1">
                  <div
                    className="
                      flex
                      flex-col
                      gap-1
                      sm:flex-row
                      sm:items-center
                      sm:justify-between
                    "
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {comment.author}
                      </p>

                      <p className="mt-0.5 text-xs text-slate-500">
                        {comment.role}
                      </p>
                    </div>

                    <time className="text-xs text-slate-600">
                      {comment.createdAt}
                    </time>
                  </div>

                  {/* Comment bubble */}
                  <div
                    className="
                      mt-3
                      rounded-xl
                      border
                      border-white/[0.07]
                      bg-white/[0.025]
                      px-4
                      py-3
                    "
                  >
                    <p className="text-sm leading-6 text-slate-300">
                      {comment.message}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}


// import {
//   MessageSquare,
//   UserRound,
// } from "lucide-react";

// import type { ApprovalRequest } from "../../types/approval";

// interface RequestCommentsProps {
//   request: ApprovalRequest;
// }

// export default function RequestComments({
//   request,
// }: RequestCommentsProps) {
//   return (
//     <section
//       aria-labelledby="comments-heading"
//       className="
//         rounded-xl
//         border
//         border-slate-200
//         bg-white
//         shadow-sm
//       "
//     >
//       <div className="border-b border-slate-200 px-5 py-4 sm:px-6">
//         <div className="flex items-center gap-2">
//           <MessageSquare
//             size={17}
//             className="text-slate-500"
//             aria-hidden="true"
//           />

//           <h2
//             id="comments-heading"
//             className="text-sm font-bold text-slate-900"
//           >
//             Review comments
//           </h2>
//         </div>

//         <p className="mt-1 text-xs text-slate-500">
//           Comments and notes from reviewers
//         </p>
//       </div>

//       {request.comments.length === 0 ? (
//         <div className="px-5 py-8 text-center sm:px-6">
//           <MessageSquare
//             size={24}
//             className="mx-auto text-slate-300"
//             aria-hidden="true"
//           />

//           <p className="mt-2 text-sm font-medium text-slate-600">
//             No comments yet
//           </p>

//           <p className="mt-1 text-xs text-slate-500">
//             A review comment will appear here after
//             an action is taken.
//           </p>
//         </div>
//       ) : (
//         <div className="divide-y divide-slate-100">
//           {request.comments.map((comment) => (
//             <article
//               key={comment.id}
//               className="px-5 py-5 sm:px-6"
//             >
//               <div className="flex items-start gap-3">
//                 <div
//                   className="
//                     flex
//                     h-9
//                     w-9
//                     shrink-0
//                     items-center
//                     justify-center
//                     rounded-full
//                     bg-slate-100
//                     text-slate-600
//                   "
//                 >
//                   <UserRound
//                     size={17}
//                     aria-hidden="true"
//                   />
//                 </div>

//                 <div className="min-w-0 flex-1">
//                   <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
//                     <div>
//                       <p className="text-sm font-semibold text-slate-900">
//                         {comment.author}
//                       </p>

//                       <p className="text-xs text-slate-500">
//                         {comment.role}
//                       </p>
//                     </div>

//                     <time className="text-xs text-slate-400">
//                       {comment.createdAt}
//                     </time>
//                   </div>

//                   <p className="mt-3 text-sm leading-6 text-slate-600">
//                     {comment.message}
//                   </p>
//                 </div>
//               </div>
//             </article>
//           ))}
//         </div>
//       )}
//     </section>
//   );
// }