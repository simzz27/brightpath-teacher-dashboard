import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import CopilotPanel from '../copilot/CopilotPanel';

interface AppShellProps {
  title: string;
  subtitle?: string;
}

export default function AppShell({ title, subtitle }: AppShellProps) {
  return (
    <div className="min-h-screen bg-canvas">
      <Sidebar />
      <div className="ml-[260px] flex min-h-screen flex-col transition-all duration-300">
        <Topbar title={title} subtitle={subtitle} />
        <main className="flex-1 px-8 py-7">
          <Outlet />
        </main>
      </div>
      <CopilotPanel />
    </div>
  );
}
