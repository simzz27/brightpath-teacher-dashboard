import { FilePlus2, CalendarCheck2, MessageSquare, ClipboardCheck, type LucideIcon } from 'lucide-react';
import { quickActions } from '../../data/mockData';
import Card from '../ui/Card';

const iconMap: Record<string, LucideIcon> = {
  FilePlus2,
  CalendarCheck2,
  MessageSquare,
  ClipboardCheck,
};

export default function QuickActions() {
  return (
    <Card padding="lg" hover={false}>
      <p className="mb-5 font-display text-[16px] font-semibold text-ink-900">Quick actions</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {quickActions.map((action) => {
          const Icon = iconMap[action.icon];
          return (
            <button
              key={action.id}
              className="group flex flex-col items-start gap-3 rounded-card-sm border border-ink-100 p-4 text-left transition-all duration-250 ease-out hover:-translate-y-0.5 hover:border-azure-200 hover:bg-azure-50/40 hover:shadow-soft"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-card-sm bg-ink-100 text-ink-700 transition-all duration-250 group-hover:bg-azure-500 group-hover:text-white">
                <Icon className="h-4.5 w-4.5" strokeWidth={2} />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-ink-900">{action.label}</p>
                <p className="text-[11.5px] leading-snug text-ink-500">{action.description}</p>
              </div>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
