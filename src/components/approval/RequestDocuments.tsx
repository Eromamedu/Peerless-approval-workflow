import {
  Download,
  FileSpreadsheet,
  FileText,
} from "lucide-react";

import type { ApprovalRequest } from "../../types/approval";

interface RequestDocumentsProps {
  request: ApprovalRequest;
}

export default function RequestDocuments({
  request,
}: RequestDocumentsProps) {
  return (
    <section
      aria-labelledby="documents-heading"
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
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2
              id="documents-heading"
              className="text-sm font-bold text-white"
            >
              Documents
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Supporting documents attached to this request
            </p>
          </div>

          <span
            className="
              rounded-full
              border
              border-white/10
              bg-white/[0.05]
              px-2.5
              py-1
              text-xs
              font-semibold
              text-slate-400
            "
          >
            {request.documents.length}{" "}
            {request.documents.length === 1
              ? "file"
              : "files"}
          </span>
        </div>
      </div>

      {request.documents.length === 0 ? (
        <div className="px-5 py-8 text-center sm:px-6">
          <FileText
            size={24}
            className="mx-auto text-slate-600"
            aria-hidden="true"
          />

          <p className="mt-2 text-sm font-medium text-slate-300">
            No documents attached
          </p>

          <p className="mt-1 text-xs text-slate-500">
            This request does not have supporting documents.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-white/[0.06]">
          {request.documents.map((document) => (
            <li
              key={document.id}
              className="
                flex
                items-center
                justify-between
                gap-4
                px-5
                py-4
                transition
                hover:bg-white/[0.025]
                sm:px-6
              "
            >
              <div className="flex min-w-0 items-center gap-3">
                <DocumentIcon
                  type={document.type}
                />

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-200">
                    {document.name}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {document.type} · {document.size}
                  </p>
                </div>
              </div>

              <button
                type="button"
                aria-label={`Download ${document.name}`}
                className="
                  flex
                  h-9
                  w-9
                  shrink-0
                  items-center
                  justify-center
                  rounded-lg
                  text-slate-500
                  transition
                  hover:bg-cyan-400/10
                  hover:text-cyan-300
                  focus:outline-none
                  focus:ring-2
                  focus:ring-cyan-400/50
                  focus:ring-offset-2
                  focus:ring-offset-[#080b12]
                "
              >
                <Download
                  size={17}
                  aria-hidden="true"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

interface DocumentIconProps {
  type: string;
}

function DocumentIcon({
  type,
}: DocumentIconProps) {
  const isSpreadsheet =
    type.toLowerCase() === "xlsx" ||
    type.toLowerCase() === "xls" ||
    type.toLowerCase() === "csv";

  if (isSpreadsheet) {
    return (
      <div
        className="
          flex
          h-10
          w-10
          shrink-0
          items-center
          justify-center
          rounded-lg
          border
          border-emerald-400/15
          bg-emerald-400/10
          text-emerald-300
        "
      >
        <FileSpreadsheet
          size={19}
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <div
      className="
        flex
        h-10
        w-10
        shrink-0
        items-center
        justify-center
        rounded-lg
        border
        border-red-400/15
        bg-red-400/10
        text-red-300
      "
    >
      <FileText
        size={19}
        aria-hidden="true"
      />
    </div>
  );
}

// import {
//   Download,
//   FileSpreadsheet,
//   FileText,
// } from "lucide-react";

// import type { ApprovalRequest } from "../../types/approval";

// interface RequestDocumentsProps {
//   request: ApprovalRequest;
// }

// export default function RequestDocuments({
//   request,
// }: RequestDocumentsProps) {
//   return (
//     <section
//       aria-labelledby="documents-heading"
//       className="
//         rounded-xl
//         border
//         border-slate-200
//         bg-white
//         shadow-sm
//       "
//     >
//       <div className="border-b border-slate-200 px-5 py-4 sm:px-6">
//         <div className="flex items-center justify-between gap-4">
//           <div>
//             <h2
//               id="documents-heading"
//               className="text-sm font-bold text-slate-900"
//             >
//               Documents
//             </h2>

//             <p className="mt-1 text-xs text-slate-500">
//               Supporting documents attached to this request
//             </p>
//           </div>

//           <span
//             className="
//               rounded-full
//               bg-slate-100
//               px-2.5
//               py-1
//               text-xs
//               font-semibold
//               text-slate-600
//             "
//           >
//             {request.documents.length}{" "}
//             {request.documents.length === 1
//               ? "file"
//               : "files"}
//           </span>
//         </div>
//       </div>

//       {request.documents.length === 0 ? (
//         <div className="px-5 py-8 text-center sm:px-6">
//           <FileText
//             size={24}
//             className="mx-auto text-slate-400"
//             aria-hidden="true"
//           />

//           <p className="mt-2 text-sm font-medium text-slate-700">
//             No documents attached
//           </p>

//           <p className="mt-1 text-xs text-slate-500">
//             This request does not have supporting documents.
//           </p>
//         </div>
//       ) : (
//         <ul className="divide-y divide-slate-100">
//           {request.documents.map((document) => (
//             <li
//               key={document.id}
//               className="
//                 flex
//                 items-center
//                 justify-between
//                 gap-4
//                 px-5
//                 py-4
//                 transition
//                 hover:bg-slate-50
//                 sm:px-6
//               "
//             >
//               <div className="flex min-w-0 items-center gap-3">
//                 <DocumentIcon
//                   type={document.type}
//                 />

//                 <div className="min-w-0">
//                   <p className="truncate text-sm font-semibold text-slate-800">
//                     {document.name}
//                   </p>

//                   <p className="mt-1 text-xs text-slate-500">
//                     {document.type} · {document.size}
//                   </p>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 aria-label={`Download ${document.name}`}
//                 className="
//                   flex
//                   h-9
//                   w-9
//                   shrink-0
//                   items-center
//                   justify-center
//                   rounded-lg
//                   text-slate-500
//                   transition
//                   hover:bg-slate-100
//                   hover:text-blue-700
//                   focus:outline-none
//                   focus:ring-2
//                   focus:ring-blue-500
//                   focus:ring-offset-2
//                 "
//               >
//                 <Download
//                   size={17}
//                   aria-hidden="true"
//                 />
//               </button>
//             </li>
//           ))}
//         </ul>
//       )}
//     </section>
//   );
// }

// interface DocumentIconProps {
//   type: string;
// }

// function DocumentIcon({
//   type,
// }: DocumentIconProps) {
//   const isSpreadsheet =
//     type.toLowerCase() === "xlsx" ||
//     type.toLowerCase() === "xls" ||
//     type.toLowerCase() === "csv";

//   if (isSpreadsheet) {
//     return (
//       <div
//         className="
//           flex
//           h-10
//           w-10
//           shrink-0
//           items-center
//           justify-center
//           rounded-lg
//           bg-emerald-50
//           text-emerald-600
//         "
//       >
//         <FileSpreadsheet
//           size={19}
//           aria-hidden="true"
//         />
//       </div>
//     );
//   }

//   return (
//     <div
//       className="
//         flex
//         h-10
//         w-10
//         shrink-0
//         items-center
//         justify-center
//         rounded-lg
//         bg-red-50
//         text-red-600
//       "
//     >
//       <FileText
//         size={19}
//         aria-hidden="true"
//       />
//     </div>
//   );
// }