import { activityFeed } from '../../data/mockData';
import Card from '../ui/Card';

export default function ActivityFeed() {
  return (
    <Card padding="lg" hover={false}>
      <p className="mb-5 font-display text-[16px] font-semibold text-ink-900">Recent activity</p>
      <div className="flex flex-col">
        {activityFeed.map((item, idx) => (
          <div key={item.id} className="relative flex gap-3 pb-5 last:pb-0">
            {idx !== activityFeed.length - 1 && (
              <span className="absolute left-[5px] top-3 h-full w-px bg-ink-200" />
            )}
            <span className="relative z-10 mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-azure-400 ring-4 ring-azure-100" />
            <div className="min-w-0">
              <p className="text-[13px] leading-snug text-ink-700">
                <span className="font-semibold text-ink-900">{item.actor}</span> {item.action}{' '}
                <span className="font-medium text-ink-900">{item.target}</span>
              </p>
              <p className="mt-0.5 text-[11.5px] text-ink-400">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
