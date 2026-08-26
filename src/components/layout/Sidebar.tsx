import {
  ClipboardCheck,
  LayoutDashboard,
  X,
} from "lucide-react";

interface SidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({
  mobileOpen,
  onClose,
}: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="
            fixed
            inset-0
            z-40
            bg-slate-950/40
            lg:hidden
          "
        />
      )}

      <aside
         id="mobile-navigation"
  aria-label="Sidebar navigation"
        className={`
          fixed
          inset-y-0
          left-0
          z-50
          flex
          w-64
          flex-col
          bg-slate-950
          text-white
          shadow-xl
          transition-transform
          duration-200
          ease-in-out
          lg:translate-x-0
          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >
        {/* Logo / Brand */}
        <div
          className="
            flex
            h-16
            shrink-0
            items-center
            justify-between
            border-b
            border-white/10
            px-5
          "
        >
          <div className="flex items-center gap-3">
            <div
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-lg
                bg-blue-600
              "
            >
              <ClipboardCheck
                size={20}
                aria-hidden="true"
              />
            </div>

            <div>
              <p className="text-sm font-bold tracking-wide">
                Peerless
              </p>

              <p className="text-xs text-slate-400">
                Operations
              </p>
            </div>
          </div>

          {/* Mobile close button */}
          <button
            type="button"
            aria-label="Close navigation"
            onClick={onClose}
            className="
              rounded-lg
              p-2
              text-slate-400
              transition
              hover:bg-white/10
              hover:text-white
              focus:outline-none
              focus:ring-2
              focus:ring-blue-500
              lg:hidden
            "
          >
            <X
              size={20}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Navigation */}
        <nav
          aria-label="Main navigation"
          className="flex-1 px-3 py-5"
        >
          <p
            className="
              mb-3
              px-3
              text-[11px]
              font-semibold
              uppercase
              tracking-wider
              text-slate-500
            "
          >
            Workspace
          </p>

          <a
            href="/"
            onClick={onClose}
            className="
              flex
              items-center
              gap-3
              rounded-lg
              bg-white/10
              px-3
              py-2.5
              text-sm
              font-medium
              text-white
              transition
              hover:bg-white/15
              focus:outline-none
              focus:ring-2
              focus:ring-blue-500
            "
            aria-current="page"
          >
            <LayoutDashboard
              size={18}
              aria-hidden="true"
            />

            <span>Approval Dashboard</span>
          </a>
        </nav>

        {/* User section */}
        <div
          className="
            shrink-0
            border-t
            border-white/10
            p-4
          "
        >
          <div className="flex items-center gap-3">
            <div
              className="
                flex
                h-9
                w-9
                shrink-0
                items-center
                justify-center
                rounded-full
                bg-blue-600
                text-xs
                font-bold
                text-white
              "
            >
              CR
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">
                Current Reviewer
              </p>

              <p className="truncate text-xs text-slate-400">
                Operations Reviewer
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}