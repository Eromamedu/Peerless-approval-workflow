import type { ReactNode } from "react";

interface AppShellProps {
  children: ReactNode;
}

export default function AppShell({
  children,
}: AppShellProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080b12] text-slate-100">
      {/* =====================================================
          BACKGROUND DESIGN
      ====================================================== */}

      {/* Top blue glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -top-48
          left-1/2
          h-[500px]
          w-[800px]
          -translate-x-1/2
          rounded-full
          bg-cyan-500/10
          blur-[120px]
        "
      />

      {/* Left purple glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -left-64
          top-[30%]
          h-[450px]
          w-[450px]
          rounded-full
          bg-blue-600/8
          blur-[120px]
        "
      />

      {/* Bottom glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-64
          bottom-[-150px]
          h-[500px]
          w-[500px]
          rounded-full
          bg-indigo-600/8
          blur-[120px]
        "
      />

      {/* Subtle grid */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-[0.035]
          [background-image:linear-gradient(rgba(148,163,184,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.5)_1px,transparent_1px)]
          [background-size:48px_48px]
        "
      />

      {/* =====================================================
          APPLICATION CONTENT
      ====================================================== */}

      <div className="relative z-10 min-h-screen">
        {children}
      </div>
    </div>
  );
}


// import {
//   ClipboardCheck,
//   LayoutDashboard,
//   Menu,
//   X,
// } from "lucide-react";

// import {
//   useState,
//   type ReactNode,
// } from "react";

// interface AppShellProps {
//   children: ReactNode;
// }

// export default function AppShell({
//   children,
// }: AppShellProps) {
//   const [mobileOpen, setMobileOpen] =
//     useState(false);

//   return (
//     <div className="min-h-screen bg-slate-50">
//       {mobileOpen && (
//         <button
//           type="button"
//           aria-label="Close navigation"
//           className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
//           onClick={() => setMobileOpen(false)}
//         />
//       )}

//       <aside
//         className={`
//           fixed
//           inset-y-0
//           left-0
//           z-50
//           w-64
//           transform
//           bg-slate-950
//           text-white
//           transition-transform
//           duration-200
//           lg:translate-x-0
//           ${
//             mobileOpen
//               ? "translate-x-0"
//               : "-translate-x-full"
//           }
//         `}
//       >
//         <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
//           <div className="flex items-center gap-3">
//             <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600">
//               <ClipboardCheck
//                 size={20}
//                 aria-hidden="true"
//               />
//             </div>

//             <div>
//               <p className="text-sm font-bold">
//                 Peerless
//               </p>

//               <p className="text-xs text-slate-400">
//                 Operations
//               </p>
//             </div>
//           </div>

//           <button
//             type="button"
//             aria-label="Close navigation"
//             className="rounded-lg p-2 hover:bg-white/10 lg:hidden"
//             onClick={() => setMobileOpen(false)}
//           >
//             <X size={20} />
//           </button>
//         </div>

//         <nav
//           aria-label="Main navigation"
//           className="space-y-1 p-4"
//         >
//           <a
//             href="/"
//             className="flex items-center gap-3 rounded-lg bg-white/10 px-3 py-2.5 text-sm font-medium"
//           >
//             <LayoutDashboard
//               size={18}
//               aria-hidden="true"
//             />

//             Approval Dashboard
//           </a>
//         </nav>
//       </aside>

//       <div className="lg:pl-64">
//         <header className="sticky top-0 z-30 flex h-16 items-center border-b border-slate-200 bg-white px-4 lg:hidden">
//           <button
//             type="button"
//             aria-label="Open navigation"
//             className="rounded-lg p-2 text-slate-700 hover:bg-slate-100"
//             onClick={() => setMobileOpen(true)}
//           >
//             <Menu size={22} />
//           </button>

//           <div className="ml-3">
//             <p className="text-sm font-bold text-slate-900">
//               Approval Workflow
//             </p>
//           </div>
//         </header>

//         <main>{children}</main>
//       </div>
//     </div>
//   );
// }