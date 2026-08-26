import {
  CheckCircle2,
  Clock3,
  FileText,
  XCircle,
} from "lucide-react";

interface ApprovalStatsProps {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
}

export default function ApprovalStats({
  total,
  pending,
  approved,
  rejected,
}: ApprovalStatsProps) {
  const stats = [
    {
      label: "Total Requests",
      value: total,
      icon: FileText,
      iconClass:
        "border-cyan-400/20 bg-cyan-400/10 text-cyan-300",
    },
    {
      label: "Pending Review",
      value: pending,
      icon: Clock3,
      iconClass:
        "border-amber-400/20 bg-amber-400/10 text-amber-300",
    },
    {
      label: "Approved",
      value: approved,
      icon: CheckCircle2,
      iconClass:
        "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
    },
    {
      label: "Rejected",
      value: rejected,
      icon: XCircle,
      iconClass:
        "border-red-400/20 bg-red-400/10 text-red-300",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.label}
            className="
              rounded-xl
              border
              border-white/10
              bg-white/[0.035]
              p-5
              shadow-xl
              shadow-black/10
              backdrop-blur-xl
              transition
              duration-200
              hover:border-white/15
              hover:bg-white/[0.05]
            "
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {stat.label}
                </p>

                <p className="mt-2 text-2xl font-bold tracking-tight text-white">
                  {stat.value}
                </p>
              </div>

              <div
                className={`
                  flex
                  h-11
                  w-11
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  border
                  ${stat.iconClass}
                `}
              >
                <Icon
                  size={20}
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}


// import {
//   CheckCircle2,
//   Clock3,
//   FileText,
//   XCircle,
// } from "lucide-react";

// interface ApprovalStatsProps {
//   total: number;
//   pending: number;
//   approved: number;
//   rejected: number;
// }

// export default function ApprovalStats({
//   total,
//   pending,
//   approved,
//   rejected,
// }: ApprovalStatsProps) {
//   const stats = [
//     {
//       label: "Total Requests",
//       value: total,
//       icon: FileText,
//     },
//     {
//       label: "Pending Review",
//       value: pending,
//       icon: Clock3,
//     },
//     {
//       label: "Approved",
//       value: approved,
//       icon: CheckCircle2,
//     },
//     {
//       label: "Rejected",
//       value: rejected,
//       icon: XCircle,
//     },
//   ];

//   return (
//     <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
//       {stats.map((stat) => {
//         const Icon = stat.icon;

//         return (
//           <div
//             key={stat.label}
//             className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
//           >
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-slate-500">
//                   {stat.label}
//                 </p>

//                 <p className="mt-2 text-2xl font-bold text-slate-900">
//                   {stat.value}
//                 </p>
//               </div>

//               <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
//                 <Icon
//                   size={20}
//                   aria-hidden="true"
//                 />
//               </div>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// }