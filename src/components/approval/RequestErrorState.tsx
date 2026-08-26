import {
  AlertCircle,
  RefreshCw,
} from "lucide-react";

interface RequestErrorStateProps {
  message?: string;
  onRetry: () => void;
  loading?: boolean;
}

export default function RequestErrorState({
  message = "We couldn't load the approval requests.",
  onRetry,
  loading = false,
}: RequestErrorStateProps) {
  return (
    <div
      role="alert"
      className="
        flex
        min-h-[320px]
        flex-col
        items-center
        justify-center
        rounded-2xl
        border
        border-red-400/15
        bg-white/[0.025]
        px-6
        py-12
        text-center
        shadow-2xl
        shadow-black/20
        backdrop-blur-xl
      "
    >
      {/* Error icon */}
      <div
        className="
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-2xl
          border
          border-red-400/20
          bg-red-400/10
          text-red-400
          shadow-lg
          shadow-red-950/20
        "
      >
        <AlertCircle
          size={26}
          aria-hidden="true"
        />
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
        Something went wrong
      </h2>

      {/* Message */}
      <p
        className="
          mt-2
          max-w-md
          text-sm
          leading-6
          text-slate-500
        "
      >
        {message}
      </p>

      {/* Retry */}
      <button
        type="button"
        onClick={onRetry}
        disabled={loading}
        className="
          mt-6
          inline-flex
          items-center
          justify-center
          gap-2
          rounded-lg
          border
          border-white/10
          bg-white/[0.05]
          px-4
          py-2.5
          text-sm
          font-semibold
          text-slate-200
          shadow-lg
          shadow-black/10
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
          disabled:cursor-not-allowed
          disabled:opacity-50
        "
      >
        <RefreshCw
          size={16}
          className={
            loading
              ? "animate-spin"
              : ""
          }
          aria-hidden="true"
        />

        {loading
          ? "Retrying..."
          : "Try again"}
      </button>
    </div>
  );
}




// import {
//   AlertCircle,
//   RefreshCw,
// } from "lucide-react";

// interface RequestErrorStateProps {
//   message?: string;
//   onRetry: () => void;
//   loading?: boolean;
// }

// export default function RequestErrorState({
//   message = "We couldn't load the approval requests.",
//   onRetry,
//   loading = false,
// }: RequestErrorStateProps) {
//   return (
//     <div
//       role="alert"
//       className="
//         flex
//         min-h-[360px]
//         flex-col
//         items-center
//         justify-center
//         rounded-xl
//         border
//         border-red-200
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
//           bg-red-50
//           text-red-600
//         "
//       >
//         <AlertCircle
//           size={24}
//           aria-hidden="true"
//         />
//       </div>

//       <h2 className="mt-4 text-base font-bold text-slate-900">
//         Something went wrong
//       </h2>

//       <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
//         {message}
//       </p>

//       <button
//         type="button"
//         onClick={onRetry}
//         disabled={loading}
//         className="
//           mt-5
//           inline-flex
//           items-center
//           gap-2
//           rounded-lg
//           bg-slate-900
//           px-4
//           py-2.5
//           text-sm
//           font-semibold
//           text-white
//           transition
//           hover:bg-slate-800
//           focus:outline-none
//           focus:ring-4
//           focus:ring-slate-300
//           disabled:cursor-not-allowed
//           disabled:opacity-60
//         "
//       >
//         <RefreshCw
//           size={16}
//           className={
//             loading
//               ? "animate-spin"
//               : ""
//           }
//           aria-hidden="true"
//         />

//         {loading
//           ? "Retrying..."
//           : "Try again"}
//       </button>
//     </div>
//   );
// }