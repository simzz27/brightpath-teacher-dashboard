import { Search, Bell } from 'lucide-react';

interface TopbarProps {
  title: string;
  subtitle?: string;
}

export default function Topbar({ title, subtitle }: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-ink-100 bg-canvas/80 px-8 backdrop-blur-md">
      <div>
        <h1 className="font-display text-[22px] font-semibold tracking-tight text-ink-900">{title}</h1>
        {subtitle && <p className="text-[13px] text-ink-500">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden md:block">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input
            type="text"
            placeholder="Search students, classes..."
            className="w-64 rounded-pill border border-ink-200 bg-white py-2.5 pl-10 pr-4 text-[13px] text-ink-700 placeholder:text-ink-400 transition-all duration-200 focus:w-72 focus:border-azure-300 focus:outline-none focus:ring-2 focus:ring-azure-100"
          />
        </div>
        <button
          className="relative flex h-10 w-10 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-500 transition-all duration-200 hover:border-ink-300 hover:text-ink-700 hover:shadow-soft"
          aria-label="Notifications"
        >
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-alert-500" />
        </button>
      </div>
    </header>
  );
}
