import {
  ArrowLeft,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import AppShell from "../components/layout/AppShell";

import RequestDetails from "../components/approval/RequestDetails";
import RequestDocuments from "../components/approval/RequestDocuments";
import RequestTimeline from "../components/approval/RequestTimeline";
import RequestComments from "../components/approval/RequestComments";

import RequestLoadingState from "../components/approval/RequestLoadingState";
import RequestErrorState from "../components/approval/RequestErrorState";
import DecisionModal from "../components/approval/DecisionModal";

import StatusBadge from "../components/ui/StatusBadge";

import {
  decideRequest,
  getRequestById,
} from "../services/approvalService";

import type {
  ApprovalRequest,
  DecisionType,
} from "../types/approval";

export default function RequestReview() {
  const { id } = useParams<{
    id: string;
  }>();

  const navigate = useNavigate();

  const [request, setRequest] =
    useState<ApprovalRequest | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const [selectedDecision, setSelectedDecision] =
    useState<DecisionType | null>(null);

  const [decisionError, setDecisionError] =
    useState<string | null>(null);

  const loadRequest = async () => {
    if (!id) {
      setError(
        "The request ID is missing."
      );

      setLoading(false);

      return;
    }

    try {
      setLoading(true);
      setError(null);

      const data =
        await getRequestById(id);

      if (!data) {
        setError(
          "The approval request could not be found."
        );

        return;
      }

      setRequest(data);
    } catch (err) {
      console.error(err);

      setError(
        "We couldn't load this approval request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadRequest();
  }, [id]);

  const handleDecision = (
    decision: DecisionType
  ) => {
    setDecisionError(null);
    setSelectedDecision(decision);
  };

  const handleCloseDecision = () => {
    setSelectedDecision(null);
    setDecisionError(null);
  };

  const handleConfirmDecision = async (
    comment: string
  ) => {
    if (!request) {
      throw new Error(
        "Request information is unavailable."
      );
    }

    if (!selectedDecision) {
      throw new Error(
        "No decision has been selected."
      );
    }

    try {
      setDecisionError(null);

      await decideRequest(
        request.id,
        selectedDecision,
        comment
      );

      setSelectedDecision(null);

      navigate(
        "/decision-completion",
        {
          replace: true,
          state: {
            success: true,
            decision: selectedDecision,
            requestId: request.id,
            requestTitle: request.title,
            message:
              "Your decision has been recorded successfully.",
          },
        }
      );
    } catch (err) {
      console.error(err);

      const message =
        err instanceof Error
          ? err.message
          : "We couldn't save your decision. Please try again.";

      setDecisionError(message);

      throw err;
    }
  };

  const isPending =
    request?.status === "Pending Review";

  return (
    <AppShell>
      <div className="min-h-screen">
        {/* =====================================================
            HEADER
        ====================================================== */}

        <header className="border-b border-white/8 bg-[#080b12]/80 backdrop-blur-xl">
          <div className="mx-auto max-w-[1400px] px-4 py-5 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="
                inline-flex
                items-center
                gap-2
                rounded-lg
                border
                border-white/8
                bg-white/[0.03]
                px-3
                py-2
                text-sm
                font-semibold
                text-slate-400
                transition
                duration-200
                hover:border-cyan-400/20
                hover:bg-cyan-400/5
                hover:text-white
                focus:outline-none
                focus:ring-2
                focus:ring-cyan-400/50
              "
            >
              <ArrowLeft
                size={16}
                aria-hidden="true"
              />

              Back to dashboard
            </button>

            {!loading &&
              !error &&
              request && (
                <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <ShieldCheck
                        size={16}
                        className="text-cyan-400"
                        aria-hidden="true"
                      />

                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">
                        Request review
                      </p>
                    </div>

                    <h1 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      Review approval request
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                      {request.id}{" "}
                      <span className="mx-1 text-slate-700">
                        •
                      </span>{" "}
                      {request.title}
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/[0.035] p-1.5">
                    <StatusBadge
                      status={request.status}
                    />
                  </div>
                </div>
              )}
          </div>
        </header>

        {/* =====================================================
            CONTENT
        ====================================================== */}

        <main className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8">
          {loading && (
            <RequestLoadingState />
          )}

          {!loading && error && (
            <RequestErrorState
              message={error}
              onRetry={() => void loadRequest()}
              loading={loading}
            />
          )}

          {!loading &&
            !error &&
            request && (
              <div className="space-y-6">
                <div className="animate-[fadeIn_0.4s_ease-out]">
                  <RequestDetails
                    request={request}
                  />
                </div>

                <div className="animate-[fadeIn_0.5s_ease-out]">
                  <RequestDocuments
                    request={request}
                  />
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                  <RequestTimeline
                    request={request}
                  />

                  <RequestComments
                    request={request}
                  />
                </div>

                {/* =================================================
                    DECISION PANEL
                ================================================== */}

                <section
                  aria-labelledby="decision-heading"
                  className="
                    relative
                    overflow-hidden
                    rounded-2xl
                    border
                    border-cyan-400/15
                    bg-gradient-to-br
                    from-cyan-400/[0.06]
                    via-white/[0.025]
                    to-blue-500/[0.04]
                    p-5
                    shadow-2xl
                    shadow-black/20
                    sm:p-7
                  "
                >
                  <div
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute
                      -right-24
                      -top-24
                      h-48
                      w-48
                      rounded-full
                      bg-cyan-400/10
                      blur-3xl
                    "
                  />

                  <div className="relative">
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                        <ShieldCheck
                          size={21}
                          aria-hidden="true"
                        />
                      </div>

                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-400">
                          Review decision
                        </p>

                        <h2
                          id="decision-heading"
                          className="mt-1 text-xl font-bold text-white"
                        >
                          What would you like to do?
                        </h2>

                        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
                          Review the request information,
                          documents and history before
                          making a deliberate decision.
                        </p>
                      </div>
                    </div>

                    {!isPending ? (
                      <div className="mt-6 rounded-xl border border-white/8 bg-white/[0.035] p-4">
                        <p className="text-sm font-semibold text-white">
                          This request has already been
                          processed.
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                          Decision actions are no longer
                          available for this request.
                        </p>
                      </div>
                    ) : (
                      <div className="mt-6 grid gap-3 md:grid-cols-3">
                        <button
                          type="button"
                          onClick={() =>
                            handleDecision(
                              "Approve"
                            )
                          }
                          className="
                            group
                            inline-flex
                            min-h-12
                            items-center
                            justify-center
                            gap-2
                            rounded-xl
                            border
                            border-emerald-400/20
                            bg-emerald-400/10
                            px-4
                            py-3
                            text-sm
                            font-bold
                            text-emerald-300
                            transition
                            duration-200
                            hover:-translate-y-0.5
                            hover:border-emerald-300/40
                            hover:bg-emerald-400/15
                            hover:shadow-lg
                            hover:shadow-emerald-950/20
                            focus:outline-none
                            focus:ring-4
                            focus:ring-emerald-400/20
                          "
                        >
                          <CheckCircle2
                            size={18}
                            aria-hidden="true"
                          />

                          Approve
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleDecision(
                              "Reject"
                            )
                          }
                          className="
                            group
                            inline-flex
                            min-h-12
                            items-center
                            justify-center
                            gap-2
                            rounded-xl
                            border
                            border-red-400/20
                            bg-red-400/10
                            px-4
                            py-3
                            text-sm
                            font-bold
                            text-red-300
                            transition
                            duration-200
                            hover:-translate-y-0.5
                            hover:border-red-300/40
                            hover:bg-red-400/15
                            hover:shadow-lg
                            hover:shadow-red-950/20
                            focus:outline-none
                            focus:ring-4
                            focus:ring-red-400/20
                          "
                        >
                          <XCircle
                            size={18}
                            aria-hidden="true"
                          />

                          Reject
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleDecision(
                              "Return for Correction"
                            )
                          }
                          className="
                            group
                            inline-flex
                            min-h-12
                            items-center
                            justify-center
                            gap-2
                            rounded-xl
                            border
                            border-amber-400/20
                            bg-amber-400/10
                            px-4
                            py-3
                            text-sm
                            font-bold
                            text-amber-300
                            transition
                            duration-200
                            hover:-translate-y-0.5
                            hover:border-amber-300/40
                            hover:bg-amber-400/15
                            hover:shadow-lg
                            hover:shadow-amber-950/20
                            focus:outline-none
                            focus:ring-4
                            focus:ring-amber-400/20
                          "
                        >
                          <RotateCcw
                            size={18}
                            aria-hidden="true"
                          />

                          Return for Correction
                        </button>
                      </div>
                    )}

                    {decisionError && (
                      <div
                        role="alert"
                        className="mt-4 rounded-xl border border-red-400/20 bg-red-400/10 p-4"
                      >
                        <p className="text-sm font-semibold text-red-300">
                          Decision could not be saved.
                        </p>

                        <p className="mt-1 text-sm text-red-400/80">
                          {decisionError}
                        </p>
                      </div>
                    )}
                  </div>
                </section>
              </div>
            )}
        </main>

        {request && (
          <DecisionModal
            isOpen={
              selectedDecision !== null
            }
            decision={selectedDecision}
            requestId={request.id}
            requestTitle={request.title}
            onClose={
              handleCloseDecision
            }
            onConfirm={
              handleConfirmDecision
            }
          />
        )}
      </div>
    </AppShell>
  );
}



// import {
//   ArrowLeft,
//   CheckCircle2,
//   RotateCcw,
//   XCircle,
// } from "lucide-react";

// import {
//   useEffect,
//   useState,
// } from "react";

// import {
//   useNavigate,
//   useParams,
// } from "react-router-dom";

// import AppShell from "../components/layout/AppShell";

// import RequestDetails from "../components/approval/RequestDetails";
// import RequestDocuments from "../components/approval/RequestDocuments";
// import RequestTimeline from "../components/approval/RequestTimeline";
// import RequestComments from "../components/approval/RequestComments";

// import RequestLoadingState from "../components/approval/RequestLoadingState";
// import RequestErrorState from "../components/approval/RequestErrorState";
// import DecisionModal from "../components/approval/DecisionModal";

// import StatusBadge from "../components/ui/StatusBadge";

// import {
//   decideRequest,
//   getRequestById,
// } from "../services/approvalService";

// import type {
//   ApprovalRequest,
//   DecisionType,
// } from "../types/approval";

// export default function RequestReview() {
//   const { id } = useParams<{
//     id: string;
//   }>();

//   const navigate = useNavigate();

//   const [request, setRequest] =
//     useState<ApprovalRequest | null>(null);

//   const [loading, setLoading] =
//     useState(true);

//   const [error, setError] =
//     useState<string | null>(null);

//   const [selectedDecision, setSelectedDecision] =
//     useState<DecisionType | null>(null);

//   const [decisionError, setDecisionError] =
//     useState<string | null>(null);

//   const loadRequest = async () => {
//     if (!id) {
//       setError(
//         "The request ID is missing."
//       );

//       setLoading(false);

//       return;
//     }

//     try {
//       setLoading(true);
//       setError(null);

//       const data =
//         await getRequestById(id);

//       if (!data) {
//         setError(
//           "The approval request could not be found."
//         );

//         return;
//       }

//       setRequest(data);
//     } catch (err) {
//       console.error(err);

//       setError(
//         "We couldn't load this approval request. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     void loadRequest();
//   }, [id]);

//   /*
//    * Opens the decision modal.
//    */
//   const handleDecision = (
//     decision: DecisionType
//   ) => {
//     setDecisionError(null);

//     setSelectedDecision(decision);
//   };

//   /*
//    * Closes the decision modal.
//    */
//   const handleCloseDecision = () => {
//     setSelectedDecision(null);
//     setDecisionError(null);
//   };

//   /*
//    * Called by DecisionModal after the user
//    * has entered a valid comment and confirmed
//    * their decision.
//    */
//   const handleConfirmDecision = async (
//     comment: string
//   ) => {
//     if (!request) {
//       throw new Error(
//         "Request information is unavailable."
//       );
//     }

//     if (!selectedDecision) {
//       throw new Error(
//         "No decision has been selected."
//       );
//     }

//     try {
//       setDecisionError(null);

//       /*
//        * Call the mock approval API.
//        *
//        * The exact shape expected here depends
//        * on approvalService.ts.
//        */
//       await decideRequest(
//         request.id,
//         selectedDecision,
//         comment
//       );

//       /*
//        * Close the modal before navigating.
//        */
//       setSelectedDecision(null);

//       /*
//        * Send useful information to the completion
//        * page through React Router state.
//        */
//       navigate(
//         "/decision-completion",
//         {
//           replace: true,
//           state: {
//             success: true,
//             decision: selectedDecision,
//             requestId: request.id,
//             requestTitle: request.title,
//             message:
//               "Your decision has been recorded successfully.",
//           },
//         }
//       );
//     } catch (err) {
//       console.error(err);

//       const message =
//         err instanceof Error
//           ? err.message
//           : "We couldn't save your decision. Please try again.";

//       setDecisionError(message);

//       /*
//        * Throw the error back to DecisionModal.
//        *
//        * This allows the modal to display its own
//        * retry/error state.
//        */
//       throw err;
//     }
//   };

//   const isPending =
//     request?.status === "Pending Review";

//   return (
//     <AppShell>
//       <div className="min-h-screen">
//         {/* =====================================================
//             PAGE HEADER
//         ====================================================== */}
//         <div className="border-b border-slate-200 bg-white">
//           <div className="mx-auto max-w-[1400px] px-4 py-5 sm:px-6 lg:px-8">
//             <button
//               type="button"
//               onClick={() => navigate("/")}
//               className="
//                 inline-flex
//                 items-center
//                 gap-2
//                 rounded-lg
//                 px-2
//                 py-2
//                 text-sm
//                 font-semibold
//                 text-slate-600
//                 transition
//                 hover:bg-slate-100
//                 hover:text-slate-900
//                 focus:outline-none
//                 focus:ring-2
//                 focus:ring-blue-500
//                 focus:ring-offset-2
//               "
//             >
//               <ArrowLeft
//                 size={17}
//                 aria-hidden="true"
//               />

//               Back to dashboard
//             </button>

//             {!loading &&
//               !error &&
//               request && (
//                 <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//                   <div>
//                     <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
//                       Request review
//                     </p>

//                     <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
//                       Review approval request
//                     </h1>

//                     <p className="mt-1 text-sm text-slate-500">
//                       {request.id} ·{" "}
//                       {request.title}
//                     </p>
//                   </div>

//                   <StatusBadge
//                     status={request.status}
//                   />
//                 </div>
//               )}
//           </div>
//         </div>

//         {/* =====================================================
//             MAIN CONTENT
//         ====================================================== */}
//         <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8">
//           {/* =================================================
//               LOADING STATE
//           ================================================== */}
//           {loading && (
//             <RequestLoadingState />
//           )}

//           {/* =================================================
//               ERROR STATE
//           ================================================== */}
//           {!loading && error && (
//             <RequestErrorState
//               message={error}
//               onRetry={() => void loadRequest()}
//               loading={loading}
//             />
//           )}

//           {/* =================================================
//               REQUEST CONTENT
//           ================================================== */}
//           {!loading &&
//             !error &&
//             request && (
//               <div className="space-y-6">
//                 {/* Request details */}
//                 <RequestDetails
//                   request={request}
//                 />

//                 {/* Documents */}
//                 <RequestDocuments
//                   request={request}
//                 />

//                 {/* Timeline + comments */}
//                 <div className="grid gap-6 lg:grid-cols-2">
//                   <RequestTimeline
//                     request={request}
//                   />

//                   <RequestComments
//                     request={request}
//                   />
//                 </div>

//                 {/* =================================================
//                     DECISION AREA
//                 ================================================== */}
//                 <section
//                   aria-labelledby="decision-heading"
//                   className="
//                     rounded-xl
//                     border
//                     border-slate-200
//                     bg-white
//                     p-5
//                     shadow-sm
//                     sm:p-6
//                   "
//                 >
//                   <div>
//                     <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
//                       Review decision
//                     </p>

//                     <h2
//                       id="decision-heading"
//                       className="mt-1 text-lg font-bold text-slate-900"
//                     >
//                       What would you like to do?
//                     </h2>

//                     <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
//                       Review all request information
//                       before making a decision. Your
//                       decision will be recorded in the
//                       request history.
//                     </p>
//                   </div>

//                   {/* =================================================
//                       ALREADY PROCESSED
//                   ================================================== */}
//                   {!isPending ? (
//                     <div
//                       className="
//                         mt-5
//                         rounded-lg
//                         border
//                         border-slate-200
//                         bg-slate-50
//                         p-4
//                       "
//                     >
//                       <p className="text-sm font-semibold text-slate-800">
//                         This request has already been
//                         processed.
//                       </p>

//                       <p className="mt-1 text-sm text-slate-500">
//                         The available decision actions
//                         are disabled because the request
//                         is no longer pending review.
//                       </p>
//                     </div>
//                   ) : (
//                     /* =================================================
//                        DECISION BUTTONS
//                     ================================================== */
//                     <div className="mt-5 grid gap-3 sm:grid-cols-3">
//                       {/* Approve */}
//                       <button
//                         type="button"
//                         onClick={() =>
//                           handleDecision(
//                             "Approve"
//                           )
//                         }
//                         className="
//                           inline-flex
//                           min-h-11
//                           items-center
//                           justify-center
//                           gap-2
//                           rounded-lg
//                           bg-emerald-600
//                           px-4
//                           py-3
//                           text-sm
//                           font-semibold
//                           text-white
//                           transition
//                           hover:bg-emerald-700
//                           focus:outline-none
//                           focus:ring-4
//                           focus:ring-emerald-200
//                         "
//                       >
//                         <CheckCircle2
//                           size={18}
//                           aria-hidden="true"
//                         />

//                         Approve
//                       </button>

//                       {/* Reject */}
//                       <button
//                         type="button"
//                         onClick={() =>
//                           handleDecision(
//                             "Reject"
//                           )
//                         }
//                         className="
//                           inline-flex
//                           min-h-11
//                           items-center
//                           justify-center
//                           gap-2
//                           rounded-lg
//                           bg-red-600
//                           px-4
//                           py-3
//                           text-sm
//                           font-semibold
//                           text-white
//                           transition
//                           hover:bg-red-700
//                           focus:outline-none
//                           focus:ring-4
//                           focus:ring-red-200
//                         "
//                       >
//                         <XCircle
//                           size={18}
//                           aria-hidden="true"
//                         />

//                         Reject
//                       </button>

//                       {/* Return */}
//                       <button
//                         type="button"
//                         onClick={() =>
//                           handleDecision(
//                             "Return for Correction"
//                           )
//                         }
//                         className="
//                           inline-flex
//                           min-h-11
//                           items-center
//                           justify-center
//                           gap-2
//                           rounded-lg
//                           bg-amber-500
//                           px-4
//                           py-3
//                           text-sm
//                           font-semibold
//                           text-white
//                           transition
//                           hover:bg-amber-600
//                           focus:outline-none
//                           focus:ring-4
//                           focus:ring-amber-200
//                         "
//                       >
//                         <RotateCcw
//                           size={18}
//                           aria-hidden="true"
//                         />

//                         Return for Correction
//                       </button>
//                     </div>
//                   )}

//                   {/* =================================================
//                       DECISION ERROR
//                   ================================================== */}
//                   {decisionError && (
//                     <div
//                       role="alert"
//                       className="
//                         mt-4
//                         rounded-lg
//                         border
//                         border-red-200
//                         bg-red-50
//                         p-4
//                       "
//                     >
//                       <p className="text-sm font-semibold text-red-900">
//                         Decision could not be saved.
//                       </p>

//                       <p className="mt-1 text-sm text-red-700">
//                         {decisionError}
//                       </p>
//                     </div>
//                   )}
//                 </section>
//               </div>
//             )}
//         </div>

//         {/* =====================================================
//             DECISION MODAL
//         ====================================================== */}
//         {request && (
//           <DecisionModal
//             isOpen={
//               selectedDecision !== null
//             }
//             decision={selectedDecision}
//             requestId={request.id}
//             requestTitle={request.title}
//             onClose={
//               handleCloseDecision
//             }
//             onConfirm={
//               handleConfirmDecision
//             }
//           />
//         )}
//       </div>
//     </AppShell>
//   );
// }

// // import {
// //   ArrowLeft,
// //   CheckCircle2,
// //   RotateCcw,
// //   XCircle,
// // } from "lucide-react";

// // import {
// //   useEffect,
// //   useState,
// // } from "react";

// // import {
// //   useNavigate,
// //   useParams,
// // } from "react-router-dom";

// // import AppShell from "../components/layout/AppShell";

// // import RequestDetails from "../components/approval/RequestDetails";
// // import RequestDocuments from "../components/approval/RequestDocuments";
// // import RequestTimeline from "../components/approval/RequestTimeline";
// // import RequestComments from "../components/approval/RequestComments";

// // import RequestLoadingState from "../components/approval/RequestLoadingState";
// // import RequestErrorState from "../components/approval/RequestErrorState";

// // import StatusBadge from "../components/ui/StatusBadge";

// // import {
// //   getRequestById,
// // } from "../services/approvalService";

// // import type {
// //   ApprovalRequest,
// //   DecisionType,
// // } from "../types/approval";

// // export default function RequestReview() {
// //   const { id } = useParams<{
// //     id: string;
// //   }>();

// //   const navigate = useNavigate();

// //   const [request, setRequest] =
// //     useState<ApprovalRequest | null>(null);

// //   const [loading, setLoading] =
// //     useState(true);

// //   const [error, setError] =
// //     useState<string | null>(null);

// //   const [selectedDecision, setSelectedDecision] =
// //     useState<DecisionType | null>(null);

// //   const loadRequest = async () => {
// //     if (!id) {
// //       setError(
// //         "The request ID is missing."
// //       );

// //       setLoading(false);

// //       return;
// //     }

// //     try {
// //       setLoading(true);
// //       setError(null);

// //       const data =
// //         await getRequestById(id);

// //       if (!data) {
// //         setError(
// //           "The approval request could not be found."
// //         );

// //         return;
// //       }

// //       setRequest(data);
// //     } catch (err) {
// //       console.error(err);

// //       setError(
// //         "We couldn't load this approval request. Please try again."
// //       );
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     void loadRequest();
// //   }, [id]);

// //   const handleDecision = (
// //     decision: DecisionType
// //   ) => {
// //     setSelectedDecision(decision);

// //     /*
// //      * The actual confirmation and API action
// //      * will be handled by DecisionModal.
// //      *
// //      * We are deliberately keeping the decision
// //      * state here so RequestReview owns the
// //      * request-level workflow.
// //      */
// //   };

// //   const isPending =
// //     request?.status === "Pending Review";

// //   return (
// //     <AppShell>
// //       <div className="min-h-screen">
// //         {/* Header */}
// //         <div className="border-b border-slate-200 bg-white">
// //           <div className="mx-auto max-w-[1400px] px-4 py-5 sm:px-6 lg:px-8">
// //             <button
// //               type="button"
// //               onClick={() => navigate("/")}
// //               className="
// //                 inline-flex
// //                 items-center
// //                 gap-2
// //                 rounded-lg
// //                 px-2
// //                 py-2
// //                 text-sm
// //                 font-semibold
// //                 text-slate-600
// //                 transition
// //                 hover:bg-slate-100
// //                 hover:text-slate-900
// //                 focus:outline-none
// //                 focus:ring-2
// //                 focus:ring-blue-500
// //                 focus:ring-offset-2
// //               "
// //             >
// //               <ArrowLeft
// //                 size={17}
// //                 aria-hidden="true"
// //               />

// //               Back to dashboard
// //             </button>

// //             {!loading &&
// //               !error &&
// //               request && (
// //                 <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
// //                   <div>
// //                     <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
// //                       Request review
// //                     </p>

// //                     <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
// //                       Review approval request
// //                     </h1>

// //                     <p className="mt-1 text-sm text-slate-500">
// //                       {request.id} ·{" "}
// //                       {request.title}
// //                     </p>
// //                   </div>

// //                   <StatusBadge
// //                     status={request.status}
// //                   />
// //                 </div>
// //               )}
// //           </div>
// //         </div>

// //         <div className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8">
// //           {/* Loading */}
// //           {loading && (
// //             <RequestLoadingState />
// //           )}

// //           {/* Error */}
// //           {!loading && error && (
// //             <RequestErrorState
// //               message={error}
// //               onRetry={() => void loadRequest()}
// //               loading={loading}
// //             />
// //           )}

// //           {/* Content */}
// //           {!loading &&
// //             !error &&
// //             request && (
// //               <div className="space-y-6">
// //                 {/* Main request information */}
// //                 <RequestDetails
// //                   request={request}
// //                 />

// //                 {/* Documents */}
// //                 <RequestDocuments
// //                   request={request}
// //                 />

// //                 {/* Two-column review history */}
// //                 <div className="grid gap-6 lg:grid-cols-2">
// //                   <RequestTimeline
// //                     request={request}
// //                   />

// //                   <RequestComments
// //                     request={request}
// //                   />
// //                 </div>

// //                 {/* Decision area */}
// //                 <section
// //                   aria-labelledby="decision-heading"
// //                   className="
// //                     rounded-xl
// //                     border
// //                     border-slate-200
// //                     bg-white
// //                     p-5
// //                     shadow-sm
// //                     sm:p-6
// //                   "
// //                 >
// //                   <div>
// //                     <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
// //                       Review decision
// //                     </p>

// //                     <h2
// //                       id="decision-heading"
// //                       className="mt-1 text-lg font-bold text-slate-900"
// //                     >
// //                       What would you like to do?
// //                     </h2>

// //                     <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
// //                       Review all request information
// //                       before making a decision. Your
// //                       decision will be recorded in the
// //                       request history.
// //                     </p>
// //                   </div>

// //                   {!isPending ? (
// //                     <div
// //                       className="
// //                         mt-5
// //                         rounded-lg
// //                         border
// //                         border-slate-200
// //                         bg-slate-50
// //                         p-4
// //                       "
// //                     >
// //                       <p className="text-sm font-semibold text-slate-800">
// //                         This request has already been
// //                         processed.
// //                       </p>

// //                       <p className="mt-1 text-sm text-slate-500">
// //                         The available decision actions
// //                         are disabled because the request
// //                         is no longer pending review.
// //                       </p>
// //                     </div>
// //                   ) : (
// //                     <div className="mt-5 grid gap-3 sm:grid-cols-3">
// //                       <button
// //                         type="button"
// //                         onClick={() =>
// //                           handleDecision(
// //                             "Approve"
// //                           )
// //                         }
// //                         className="
// //                           inline-flex
// //                           items-center
// //                           justify-center
// //                           gap-2
// //                           rounded-lg
// //                           bg-emerald-600
// //                           px-4
// //                           py-3
// //                           text-sm
// //                           font-semibold
// //                           text-white
// //                           transition
// //                           hover:bg-emerald-700
// //                           focus:outline-none
// //                           focus:ring-4
// //                           focus:ring-emerald-200
// //                         "
// //                       >
// //                         <CheckCircle2
// //                           size={18}
// //                           aria-hidden="true"
// //                         />

// //                         Approve
// //                       </button>

// //                       <button
// //                         type="button"
// //                         onClick={() =>
// //                           handleDecision(
// //                             "Reject"
// //                           )
// //                         }
// //                         className="
// //                           inline-flex
// //                           items-center
// //                           justify-center
// //                           gap-2
// //                           rounded-lg
// //                           bg-red-600
// //                           px-4
// //                           py-3
// //                           text-sm
// //                           font-semibold
// //                           text-white
// //                           transition
// //                           hover:bg-red-700
// //                           focus:outline-none
// //                           focus:ring-4
// //                           focus:ring-red-200
// //                         "
// //                       >
// //                         <XCircle
// //                           size={18}
// //                           aria-hidden="true"
// //                         />

// //                         Reject
// //                       </button>

// //                       <button
// //                         type="button"
// //                         onClick={() =>
// //                           handleDecision(
// //                             "Return for Correction"
// //                           )
// //                         }
// //                         className="
// //                           inline-flex
// //                           items-center
// //                           justify-center
// //                           gap-2
// //                           rounded-lg
// //                           bg-amber-500
// //                           px-4
// //                           py-3
// //                           text-sm
// //                           font-semibold
// //                           text-white
// //                           transition
// //                           hover:bg-amber-600
// //                           focus:outline-none
// //                           focus:ring-4
// //                           focus:ring-amber-200
// //                         "
// //                       >
// //                         <RotateCcw
// //                           size={18}
// //                           aria-hidden="true"
// //                         />

// //                         Return for Correction
// //                       </button>
// //                     </div>
// //                   )}

// //                   {/* Temporary decision indicator.
// //                       DecisionModal will replace this. */}
// //                   {selectedDecision && (
// //                     <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-4">
// //                       <p className="text-sm font-semibold text-blue-900">
// //                         Selected decision:{" "}
// //                         {selectedDecision}
// //                       </p>

// //                       <p className="mt-1 text-sm text-blue-700">
// //                         Confirmation dialog will be
// //                         displayed here.
// //                       </p>
// //                     </div>
// //                   )}
// //                 </section>
// //               </div>
// //             )}
// //         </div>
// //       </div>
// //     </AppShell>
// //   );
// // }