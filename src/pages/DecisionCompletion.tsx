import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Home,
  RotateCcw,
} from "lucide-react";

import {
  useEffect,
} from "react";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import AppShell from "../components/layout/AppShell";

interface CompletionState {
  success?: boolean;
  decision?: string;
  requestId?: string;
  requestTitle?: string;
  message?: string;
}

export default function DecisionCompletion() {
  const navigate = useNavigate();

  const location =
    useLocation();

  const state =
    (location.state as CompletionState | null) ??
    null;

  const success =
    state?.success ?? true;

  const decision =
    state?.decision ?? "Decision completed";

  const requestId =
    state?.requestId ?? "Unknown request";

  const requestTitle =
    state?.requestTitle ??
    "Approval request";

  const message =
    state?.message ??
    "The request has been successfully updated and the decision has been recorded.";

  useEffect(() => {
    document
      .getElementById("completion-heading")
      ?.focus();
  }, []);

  return (
    <AppShell>
      <main className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <section
          className="
            relative
            w-full
            max-w-2xl
            overflow-hidden
            rounded-3xl
            border
            border-white/10
            bg-white/[0.035]
            p-6
            text-center
            shadow-2xl
            shadow-black/30
            backdrop-blur-xl
            sm:p-10
          "
        >
          {/* Decorative glow */}
          <div
            aria-hidden="true"
            className={`
              pointer-events-none
              absolute
              left-1/2
              top-[-100px]
              h-64
              w-64
              -translate-x-1/2
              rounded-full
              blur-3xl
              ${
                success
                  ? "bg-emerald-400/10"
                  : "bg-red-400/10"
              }
            `}
          />

          <div className="relative">
            {success ? (
              <>
                {/* Success icon */}
                <div className="mx-auto flex h-20 w-20 animate-[fadeIn_0.5s_ease-out] items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-400/10 text-emerald-300 shadow-lg shadow-emerald-950/20">
                  <CheckCircle2
                    size={40}
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
                  Decision recorded
                </p>

                <h1
                  id="completion-heading"
                  tabIndex={-1}
                  className="
                    mt-2
                    text-2xl
                    font-bold
                    tracking-tight
                    text-white
                    outline-none
                    sm:text-3xl
                  "
                >
                  Request successfully updated
                </h1>

                <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400">
                  {message}
                </p>

                {/* Summary */}
                <div className="mx-auto mt-8 max-w-lg rounded-2xl border border-white/10 bg-black/20 p-5 text-left">
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                      <ClipboardCheck
                        size={21}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-white">
                        {requestTitle}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {requestId}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-5 border-t border-white/8 pt-5 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Decision
                      </p>

                      <p className="mt-1 text-sm font-bold text-white">
                        {decision}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Status
                      </p>

                      <p className="mt-1 inline-flex items-center gap-2 text-sm font-bold text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Completed
                      </p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() =>
                      navigate("/")
                    }
                    className="
                      inline-flex
                      min-h-11
                      items-center
                      justify-center
                      gap-2
                      rounded-xl
                      bg-cyan-400
                      px-5
                      py-3
                      text-sm
                      font-bold
                      text-slate-950
                      transition
                      duration-200
                      hover:-translate-y-0.5
                      hover:bg-cyan-300
                      focus:outline-none
                      focus:ring-4
                      focus:ring-cyan-400/20
                    "
                  >
                    <Home
                      size={17}
                      aria-hidden="true"
                    />

                    Back to dashboard
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        `/requests/${requestId}`
                      )
                    }
                    className="
                      inline-flex
                      min-h-11
                      items-center
                      justify-center
                      gap-2
                      rounded-xl
                      border
                      border-white/10
                      bg-white/[0.04]
                      px-5
                      py-3
                      text-sm
                      font-semibold
                      text-slate-300
                      transition
                      duration-200
                      hover:border-cyan-400/20
                      hover:bg-cyan-400/5
                      hover:text-white
                      focus:outline-none
                      focus:ring-4
                      focus:ring-cyan-400/20
                    "
                  >
                    View request
                  </button>
                </div>
              </>
            ) : (
              <>
                {/* Error icon */}
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-red-400/20 bg-red-400/10 text-red-300">
                  <AlertCircle
                    size={40}
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-red-400">
                  Decision failed
                </p>

                <h1
                  id="completion-heading"
                  tabIndex={-1}
                  className="
                    mt-2
                    text-2xl
                    font-bold
                    tracking-tight
                    text-white
                    outline-none
                    sm:text-3xl
                  "
                >
                  We couldn't update the request
                </h1>

                <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400">
                  {message}
                </p>

                <div
                  role="alert"
                  className="mx-auto mt-7 max-w-lg rounded-2xl border border-red-400/20 bg-red-400/10 p-4 text-left"
                >
                  <p className="text-sm font-bold text-red-300">
                    No decision was recorded.
                  </p>

                  <p className="mt-1 text-sm leading-6 text-red-400/80">
                    You can return to the request and
                    try the action again.
                  </p>
                </div>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        `/requests/${requestId}`
                      )
                    }
                    className="
                      inline-flex
                      min-h-11
                      items-center
                      justify-center
                      gap-2
                      rounded-xl
                      bg-cyan-400
                      px-5
                      py-3
                      text-sm
                      font-bold
                      text-slate-950
                      transition
                      duration-200
                      hover:-translate-y-0.5
                      hover:bg-cyan-300
                      focus:outline-none
                      focus:ring-4
                      focus:ring-cyan-400/20
                    "
                  >
                    <RotateCcw
                      size={17}
                      aria-hidden="true"
                    />

                    Try again
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      navigate("/")
                    }
                    className="
                      inline-flex
                      min-h-11
                      items-center
                      justify-center
                      gap-2
                      rounded-xl
                      border
                      border-white/10
                      bg-white/[0.04]
                      px-5
                      py-3
                      text-sm
                      font-semibold
                      text-slate-300
                      transition
                      duration-200
                      hover:border-white/20
                      hover:bg-white/[0.07]
                      hover:text-white
                      focus:outline-none
                      focus:ring-4
                      focus:ring-cyan-400/20
                    "
                  >
                    <ArrowLeft
                      size={17}
                      aria-hidden="true"
                    />

                    Back to dashboard
                  </button>
                </div>
              </>
            )}
          </div>
        </section>
      </main>
    </AppShell>
  );
}



// import {
//   AlertCircle,
//   ArrowLeft,
//   CheckCircle2,
//   ClipboardCheck,
//   Home,
//   RotateCcw,
// } from "lucide-react";

// import {
//   useEffect,
// } from "react";

// import {
//   useLocation,
//   useNavigate,
// } from "react-router-dom";

// import AppShell from "../components/layout/AppShell";

// interface CompletionState {
//   success?: boolean;
//   decision?: string;
//   requestId?: string;
//   requestTitle?: string;
//   message?: string;
// }

// export default function DecisionCompletion() {
//   const navigate = useNavigate();

//   const location =
//     useLocation();

//   const state =
//     (location.state as CompletionState | null) ??
//     null;

//   const success =
//     state?.success ?? true;

//   const decision =
//     state?.decision ?? "Decision completed";

//   const requestId =
//     state?.requestId ?? "Unknown request";

//   const requestTitle =
//     state?.requestTitle ??
//     "Approval request";

//   const message =
//     state?.message ??
//     "The request has been successfully updated and the decision has been recorded.";

//   useEffect(() => {
//     const heading =
//       document.getElementById(
//         "completion-heading"
//       );

//     heading?.focus();
//   }, []);

//   return (
//     <AppShell>
//       <div className="min-h-screen">
//         <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-3xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
//           <main
//             className="
//               w-full
//               rounded-2xl
//               border
//               border-slate-200
//               bg-white
//               p-6
//               text-center
//               shadow-sm
//               sm:p-10
//             "
//           >
//             {success ? (
//               <>
//                 {/* Success icon */}
//                 <div
//                   className="
//                     mx-auto
//                     flex
//                     h-16
//                     w-16
//                     items-center
//                     justify-center
//                     rounded-full
//                     bg-emerald-50
//                     text-emerald-600
//                   "
//                   aria-hidden="true"
//                 >
//                   <CheckCircle2
//                     size={34}
//                   />
//                 </div>

//                 <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-emerald-600">
//                   Decision recorded
//                 </p>

//                 <h1
//                   id="completion-heading"
//                   tabIndex={-1}
//                   className="
//                     mt-2
//                     text-2xl
//                     font-bold
//                     tracking-tight
//                     text-slate-900
//                     outline-none
//                     sm:text-3xl
//                   "
//                 >
//                   Request successfully updated
//                 </h1>

//                 <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500">
//                   {message}
//                 </p>

//                 {/* Decision summary */}
//                 <div
//                   className="
//                     mx-auto
//                     mt-7
//                     max-w-lg
//                     rounded-xl
//                     border
//                     border-slate-200
//                     bg-slate-50
//                     p-5
//                     text-left
//                   "
//                 >
//                   <div className="flex items-center gap-3">
//                     <div
//                       className="
//                         flex
//                         h-10
//                         w-10
//                         shrink-0
//                         items-center
//                         justify-center
//                         rounded-lg
//                         bg-slate-900
//                         text-white
//                       "
//                     >
//                       <ClipboardCheck
//                         size={20}
//                         aria-hidden="true"
//                       />
//                     </div>

//                     <div className="min-w-0">
//                       <p className="truncate text-sm font-semibold text-slate-900">
//                         {requestTitle}
//                       </p>

//                       <p className="mt-1 text-xs text-slate-500">
//                         {requestId}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="mt-5 grid gap-4 border-t border-slate-200 pt-5 sm:grid-cols-2">
//                     <div>
//                       <p className="text-xs font-medium text-slate-500">
//                         Decision
//                       </p>

//                       <p className="mt-1 text-sm font-semibold text-slate-900">
//                         {decision}
//                       </p>
//                     </div>

//                     <div>
//                       <p className="text-xs font-medium text-slate-500">
//                         Status
//                       </p>

//                       <p className="mt-1 text-sm font-semibold text-emerald-700">
//                         Completed
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Actions */}
//                 <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
//                   <button
//                     type="button"
//                     onClick={() =>
//                       navigate("/")
//                     }
//                     className="
//                       inline-flex
//                       items-center
//                       justify-center
//                       gap-2
//                       rounded-lg
//                       bg-slate-900
//                       px-5
//                       py-3
//                       text-sm
//                       font-semibold
//                       text-white
//                       transition
//                       hover:bg-slate-800
//                       focus:outline-none
//                       focus:ring-4
//                       focus:ring-slate-300
//                     "
//                   >
//                     <Home
//                       size={17}
//                       aria-hidden="true"
//                     />

//                     Back to dashboard
//                   </button>

//                   <button
//                     type="button"
//                     onClick={() =>
//                       navigate(
//                         `/requests/${requestId}`
//                       )
//                     }
//                     className="
//                       inline-flex
//                       items-center
//                       justify-center
//                       gap-2
//                       rounded-lg
//                       border
//                       border-slate-300
//                       bg-white
//                       px-5
//                       py-3
//                       text-sm
//                       font-semibold
//                       text-slate-700
//                       transition
//                       hover:bg-slate-50
//                       focus:outline-none
//                       focus:ring-4
//                       focus:ring-blue-100
//                     "
//                   >
//                     View request
//                   </button>
//                 </div>
//               </>
//             ) : (
//               <>
//                 {/* Error icon */}
//                 <div
//                   className="
//                     mx-auto
//                     flex
//                     h-16
//                     w-16
//                     items-center
//                     justify-center
//                     rounded-full
//                     bg-red-50
//                     text-red-600
//                   "
//                   aria-hidden="true"
//                 >
//                   <AlertCircle
//                     size={34}
//                   />
//                 </div>

//                 <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-red-600">
//                   Decision failed
//                 </p>

//                 <h1
//                   id="completion-heading"
//                   tabIndex={-1}
//                   className="
//                     mt-2
//                     text-2xl
//                     font-bold
//                     tracking-tight
//                     text-slate-900
//                     outline-none
//                     sm:text-3xl
//                   "
//                 >
//                   We couldn't update the request
//                 </h1>

//                 <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500">
//                   {message}
//                 </p>

//                 <div
//                   role="alert"
//                   className="
//                     mx-auto
//                     mt-7
//                     max-w-lg
//                     rounded-xl
//                     border
//                     border-red-200
//                     bg-red-50
//                     p-4
//                     text-left
//                   "
//                 >
//                   <p className="text-sm font-semibold text-red-900">
//                     No decision was recorded.
//                   </p>

//                   <p className="mt-1 text-sm leading-6 text-red-700">
//                     You can return to the request and
//                     try the action again.
//                   </p>
//                 </div>

//                 <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
//                   <button
//                     type="button"
//                     onClick={() =>
//                       navigate(
//                         `/requests/${requestId}`
//                       )
//                     }
//                     className="
//                       inline-flex
//                       items-center
//                       justify-center
//                       gap-2
//                       rounded-lg
//                       bg-slate-900
//                       px-5
//                       py-3
//                       text-sm
//                       font-semibold
//                       text-white
//                       transition
//                       hover:bg-slate-800
//                       focus:outline-none
//                       focus:ring-4
//                       focus:ring-slate-300
//                     "
//                   >
//                     <RotateCcw
//                       size={17}
//                       aria-hidden="true"
//                     />

//                     Try again
//                   </button>

//                   <button
//                     type="button"
//                     onClick={() =>
//                       navigate("/")
//                     }
//                     className="
//                       inline-flex
//                       items-center
//                       justify-center
//                       gap-2
//                       rounded-lg
//                       border
//                       border-slate-300
//                       bg-white
//                       px-5
//                       py-3
//                       text-sm
//                       font-semibold
//                       text-slate-700
//                       transition
//                       hover:bg-slate-50
//                       focus:outline-none
//                       focus:ring-4
//                       focus:ring-blue-100
//                     "
//                   >
//                     <ArrowLeft
//                       size={17}
//                       aria-hidden="true"
//                     />

//                     Back to dashboard
//                   </button>
//                 </div>
//               </>
//             )}
//           </main>
//         </div>
//       </div>
//     </AppShell>
//   );
// }