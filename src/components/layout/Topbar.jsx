import { Menu } from "lucide-react";

export default function Topbar({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
      <button
        onClick={onMenuClick}
        className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"
        aria-label="Open menu"
      >
        <Menu size={22} />
      </button>

      <h1 className="hidden text-lg font-semibold text-slate-800 lg:block">
        Management System
      </h1>

      <div className="flex items-center gap-3">
        <span className="hidden text-sm text-slate-600 sm:block">Admin</span>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
          A
        </div>
      </div>
    </header>
  );
}
