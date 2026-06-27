import { AlertTriangle, Eye } from 'lucide-react';
import { studentAlerts } from '../../data/mockData';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import type { AlertLevel } from '../../types';

const levelConfig: Record<AlertLevel, { badge: 'alert' | 'warn'; label: string; ring: string }> = {
  urgent: { badge: 'alert', label: 'Urgent', ring: 'ring-alert-100' },
  watch: { badge: 'warn', label: 'Watch', ring: 'ring-warn-100' },
  none: { badge: 'warn', label: '', ring: '' },
};

export default function StudentsNeedingAttention() {
  return (
    <Card padding="lg" className="h-full">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-alert-50">
            <AlertTriangle className="h-4.5 w-4.5 text-alert-500" strokeWidth={2.25} />
          </div>
          <div>
            <p className="font-display text-[16px] font-semibold text-ink-900">Needs attention</p>
            <p className="text-[12px] text-ink-500">{studentAlerts.length} students flagged</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2.5">
        {studentAlerts.map((student) => {
          const config = levelConfig[student.level];
          return (
            <div
              key={student.id}
              className="group flex items-center gap-3.5 rounded-card-sm border border-ink-100 p-3.5 transition-all duration-200 hover:border-ink-200 hover:bg-ink-100/40"
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[12.5px] font-semibold ring-2 ${config.ring} ${
                  student.level === 'urgent' ? 'bg-alert-50 text-alert-600' : 'bg-warn-50 text-warn-600'
                }`}
              >
                {student.initials}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-[13.5px] font-semibold text-ink-900">{student.name}</p>
                  <Badge variant={config.badge} className="shrink-0">
                    {config.label}
                  </Badge>
                </div>
                <p className="truncate text-[12px] text-ink-500">{student.reason}</p>
              </div>
              <div className="hidden shrink-0 text-right sm:block">
                <p className="tabular text-[13px] font-semibold text-ink-700">{student.metric}</p>
                <p className="text-[11px] text-ink-400">{student.className.split('·')[0].trim()}</p>
              </div>
              <button
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-400 opacity-0 transition-all duration-200 hover:bg-white hover:text-azure-500 group-hover:opacity-100"
                aria-label={`View ${student.name}`}
              >
                <Eye className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
