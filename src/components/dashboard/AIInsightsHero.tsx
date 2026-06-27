import { Sparkles, ArrowUpRight, TrendingDown } from 'lucide-react';
import { insightCards } from '../../data/mockData';
import Badge from '../ui/Badge';

export default function AIInsightsHero() {
  return (
    <div className="relative overflow-hidden rounded-card bg-gradient-to-br from-navy-900 via-navy-900 to-navy-800 p-8 shadow-navy-glow">
      {/* Ambient teal glow — signals "AI" without overusing color */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-teal-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-azure-500/10 blur-3xl" />

      <div className="relative z-10">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-teal-600">
              <Sparkles className="h-4.5 w-4.5 text-white" strokeWidth={2.25} />
            </div>
            <div>
              <p className="font-display text-[17px] font-semibold text-white">AI Insights</p>
              <p className="text-[12px] text-navy-500">Updated 8 minutes ago</p>
            </div>
          </div>
          <button className="flex items-center gap-1 text-[12.5px] font-medium text-navy-500 transition-colors hover:text-white">
            View all
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {insightCards.map((insight) => (
            <div
              key={insight.id}
              className="group rounded-card-sm border border-white/[0.08] bg-white/[0.04] p-5 transition-all duration-300 hover:border-white/[0.14] hover:bg-white/[0.07]"
            >
              <div className="mb-3 flex items-center justify-between">
                <Badge variant="teal" className="bg-teal-400/15 text-teal-300 ring-teal-400/20">
                  {insight.tag}
                </Badge>
                <TrendingDown className="h-4 w-4 text-navy-500 opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <p className="mb-1.5 font-display text-[15px] font-semibold leading-snug text-white">
                {insight.title}
              </p>
              <p className="text-[12.5px] leading-relaxed text-navy-500">{insight.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
