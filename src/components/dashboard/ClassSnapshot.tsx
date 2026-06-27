import { ArrowUpRight } from 'lucide-react';
import { classSummaries } from '../../data/mockData';
import Card from '../ui/Card';

const colorMap = {
  azure: { bar: 'bg-azure-500', text: 'text-azure-600', bg: 'bg-azure-50' },
  teal: { bar: 'bg-teal-500', text: 'text-teal-600', bg: 'bg-teal-50' },
  navy: { bar: 'bg-navy-700', text: 'text-navy-700', bg: 'bg-navy-900/5' },
};

export default function ClassSnapshot() {
  return (
    <Card padding="lg" hover={false}>
      <div className="mb-5 flex items-center justify-between">
        <p className="font-display text-[16px] font-semibold text-ink-900">Your classes</p>
        <button className="flex items-center gap-1 text-[12.5px] font-medium text-azure-600 transition-colors hover:text-azure-700">
          Manage
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {classSummaries.map((cls) => {
          const colors = colorMap[cls.color];
          return (
            <div
              key={cls.id}
              className="group rounded-card-sm border border-ink-100 p-4 transition-all duration-250 hover:-translate-y-0.5 hover:border-ink-200 hover:shadow-soft"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className={`h-2 w-2 rounded-full ${colors.bar}`} />
                {cls.needsAttention > 0 && (
                  <span className="rounded-pill bg-alert-50 px-2 py-0.5 text-[10.5px] font-semibold text-alert-600">
                    {cls.needsAttention} flagged
                  </span>
                )}
              </div>
              <p className="mb-0.5 text-[13.5px] font-semibold text-ink-900">{cls.name}</p>
              <p className="mb-3 text-[11.5px] text-ink-500">{cls.period}</p>
              <div className="flex items-center justify-between">
                <p className="text-[11.5px] text-ink-500">{cls.studentCount} students</p>
                <p className={`tabular text-[12.5px] font-bold ${colors.text}`}>{cls.avgMastery}%</p>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-pill bg-ink-100">
                <div
                  className={`h-full rounded-pill ${colors.bar} transition-all duration-700 ease-out`}
                  style={{ width: `${cls.avgMastery}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
