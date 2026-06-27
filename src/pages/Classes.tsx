import { Plus, Users, TrendingUp, MoreVertical } from 'lucide-react';
import { classSummaries } from '../data/mockData';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';

const colorMap = {
  azure: { bar: 'bg-azure-500', text: 'text-azure-600', chip: 'bg-azure-50 text-azure-600' },
  teal: { bar: 'bg-teal-500', text: 'text-teal-600', chip: 'bg-teal-50 text-teal-600' },
  navy: { bar: 'bg-navy-700', text: 'text-navy-700', chip: 'bg-navy-900/5 text-navy-700' },
};

export default function Classes() {
  return (
    <div className="flex flex-col gap-6 animate-fade-up">
      <div className="flex items-center justify-between">
        <p className="text-[13px] text-ink-500">
          {classSummaries.length} active classes · {classSummaries.reduce((sum, c) => sum + c.studentCount, 0)} students total
        </p>
        <Button variant="primary" size="md">
          <Plus className="h-4 w-4" />
          New class
        </Button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {classSummaries.map((cls) => {
          const colors = colorMap[cls.color];
          return (
            <Card key={cls.id} padding="lg" className="flex flex-col">
              <div className="mb-4 flex items-start justify-between">
                <div className={`flex h-11 w-11 items-center justify-center rounded-card-sm ${colors.chip}`}>
                  <Users className="h-5 w-5" strokeWidth={2} />
                </div>
                <button className="flex h-8 w-8 items-center justify-center rounded-full text-ink-400 transition-colors hover:bg-ink-100 hover:text-ink-700">
                  <MoreVertical className="h-4 w-4" />
                </button>
              </div>

              <p className="font-display text-[16px] font-semibold text-ink-900">{cls.name}</p>
              <p className="mb-4 text-[12.5px] text-ink-500">{cls.period}</p>

              {cls.needsAttention > 0 && (
                <Badge variant="alert" className="mb-4 w-fit">
                  {cls.needsAttention} student{cls.needsAttention > 1 ? 's' : ''} flagged
                </Badge>
              )}

              <div className="mt-auto flex flex-col gap-3">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="text-ink-500">{cls.studentCount} students</span>
                  <span className={`flex items-center gap-1 font-bold tabular ${colors.text}`}>
                    <TrendingUp className="h-3.5 w-3.5" />
                    {cls.avgMastery}% mastery
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-pill bg-ink-100">
                  <div
                    className={`h-full rounded-pill ${colors.bar} transition-all duration-700 ease-out`}
                    style={{ width: `${cls.avgMastery}%` }}
                  />
                </div>
                <div className="flex gap-2 pt-1">
                  <Button variant="secondary" size="sm" className="flex-1">
                    View roster
                  </Button>
                  <Button variant="secondary" size="sm" className="flex-1">
                    Gradebook
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}

        {/* Add-class affordance card */}
        <button className="group flex min-h-[280px] flex-col items-center justify-center gap-3 rounded-card border-2 border-dashed border-ink-200 p-6 text-ink-400 transition-all duration-250 hover:border-azure-300 hover:bg-azure-50/30 hover:text-azure-500">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-100 transition-colors duration-250 group-hover:bg-azure-100">
            <Plus className="h-5 w-5" />
          </div>
          <p className="text-[13px] font-medium">Create a new class</p>
        </button>
      </div>
    </div>
  );
}
