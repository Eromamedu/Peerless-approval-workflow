import {
  ClipboardCheck,
  Menu,
} from "lucide-react";

interface MobileHeaderProps {
  onMenuClick: () => void;
}

export default function MobileHeader({
  onMenuClick,
}: MobileHeaderProps) {
  return (
    <header
      className="
        sticky
        top-0
        z-30
        flex
        h-16
        items-center
        border-b
        border-slate-200
        bg-white
        px-4
        shadow-sm
        lg:hidden
      "
    >
      {/* Menu button */}
      <button
        type="button"
        aria-label="Open navigation"
        aria-controls="mobile-navigation"
        onClick={onMenuClick}
        className="
          flex
          h-10
          w-10
          items-center
          justify-center
          rounded-lg
          text-slate-700
          transition
          hover:bg-slate-100
          focus:outline-none
          focus:ring-2
          focus:ring-blue-500
          focus:ring-offset-2
        "
      >
        <Menu
          size={22}
          aria-hidden="true"
        />
      </button>

      {/* Page branding */}
      <div className="ml-3 flex items-center gap-2.5">
        <div
          className="
            flex
            h-9
            w-9
            items-center
            justify-center
            rounded-lg
            bg-slate-900
            text-white
          "
        >
          <ClipboardCheck
            size={18}
            aria-hidden="true"
          />
        </div>

        <div>
          <p className="text-sm font-bold text-slate-900">
            Approval Workflow
          </p>

          <p className="text-[11px] text-slate-500">
            Operations
          </p>
        </div>
      </div>
    </header>
  );
}