import { Search, Filter, ChevronRight } from 'lucide-react';
import { studentAlerts, classSummaries } from '../data/mockData';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

const allStudents = [
  ...studentAlerts.map((s) => ({
    name: s.name,
    initials: s.initials,
    className: s.className,
    mastery: s.level === 'urgent' ? 54 : 68,
    status: s.level === 'urgent' ? 'Urgent' : 'Watch',
  })),
  { name: 'Liam Foster', initials: 'LF', className: 'Period 1 · Math 6', mastery: 88, status: 'On track' },
  { name: 'Sofia Ramirez', initials: 'SR', className: 'Period 5 · Pre-Algebra', mastery: 92, status: 'On track' },
  { name: 'Noah Kim', initials: 'NK', className: 'Period 3 · Math 6', mastery: 79, status: 'On track' },
  { name: 'Zara Hussain', initials: 'ZH', className: 'Period 1 · Math 6', mastery: 85, status: 'On track' },
];

const statusVariant: Record<string, 'alert' | 'warn' | 'teal'> = {
  Urgent: 'alert',
  Watch: 'warn',
  'On track': 'teal',
};

export default function Students() {
  return (
    <div className="flex flex-col gap-6 animate-fade-up">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
          <input
            type="text"
            placeholder="Search students by name..."
            className="w-full rounded-pill border border-ink-200 bg-white py-2.5 pl-10 pr-4 text-[13px] text-ink-700 placeholder:text-ink-400 focus:border-azure-300 focus:outline-none focus:ring-2 focus:ring-azure-100"
          />
        </div>
        <select className="rounded-pill border border-ink-200 bg-white px-4 py-2.5 text-[13px] text-ink-700 focus:border-azure-300 focus:outline-none focus:ring-2 focus:ring-azure-100">
          <option>All classes</option>
          {classSummaries.map((c) => (
            <option key={c.id}>{c.name}</option>
          ))}
        </select>
        <button className="flex items-center gap-2 rounded-pill border border-ink-200 bg-white px-4 py-2.5 text-[13px] font-medium text-ink-700 transition-colors hover:border-ink-300">
          <Filter className="h-3.5 w-3.5" />
          Filters
        </button>
      </div>

      <Card padding="lg" hover={false}>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-ink-100 text-[11.5px] font-semibold uppercase tracking-wide text-ink-400">
                <th className="pb-3 pl-1">Student</th>
                <th className="pb-3">Class</th>
                <th className="pb-3">Mastery</th>
                <th className="pb-3">Status</th>
                <th className="pb-3"></th>
              </tr>
            </thead>
            <tbody>
              {allStudents.map((student, idx) => (
                <tr
                  key={`${student.name}-${idx}`}
                  className="group border-b border-ink-100 transition-colors last:border-0 hover:bg-ink-100/30"
                >
                  <td className="py-3.5 pl-1">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-azure-50 text-[11.5px] font-semibold text-azure-600">
                        {student.initials}
                      </div>
                      <p className="text-[13.5px] font-medium text-ink-900">{student.name}</p>
                    </div>
                  </td>
                  <td className="text-[13px] text-ink-500">{student.className}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-20 overflow-hidden rounded-pill bg-ink-100">
                        <div
                          className={`h-full rounded-pill ${
                            student.mastery >= 80
                              ? 'bg-teal-500'
                              : student.mastery >= 65
                                ? 'bg-warn-500'
                                : 'bg-alert-500'
                          }`}
                          style={{ width: `${student.mastery}%` }}
                        />
                      </div>
                      <span className="tabular text-[12.5px] font-semibold text-ink-700">{student.mastery}%</span>
                    </div>
                  </td>
                  <td>
                    <Badge variant={statusVariant[student.status]}>{student.status}</Badge>
                  </td>
                  <td className="text-right">
                    <button
                      className="flex h-8 w-8 items-center justify-center rounded-full text-ink-400 opacity-0 transition-all group-hover:opacity-100 hover:bg-white hover:text-azure-500"
                      aria-label={`View ${student.name}`}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
