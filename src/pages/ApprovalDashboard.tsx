import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Activity,
  ArrowRight,
  // Clock3
  RefreshCw,
  ShieldCheck,
  // XCircle,
} from "lucide-react";

import {
  useNavigate,
} from "react-router-dom";

import AppShell from "../components/layout/AppShell";

import ApprovalStats from "../components/approval/ApprovalStats";
import ApprovalFilters from "../components/approval/ApprovalFilters";
import RequestTable from "../components/approval/RequestTable";
import RequestLoadingState from "../components/approval/RequestLoadingState";
import RequestErrorState from "../components/approval/RequestErrorState";
import RequestEmptyState from "../components/approval/RequestEmptyState";

import {
  listRequests,
} from "../services/approvalService";

import type {
  ApprovalRequest,
  RequestStatus,
} from "../types/approval";

export default function ApprovalDashboard() {
  const navigate = useNavigate();

  const [requests, setRequests] =
    useState<ApprovalRequest[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const [search, setSearch] =
    useState("");

  const [status, setStatus] =
    useState<RequestStatus | "All">("All");

  const [department, setDepartment] =
    useState("All");

  const loadRequests = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await listRequests();

      setRequests(data);
    } catch (err) {
      console.error(err);

      setError(
        "We couldn't load the approval requests. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadRequests();
  }, []);

  const departments = useMemo(() => {
    return Array.from(
      new Set(
        requests.map(
          (request) => request.department
        )
      )
    ).sort();
  }, [requests]);

  const filteredRequests = useMemo(() => {
    const normalizedSearch =
      search.trim().toLowerCase();

    return requests.filter((request) => {
      const matchesSearch =
        normalizedSearch === "" ||
        request.id
          .toLowerCase()
          .includes(normalizedSearch) ||
        request.title
          .toLowerCase()
          .includes(normalizedSearch) ||
        request.requester
          .toLowerCase()
          .includes(normalizedSearch) ||
        request.department
          .toLowerCase()
          .includes(normalizedSearch);

      const matchesStatus =
        status === "All" ||
        request.status === status;

      const matchesDepartment =
        department === "All" ||
        request.department === department;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesDepartment
      );
    });
  }, [
    requests,
    search,
    status,
    department,
  ]);

  const stats = useMemo(() => {
    return {
      total: requests.length,

      pending: requests.filter(
        (request) =>
          request.status === "Pending Review"
      ).length,

      approved: requests.filter(
        (request) =>
          request.status === "Approved"
      ).length,

      rejected: requests.filter(
        (request) =>
          request.status === "Rejected"
      ).length,
    };
  }, [requests]);

  const hasFilters =
    search.trim() !== "" ||
    status !== "All" ||
    department !== "All";

  const clearFilters = () => {
    setSearch("");
    setStatus("All");
    setDepartment("All");
  };

  return (
    <AppShell>
      <div className="min-h-screen">
        {/* =====================================================
            TOP BAR
        ====================================================== */}

        <header className="border-b border-white/8 bg-[#080b12]/80 backdrop-blur-xl">
          <div className="mx-auto max-w-[1600px] px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 shadow-lg shadow-cyan-950/20">
                  <ShieldCheck
                    size={21}
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <p className="text-sm font-bold tracking-wide text-white">
                    Operations Control
                  </p>

                  <p className="text-xs text-slate-500">
                    Approval management
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/5 px-3 py-1.5 text-xs font-medium text-emerald-300 sm:flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                  System operational
                </div>

                <button
                  type="button"
                  onClick={() => void loadRequests()}
                  disabled={loading}
                  className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-lg
                    border
                    border-white/10
                    bg-white/[0.04]
                    px-3
                    py-2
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
                    disabled:opacity-50
                  "
                >
                  <RefreshCw
                    size={15}
                    className={
                      loading
                        ? "animate-spin"
                        : ""
                    }
                    aria-hidden="true"
                  />

                  <span className="hidden sm:inline">
                    Refresh
                  </span>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* =====================================================
            HERO
        ====================================================== */}

        <main className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 lg:px-8">
          <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8">
            {/* Decorative circle */}
            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                -right-24
                -top-32
                h-72
                w-72
                rounded-full
                border
                border-cyan-400/10
                bg-cyan-400/5
                blur-sm
              "
            />

            <div
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                right-16
                top-12
                h-24
                w-24
                rounded-full
                border
                border-blue-400/10
              "
            />

            <div className="relative">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <Activity
                      size={16}
                      className="text-cyan-400"
                      aria-hidden="true"
                    />

                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">
                      Review queue
                    </p>
                  </div>

                  <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    Approval Dashboard
                  </h1>

                  <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
                    Review operational requests, inspect
                    supporting information, and make
                    deliberate approval decisions.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const firstPending =
                      requests.find(
                        (request) =>
                          request.status ===
                          "Pending Review"
                      );

                    if (firstPending) {
                      navigate(
                        `/requests/${firstPending.id}`
                      );
                    }
                  }}
                  disabled={
                    !requests.some(
                      (request) =>
                        request.status ===
                        "Pending Review"
                    )
                  }
                  className="
                    group
                    inline-flex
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
                    shadow-lg
                    shadow-cyan-950/30
                    transition
                    duration-200
                    hover:-translate-y-0.5
                    hover:bg-cyan-300
                    hover:shadow-cyan-400/10
                    focus:outline-none
                    focus:ring-4
                    focus:ring-cyan-400/20
                    disabled:cursor-not-allowed
                    disabled:opacity-40
                    disabled:hover:translate-y-0
                  "
                >
                  Review next request

                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </section>

          {/* =====================================================
              LOADING
          ====================================================== */}

          {loading && (
            <div className="mt-6">
              <RequestLoadingState />
            </div>
          )}

          {/* =====================================================
              ERROR
          ====================================================== */}

          {!loading && error && (
            <div className="mt-6">
              <RequestErrorState
                message={error}
                onRetry={() => void loadRequests()}
                loading={loading}
              />
            </div>
          )}

          {/* =====================================================
              CONTENT
          ====================================================== */}

          {!loading && !error && (
            <div className="mt-6 space-y-6">
              {/* Stats */}
              <div className="animate-[fadeIn_0.5s_ease-out]">
                <ApprovalStats
                  total={stats.total}
                  pending={stats.pending}
                  approved={stats.approved}
                  rejected={stats.rejected}
                />
              </div>

              {/* Filters */}
              {/* <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4 shadow-xl shadow-black/10 backdrop-blur-xl sm:p-5"> */}
                <ApprovalFilters
                  search={search}
                  status={status}
                  department={department}
                  departments={departments}
                  onSearchChange={setSearch}
                  onStatusChange={setStatus}
                  onDepartmentChange={
                    setDepartment
                  }
                />
              {/* </div> */}

              {/* Requests */}
              <section
                aria-labelledby="requests-heading"
                className="space-y-4"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />

                      <h2
                        id="requests-heading"
                        className="text-lg font-bold text-white"
                      >
                        Approval requests
                      </h2>
                    </div>

                    <p className="mt-1 text-sm text-slate-500">
                      {filteredRequests.length}{" "}
                      {filteredRequests.length === 1
                        ? "request"
                        : "requests"}{" "}
                      in the current queue.
                    </p>
                  </div>

                  {hasFilters && (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="
                        text-sm
                        font-semibold
                        text-cyan-400
                        transition
                        hover:text-cyan-300
                        focus:outline-none
                        focus:ring-2
                        focus:ring-cyan-400/50
                        sm:text-right
                      "
                    >
                      Clear filters
                    </button>
                  )}
                </div>

                {requests.length === 0 ? (
                  <RequestEmptyState />
                ) : filteredRequests.length ===
                  0 ? (
                  <RequestEmptyState
                    hasFilters
                    onClearFilters={
                      clearFilters
                    }
                  />
                ) : (
                  <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] shadow-2xl shadow-black/20">
                    <RequestTable
                      requests={filteredRequests}
                    />
                  </div>
                )}
              </section>
            </div>
          )}
        </main>
      </div>
    </AppShell>
  );
}


// import {
//   useEffect,
//   useMemo,
//   useState,
// } from "react";

// import {
//   Plus,
//   RefreshCw,
// } from "lucide-react";

// import AppShell from "../components/layout/AppShell";

// import ApprovalStats from "../components/approval/ApprovalStats";
// import ApprovalFilters from "../components/approval/ApprovalFilters";
// import RequestTable from "../components/approval/RequestTable";
// import RequestLoadingState from "../components/approval/RequestLoadingState";
// import RequestErrorState from "../components/approval/RequestErrorState";
// import RequestEmptyState from "../components/approval/RequestEmptyState";

// import {
//   listRequests,
// } from "../services/approvalService";

// import type {
//   ApprovalRequest,
//   RequestStatus,
// } from "../types/approval";

// export default function ApprovalDashboard() {
//   const [requests, setRequests] =
//     useState<ApprovalRequest[]>([]);

//   const [loading, setLoading] =
//     useState(true);

//   const [error, setError] =
//     useState<string | null>(null);

//   const [search, setSearch] =
//     useState("");

//   const [status, setStatus] =
//     useState<RequestStatus | "All">("All");

//   const [department, setDepartment] =
//     useState("All");

//   const loadRequests = async () => {
//     try {
//       setLoading(true);
//       setError(null);

//       const data = await listRequests();

//       setRequests(data);
//     } catch (err) {
//       console.error(err);

//       setError(
//         "We couldn't load the approval requests. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     void loadRequests();
//   }, []);

//   const departments = useMemo(() => {
//     return Array.from(
//       new Set(
//         requests.map(
//           (request) => request.department
//         )
//       )
//     ).sort();
//   }, [requests]);

//   const filteredRequests = useMemo(() => {
//     const normalizedSearch =
//       search.trim().toLowerCase();

//     return requests.filter((request) => {
//       const matchesSearch =
//         normalizedSearch === "" ||
//         request.id
//           .toLowerCase()
//           .includes(normalizedSearch) ||
//         request.title
//           .toLowerCase()
//           .includes(normalizedSearch) ||
//         request.requester
//           .toLowerCase()
//           .includes(normalizedSearch) ||
//         request.department
//           .toLowerCase()
//           .includes(normalizedSearch);

//       const matchesStatus =
//         status === "All" ||
//         request.status === status;

//       const matchesDepartment =
//         department === "All" ||
//         request.department === department;

//       return (
//         matchesSearch &&
//         matchesStatus &&
//         matchesDepartment
//       );
//     });
//   }, [
//     requests,
//     search,
//     status,
//     department,
//   ]);

//   const stats = useMemo(() => {
//     return {
//       total: requests.length,

//       pending: requests.filter(
//         (request) =>
//           request.status === "Pending Review"
//       ).length,

//       approved: requests.filter(
//         (request) =>
//           request.status === "Approved"
//       ).length,

//       rejected: requests.filter(
//         (request) =>
//           request.status === "Rejected"
//       ).length,
//     };
//   }, [requests]);

//   const hasFilters =
//     search.trim() !== "" ||
//     status !== "All" ||
//     department !== "All";

//   const clearFilters = () => {
//     setSearch("");
//     setStatus("All");
//     setDepartment("All");
//   };

//   return (
//     <AppShell>
//       <div className="min-h-screen">
//         {/* Page header */}
//         <div className="border-b border-slate-200 bg-white">
//           <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">
//             <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
//               <div>
//                 <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
//                   Operations
//                 </p>

//                 <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
//                   Approval Dashboard
//                 </h1>

//                 <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
//                   Review and manage approval requests
//                   submitted by teams across the
//                   organisation.
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => void loadRequests()}
//                 disabled={loading}
//                 className="
//                   inline-flex
//                   items-center
//                   justify-center
//                   gap-2
//                   rounded-lg
//                   border
//                   border-slate-300
//                   bg-white
//                   px-4
//                   py-2.5
//                   text-sm
//                   font-semibold
//                   text-slate-700
//                   shadow-sm
//                   transition
//                   hover:bg-slate-50
//                   focus:outline-none
//                   focus:ring-4
//                   focus:ring-blue-100
//                   disabled:cursor-not-allowed
//                   disabled:opacity-60
//                 "
//               >
//                 <RefreshCw
//                   size={16}
//                   className={
//                     loading
//                       ? "animate-spin"
//                       : ""
//                   }
//                   aria-hidden="true"
//                 />

//                 Refresh
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className="mx-auto max-w-[1600px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">
//           {/* Loading */}
//           {loading && (
//             <RequestLoadingState />
//           )}

//           {/* Error */}
//           {!loading && error && (
//             <RequestErrorState
//               message={error}
//               onRetry={() => void loadRequests()}
//               loading={loading}
//             />
//           )}

//           {/* Loaded content */}
//           {!loading && !error && (
//             <>
//               {/* Statistics */}
//               <ApprovalStats
//                 total={stats.total}
//                 pending={stats.pending}
//                 approved={stats.approved}
//                 rejected={stats.rejected}
//               />

//               {/* Filters */}
//               <ApprovalFilters
//                 search={search}
//                 status={status}
//                 department={department}
//                 departments={departments}
//                 onSearchChange={setSearch}
//                 onStatusChange={setStatus}
//                 onDepartmentChange={
//                   setDepartment
//                 }
//               />

//               {/* Request section */}
//               <section
//                 aria-labelledby="requests-heading"
//                 className="space-y-4"
//               >
//                 <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
//                   <div>
//                     <h2
//                       id="requests-heading"
//                       className="text-lg font-bold text-slate-900"
//                     >
//                       Approval requests
//                     </h2>

//                     <p className="mt-1 text-sm text-slate-500">
//                       {filteredRequests.length}{" "}
//                       {filteredRequests.length === 1
//                         ? "request"
//                         : "requests"}{" "}
//                       requiring attention or already
//                       processed.
//                     </p>
//                   </div>

//                   {hasFilters && (
//                     <button
//                       type="button"
//                       onClick={clearFilters}
//                       className="
//                         text-left
//                         text-sm
//                         font-semibold
//                         text-blue-700
//                         hover:text-blue-800
//                         focus:outline-none
//                         focus:ring-2
//                         focus:ring-blue-500
//                         focus:ring-offset-2
//                         sm:text-right
//                       "
//                     >
//                       Clear filters
//                     </button>
//                   )}
//                 </div>

//                 {requests.length === 0 ? (
//                   <RequestEmptyState />
//                 ) : filteredRequests.length ===
//                   0 ? (
//                   <RequestEmptyState
//                     hasFilters
//                     onClearFilters={
//                       clearFilters
//                     }
//                   />
//                 ) : (
//                   <RequestTable
//                     requests={filteredRequests}
//                   />
//                 )}
//               </section>
//             </>
//           )}
//         </div>
//       </div>
//     </AppShell>
//   );
// }