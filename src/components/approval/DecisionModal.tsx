import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  RotateCcw,
  X,
  XCircle,
} from "lucide-react";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import type {
  DecisionType,
} from "../../types/approval";

interface DecisionModalProps {
  isOpen: boolean;
  decision: DecisionType | null;
  requestId: string;
  requestTitle?: string;
  onClose: () => void;
  onConfirm: (
    comment: string
  ) => Promise<void>;
}

export default function DecisionModal({
  isOpen,
  decision,
  requestId,
  requestTitle,
  onClose,
  onConfirm,
}: DecisionModalProps) {
  const [comment, setComment] =
    useState("");

  const [error, setError] =
    useState<string | null>(null);

  const [submitting, setSubmitting] =
    useState(false);

  const textareaRef =
    useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isOpen) {
      setComment("");
      setError(null);

      window.setTimeout(() => {
        textareaRef.current?.focus();
      }, 50);
    }
  }, [isOpen, decision]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const originalOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        originalOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (
      event: KeyboardEvent
    ) => {
      if (
        event.key === "Escape" &&
        !submitting
      ) {
        onClose();
      }
    };

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [
    isOpen,
    submitting,
    onClose,
  ]);

  if (!isOpen || !decision) {
    return null;
  }

  const trimmedComment =
    comment.trim();

  const isCommentValid =
    trimmedComment.length >= 5;

  const getDecisionConfig = () => {
    switch (decision) {
      case "Approve":
        return {
          title: "Approve request?",
          description:
            "You are about to approve this request. Confirm that you have reviewed the request details and supporting information.",
          icon: CheckCircle2,
          iconContainer:
            "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
          button:
            "bg-emerald-500 hover:bg-emerald-400 focus:ring-emerald-400/20",
          label: "Approve request",
        };

      case "Reject":
        return {
          title: "Reject request?",
          description:
            "You are about to reject this request. Make sure your review comment clearly explains the reason for the decision.",
          icon: XCircle,
          iconContainer:
            "border-red-400/20 bg-red-400/10 text-red-300",
          button:
            "bg-red-500 hover:bg-red-400 focus:ring-red-400/20",
          label: "Reject request",
        };

      case "Return for Correction":
        return {
          title:
            "Return request for correction?",
          description:
            "The request will be sent back to the requester for changes. Explain what needs to be corrected.",
          icon: RotateCcw,
          iconContainer:
            "border-amber-400/20 bg-amber-400/10 text-amber-300",
          button:
            "bg-amber-500 hover:bg-amber-400 focus:ring-amber-400/20",
          label:
            "Return for correction",
        };

      default:
        return {
          title: "Confirm decision",
          description:
            "Please confirm your decision.",
          icon: AlertCircle,
          iconContainer:
            "border-white/10 bg-white/[0.05] text-slate-300",
          button:
            "bg-cyan-400 hover:bg-cyan-300 focus:ring-cyan-400/20 text-slate-950",
          label: "Confirm decision",
        };
    }
  };

  const config =
    getDecisionConfig();

  const DecisionIcon =
    config.icon;

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (submitting) {
      return;
    }

    if (!isCommentValid) {
      setError(
        "Please enter a review comment of at least 5 characters."
      );

      textareaRef.current?.focus();

      return;
    }

    try {
      setError(null);
      setSubmitting(true);

      await onConfirm(
        trimmedComment
      );
    } catch (err) {
      console.error(err);

      setError(
        "We couldn't save your decision. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleBackdropClick = (
    event: React.MouseEvent<HTMLDivElement>
  ) => {
    if (
      event.target === event.currentTarget &&
      !submitting
    ) {
      onClose();
    }
  };

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/70
        p-4
        backdrop-blur-md
      "
      role="presentation"
      onMouseDown={handleBackdropClick}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="decision-modal-title"
        aria-describedby="decision-modal-description"
        className="
          flex
          max-h-[90vh]
          w-full
          max-w-lg
          flex-col
          overflow-hidden
          rounded-2xl
          border
          border-white/10
          bg-[#0b0f17]
          shadow-2xl
          shadow-black/50
        "
        onMouseDown={(event) =>
          event.stopPropagation()
        }
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-white/10 px-5 py-5 sm:px-6">
          <div className="flex items-start gap-3">
            <div
              className={`
                flex
                h-11
                w-11
                shrink-0
                items-center
                justify-center
                rounded-full
                border
                ${config.iconContainer}
              `}
              aria-hidden="true"
            >
              <DecisionIcon
                size={22}
              />
            </div>

            <div>
              <h2
                id="decision-modal-title"
                className="
                  text-lg
                  font-bold
                  text-white
                "
              >
                {config.title}
              </h2>

              <p className="mt-1 text-xs font-medium text-slate-500">
                Request {requestId}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            aria-label="Close confirmation dialog"
            className="
              ml-3
              inline-flex
              h-9
              w-9
              shrink-0
              items-center
              justify-center
              rounded-lg
              text-slate-500
              transition
              hover:bg-white/[0.06]
              hover:text-white
              focus:outline-none
              focus:ring-4
              focus:ring-cyan-400/10
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            <X
              size={18}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-5 py-5 sm:px-6">
          {requestTitle && (
            <div className="rounded-lg border border-white/10 bg-white/[0.035] p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Request
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-200">
                {requestTitle}
              </p>
            </div>
          )}

          <p
            id="decision-modal-description"
            className="mt-4 text-sm leading-6 text-slate-400"
          >
            {config.description}
          </p>

          <form
            id="decision-form"
            onSubmit={handleSubmit}
            className="mt-5"
          >
            <label
              htmlFor="decision-comment"
              className="
                block
                text-sm
                font-semibold
                text-slate-200
              "
            >
              Review comment
              <span
                className="ml-1 text-red-400"
                aria-hidden="true"
              >
                *
              </span>
            </label>

            <p
              id="decision-comment-help"
              className="mt-1 text-xs leading-5 text-slate-500"
            >
              Explain the reason for your
              decision. This comment will be
              recorded in the activity history.
            </p>

            <textarea
              ref={textareaRef}
              id="decision-comment"
              name="decisionComment"
              value={comment}
              onChange={(event) => {
                setComment(
                  event.target.value
                );

                if (error) {
                  setError(null);
                }
              }}
              disabled={submitting}
              required
              minLength={5}
              rows={5}
              aria-describedby="decision-comment-help"
              aria-invalid={
                error
                  ? "true"
                  : "false"
              }
              className="
                mt-3
                block
                w-full
                resize-y
                rounded-lg
                border
                border-white/10
                bg-[#080b12]
                px-3
                py-3
                text-sm
                text-slate-200
                outline-none
                transition
                placeholder:text-slate-600
                focus:border-cyan-400/50
                focus:ring-4
                focus:ring-cyan-400/10
                disabled:cursor-not-allowed
                disabled:bg-white/[0.02]
                disabled:text-slate-500
              "
              placeholder="Enter your review comment..."
            />

            <div className="mt-2 flex items-center justify-between">
              <p className="text-xs text-slate-600">
                Minimum 5 characters
              </p>

              <p
                className={`
                  text-xs
                  ${
                    trimmedComment.length >=
                    5
                      ? "text-emerald-400"
                      : "text-slate-500"
                  }
                `}
                aria-live="polite"
              >
                {comment.length} characters
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="
                  mt-4
                  flex
                  items-start
                  gap-3
                  rounded-lg
                  border
                  border-red-400/20
                  bg-red-400/10
                  p-3
                "
              >
                <AlertCircle
                  size={18}
                  className="mt-0.5 shrink-0 text-red-400"
                  aria-hidden="true"
                />

                <p className="text-sm leading-5 text-red-300">
                  {error}
                </p>
              </div>
            )}
          </form>
        </div>

        {/* Footer */}
        <div className="border-t border-white/10 bg-white/[0.02] px-5 py-4 sm:px-6">
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="
                inline-flex
                min-h-11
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
                hover:bg-white/[0.07]
                hover:text-white
                focus:outline-none
                focus:ring-4
                focus:ring-cyan-400/10
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              Cancel
            </button>

            <button
              type="submit"
              form="decision-form"
              disabled={
                submitting ||
                !isCommentValid
              }
              className={`
                inline-flex
                min-h-11
                items-center
                justify-center
                gap-2
                rounded-lg
                px-4
                py-2.5
                text-sm
                font-semibold
                text-white
                shadow-sm
                transition
                focus:outline-none
                focus:ring-4
                disabled:cursor-not-allowed
                disabled:opacity-50
                ${config.button}
              `}
            >
              {submitting ? (
                <>
                  <Loader2
                    size={17}
                    className="animate-spin"
                    aria-hidden="true"
                  />

                  Saving decision...
                </>
              ) : (
                <>
                  <DecisionIcon
                    size={17}
                    aria-hidden="true"
                  />

                  {config.label}
                </>
              )}
            </button>
          </div>

          {submitting && (
            <p
              className="mt-3 text-center text-xs text-slate-600"
              aria-live="polite"
            >
              Please wait. Your decision is being
              saved. Do not submit again.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

// import {
//   AlertCircle,
//   CheckCircle2,
//   Loader2,
//   RotateCcw,
//   X,
//   XCircle,
// } from "lucide-react";

// import {
//   useEffect,
//   useRef,
//   useState,
// } from "react";

// import type {
//   DecisionType,
// } from "../../types/approval";

// interface DecisionModalProps {
//   isOpen: boolean;
//   decision: DecisionType | null;
//   requestId: string;
//   requestTitle?: string;
//   onClose: () => void;
//   onConfirm: (
//     comment: string
//   ) => Promise<void>;
// }

// export default function DecisionModal({
//   isOpen,
//   decision,
//   requestId,
//   requestTitle,
//   onClose,
//   onConfirm,
// }: DecisionModalProps) {
//   const [comment, setComment] =
//     useState("");

//   const [error, setError] =
//     useState<string | null>(null);

//   const [submitting, setSubmitting] =
//     useState(false);

//   const textareaRef =
//     useRef<HTMLTextAreaElement>(null);

//   const closeButtonRef =
//     useRef<HTMLButtonElement>(null);

//   /*
//    * Reset the form whenever a new
//    * decision modal is opened.
//    */
//   useEffect(() => {
//     if (isOpen) {
//       setComment("");
//       setError(null);

//       /*
//        * Give the browser a moment to render
//        * the modal before focusing the textarea.
//        */
//       window.setTimeout(() => {
//         textareaRef.current?.focus();
//       }, 50);
//     }
//   }, [isOpen, decision]);

//   /*
//    * Prevent background page scrolling
//    * while the modal is open.
//    */
//   useEffect(() => {
//     if (!isOpen) {
//       return;
//     }

//     const originalOverflow =
//       document.body.style.overflow;

//     document.body.style.overflow = "hidden";

//     return () => {
//       document.body.style.overflow =
//         originalOverflow;
//     };
//   }, [isOpen]);

//   /*
//    * Escape closes the modal unless
//    * a submission is currently happening.
//    */
//   useEffect(() => {
//     if (!isOpen) {
//       return;
//     }

//     const handleKeyDown = (
//       event: KeyboardEvent
//     ) => {
//       if (
//         event.key === "Escape" &&
//         !submitting
//       ) {
//         onClose();
//       }
//     };

//     document.addEventListener(
//       "keydown",
//       handleKeyDown
//     );

//     return () => {
//       document.removeEventListener(
//         "keydown",
//         handleKeyDown
//       );
//     };
//   }, [
//     isOpen,
//     submitting,
//     onClose,
//   ]);

//   if (!isOpen || !decision) {
//     return null;
//   }

//   const trimmedComment =
//     comment.trim();

//   const isCommentValid =
//     trimmedComment.length >= 5;

//   const getDecisionConfig = () => {
//     switch (decision) {
//       case "Approve":
//         return {
//           title: "Approve request?",
//           description:
//             "You are about to approve this request. Confirm that you have reviewed the request details and supporting information.",
//           icon: CheckCircle2,
//           iconContainer:
//             "bg-emerald-50 text-emerald-600",
//           button:
//             "bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-200",
//           label: "Approve request",
//         };

//       case "Reject":
//         return {
//           title: "Reject request?",
//           description:
//             "You are about to reject this request. Make sure your review comment clearly explains the reason for the decision.",
//           icon: XCircle,
//           iconContainer:
//             "bg-red-50 text-red-600",
//           button:
//             "bg-red-600 hover:bg-red-700 focus:ring-red-200",
//           label: "Reject request",
//         };

//       case "Return for Correction":
//         return {
//           title:
//             "Return request for correction?",
//           description:
//             "The request will be sent back to the requester for changes. Explain what needs to be corrected.",
//           icon: RotateCcw,
//           iconContainer:
//             "bg-amber-50 text-amber-600",
//           button:
//             "bg-amber-500 hover:bg-amber-600 focus:ring-amber-200",
//           label:
//             "Return for correction",
//         };

//       default:
//         return {
//           title: "Confirm decision",
//           description:
//             "Please confirm your decision.",
//           icon: AlertCircle,
//           iconContainer:
//             "bg-slate-100 text-slate-600",
//           button:
//             "bg-slate-900 hover:bg-slate-800 focus:ring-slate-200",
//           label: "Confirm decision",
//         };
//     }
//   };

//   const config =
//     getDecisionConfig();

//   const DecisionIcon =
//     config.icon;

//   const handleSubmit = async (
//     event: React.FormEvent<HTMLFormElement>
//   ) => {
//     event.preventDefault();

//     /*
//      * Duplicate-submission protection.
//      */
//     if (submitting) {
//       return;
//     }

//     /*
//      * Validate the comment.
//      */
//     if (!isCommentValid) {
//       setError(
//         "Please enter a review comment of at least 5 characters."
//       );

//       textareaRef.current?.focus();

//       return;
//     }

//     try {
//       setError(null);
//       setSubmitting(true);

//       await onConfirm(
//         trimmedComment
//       );

//       /*
//        * The parent owns navigation after
//        * successful confirmation.
//        */
//     } catch (err) {
//       console.error(err);

//       setError(
//         "We couldn't save your decision. Please try again."
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleBackdropClick = (
//     event: React.MouseEvent<HTMLDivElement>
//   ) => {
//     /*
//      * Only close when the actual backdrop
//      * itself was clicked.
//      */
//     if (
//       event.target === event.currentTarget &&
//       !submitting
//     ) {
//       onClose();
//     }
//   };

//   return (
//     <div
//       className="
//         fixed
//         inset-0
//         z-50
//         flex
//         items-center
//         justify-center
//         bg-slate-950/50
//         p-4
//         backdrop-blur-sm
//       "
//       role="presentation"
//       onMouseDown={handleBackdropClick}
//     >
//       <div
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby="decision-modal-title"
//         aria-describedby="decision-modal-description"
//         className="
//           flex
//           max-h-[90vh]
//           w-full
//           max-w-lg
//           flex-col
//           overflow-hidden
//           rounded-2xl
//           border
//           border-slate-200
//           bg-white
//           shadow-2xl
//         "
//         onMouseDown={(event) =>
//           event.stopPropagation()
//         }
//       >
//         {/* Header */}
//         <div className="flex items-start justify-between border-b border-slate-200 px-5 py-5 sm:px-6">
//           <div className="flex items-start gap-3">
//             <div
//               className={`
//                 flex
//                 h-11
//                 w-11
//                 shrink-0
//                 items-center
//                 justify-center
//                 rounded-full
//                 ${config.iconContainer}
//               `}
//               aria-hidden="true"
//             >
//               <DecisionIcon
//                 size={22}
//               />
//             </div>

//             <div>
//               <h2
//                 id="decision-modal-title"
//                 className="
//                   text-lg
//                   font-bold
//                   text-slate-900
//                 "
//               >
//                 {config.title}
//               </h2>

//               <p className="mt-1 text-xs font-medium text-slate-500">
//                 Request {requestId}
//               </p>
//             </div>
//           </div>

//           <button
//             ref={closeButtonRef}
//             type="button"
//             onClick={onClose}
//             disabled={submitting}
//             aria-label="Close confirmation dialog"
//             className="
//               ml-3
//               inline-flex
//               h-9
//               w-9
//               shrink-0
//               items-center
//               justify-center
//               rounded-lg
//               text-slate-500
//               transition
//               hover:bg-slate-100
//               hover:text-slate-900
//               focus:outline-none
//               focus:ring-4
//               focus:ring-blue-100
//               disabled:cursor-not-allowed
//               disabled:opacity-50
//             "
//           >
//             <X
//               size={18}
//               aria-hidden="true"
//             />
//           </button>
//         </div>

//         {/* Scrollable body */}
//         <div className="overflow-y-auto px-5 py-5 sm:px-6">
//           {/* Request summary */}
//           {requestTitle && (
//             <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
//               <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
//                 Request
//               </p>

//               <p className="mt-1 text-sm font-semibold text-slate-900">
//                 {requestTitle}
//               </p>
//             </div>
//           )}

//           {/* Description */}
//           <p
//             id="decision-modal-description"
//             className="mt-4 text-sm leading-6 text-slate-600"
//           >
//             {config.description}
//           </p>

//           {/* Comment */}
//           <form
//             id="decision-form"
//             onSubmit={handleSubmit}
//             className="mt-5"
//           >
//             <div>
//               <label
//                 htmlFor="decision-comment"
//                 className="
//                   block
//                   text-sm
//                   font-semibold
//                   text-slate-800
//                 "
//               >
//                 Review comment
//                 <span
//                   className="ml-1 text-red-600"
//                   aria-hidden="true"
//                 >
//                   *
//                 </span>
//               </label>

//               <p
//                 id="decision-comment-help"
//                 className="mt-1 text-xs leading-5 text-slate-500"
//               >
//                 Explain the reason for your
//                 decision. This comment will be
//                 recorded in the activity history.
//               </p>

//               <textarea
//                 ref={textareaRef}
//                 id="decision-comment"
//                 name="decisionComment"
//                 value={comment}
//                 onChange={(event) => {
//                   setComment(
//                     event.target.value
//                   );

//                   if (error) {
//                     setError(null);
//                   }
//                 }}
//                 disabled={submitting}
//                 required
//                 minLength={5}
//                 rows={5}
//                 aria-describedby="decision-comment-help"
//                 aria-invalid={
//                   error
//                     ? "true"
//                     : "false"
//                 }
//                 className="
//                   mt-3
//                   block
//                   w-full
//                   resize-y
//                   rounded-lg
//                   border
//                   border-slate-300
//                   bg-white
//                   px-3
//                   py-3
//                   text-sm
//                   text-slate-900
//                   shadow-sm
//                   outline-none
//                   transition
//                   placeholder:text-slate-400
//                   focus:border-blue-500
//                   focus:ring-4
//                   focus:ring-blue-100
//                   disabled:cursor-not-allowed
//                   disabled:bg-slate-50
//                   disabled:text-slate-500
//                 "
//                 placeholder="Enter your review comment..."
//               />

//               <div className="mt-2 flex items-center justify-between">
//                 <p className="text-xs text-slate-500">
//                   Minimum 5 characters
//                 </p>

//                 <p
//                   className={`
//                     text-xs
//                     ${
//                       trimmedComment.length >=
//                       5
//                         ? "text-emerald-600"
//                         : "text-slate-500"
//                     }
//                   `}
//                   aria-live="polite"
//                 >
//                   {comment.length} characters
//                 </p>
//               </div>
//             </div>

//             {/* Error */}
//             {error && (
//               <div
//                 role="alert"
//                 className="
//                   mt-4
//                   flex
//                   items-start
//                   gap-3
//                   rounded-lg
//                   border
//                   border-red-200
//                   bg-red-50
//                   p-3
//                 "
//               >
//                 <AlertCircle
//                   size={18}
//                   className="mt-0.5 shrink-0 text-red-600"
//                   aria-hidden="true"
//                 />

//                 <p className="text-sm leading-5 text-red-700">
//                   {error}
//                 </p>
//               </div>
//             )}
//           </form>
//         </div>

//         {/* Footer */}
//         <div className="border-t border-slate-200 bg-slate-50 px-5 py-4 sm:px-6">
//           <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
//             <button
//               type="button"
//               onClick={onClose}
//               disabled={submitting}
//               className="
//                 inline-flex
//                 min-h-11
//                 items-center
//                 justify-center
//                 rounded-lg
//                 border
//                 border-slate-300
//                 bg-white
//                 px-4
//                 py-2.5
//                 text-sm
//                 font-semibold
//                 text-slate-700
//                 shadow-sm
//                 transition
//                 hover:bg-slate-50
//                 focus:outline-none
//                 focus:ring-4
//                 focus:ring-blue-100
//                 disabled:cursor-not-allowed
//                 disabled:opacity-50
//               "
//             >
//               Cancel
//             </button>

//             <button
//               type="submit"
//               form="decision-form"
//               disabled={
//                 submitting ||
//                 !isCommentValid
//               }
//               className={`
//                 inline-flex
//                 min-h-11
//                 items-center
//                 justify-center
//                 gap-2
//                 rounded-lg
//                 px-4
//                 py-2.5
//                 text-sm
//                 font-semibold
//                 text-white
//                 shadow-sm
//                 transition
//                 focus:outline-none
//                 focus:ring-4
//                 disabled:cursor-not-allowed
//                 disabled:opacity-50
//                 ${config.button}
//               `}
//             >
//               {submitting ? (
//                 <>
//                   <Loader2
//                     size={17}
//                     className="animate-spin"
//                     aria-hidden="true"
//                   />

//                   Saving decision...
//                 </>
//               ) : (
//                 <>
//                   <DecisionIcon
//                     size={17}
//                     aria-hidden="true"
//                   />

//                   {config.label}
//                 </>
//               )}
//             </button>
//           </div>

//           {/* Duplicate submission explanation */}
//           {submitting && (
//             <p
//               className="mt-3 text-center text-xs text-slate-500"
//               aria-live="polite"
//             >
//               Please wait. Your decision is being
//               saved. Do not submit again.
//             </p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }