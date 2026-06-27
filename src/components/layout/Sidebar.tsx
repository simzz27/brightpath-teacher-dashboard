import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Sparkles,
  GraduationCap,
  Settings,
  ChevronsLeft,
  ChevronsRight,
  School,
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/classes', label: 'Classes', icon: Users },
  { to: '/ai', label: 'AI Studio', icon: Sparkles },
  { to: '/students', label: 'Students', icon: GraduationCap },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`fixed left-0 top-0 z-40 flex h-screen flex-col bg-navy-900 transition-all duration-300 ease-out ${
        collapsed ? 'w-[84px]' : 'w-[260px]'
      }`}
    >
      {/* subtle structural texture */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy-800/40 via-transparent to-navy-950/60" />

      {/* Logo / brand */}
      <div className="relative z-10 flex h-20 items-center gap-3 px-6">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-card-sm bg-gradient-to-br from-azure-500 to-teal-500 shadow-azure-glow">
          <School className="h-5 w-5 text-white" strokeWidth={2.25} />
        </div>
        {!collapsed && (
          <div className="animate-fade-in overflow-hidden">
            <p className="font-display text-[15px] font-semibold leading-tight text-white">Brightpath</p>
            <p className="text-[11px] font-medium leading-tight text-navy-500">Teacher Workspace</p>
          </div>
        )}
      </div>

      {/* Nav items */}
      <nav className="relative z-10 mt-4 flex flex-1 flex-col gap-1.5 px-4">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `group relative flex items-center gap-3.5 rounded-card-sm px-3.5 py-3 transition-all duration-200 ease-out ${
                isActive
                  ? 'bg-white/10 text-white'
                  : 'text-navy-500 hover:bg-white/[0.06] hover:text-white hover:translate-x-0.5'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {/* Active pill indicator — left border accent */}
                <span
                  className={`absolute left-0 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-full bg-gradient-to-b from-azure-400 to-teal-400 transition-all duration-300 ease-out ${
                    isActive ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0'
                  }`}
                />
                <item.icon
                  className={`h-[19px] w-[19px] shrink-0 transition-transform duration-200 ${
                    isActive ? 'scale-105' : 'group-hover:scale-105'
                  }`}
                  strokeWidth={2}
                />
                {!collapsed && (
                  <span className="animate-fade-in whitespace-nowrap text-[13.5px] font-medium">
                    {item.label}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer / collapse toggle */}
      <div className="relative z-10 border-t border-white/[0.06] p-4">
        <div
          className={`mb-3 flex items-center gap-3 rounded-card-sm px-2 py-2 ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-azure-400 to-azure-600 text-[13px] font-semibold text-white">
            RT
          </div>
          {!collapsed && (
            <div className="animate-fade-in overflow-hidden">
              <p className="truncate text-[13px] font-medium text-white">R. Torres</p>
              <p className="truncate text-[11px] text-navy-500">Math · Grade 6</p>
            </div>
          )}
        </div>
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="flex w-full items-center justify-center gap-2 rounded-card-sm py-2 text-navy-500 transition-colors duration-200 hover:bg-white/[0.06] hover:text-white"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? (
            <ChevronsRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronsLeft className="h-4 w-4" />
              <span className="text-[12px] font-medium">Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
