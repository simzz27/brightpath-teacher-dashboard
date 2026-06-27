import AIInsightsHero from '../components/dashboard/AIInsightsHero';
import StudentsNeedingAttention from '../components/dashboard/StudentsNeedingAttention';
import QuickActions from '../components/dashboard/QuickActions';
import ClassSnapshot from '../components/dashboard/ClassSnapshot';
import ActivityFeed from '../components/dashboard/ActivityFeed';

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-6 animate-fade-up">
      {/* Hero — AI Insights gets top billing, full width, largest visual weight */}
      <AIInsightsHero />

      {/* Quick actions — grouped as one bar, sits right under the hero */}
      <QuickActions />

      {/* Two-column: Students needing attention (prominent, wide) + activity feed */}
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <StudentsNeedingAttention />
        <ActivityFeed />
      </div>

      {/* Classes snapshot — lower priority, supporting detail */}
      <ClassSnapshot />
    </div>
  );
}
