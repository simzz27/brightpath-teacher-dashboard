import { Sparkles, FileText, MessageCircleQuestion, ListChecks, Mail, Wand2 } from 'lucide-react';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

const tools = [
  {
    icon: ListChecks,
    title: 'Differentiated quiz builder',
    description: 'Generate tiered quizzes that match each student to where they are right now.',
    badge: 'Most used',
  },
  {
    icon: FileText,
    title: 'Lesson plan generator',
    description: 'Draft a full lesson plan from a topic, standard, or last week\'s results.',
    badge: null,
  },
  {
    icon: Mail,
    title: 'Parent message drafts',
    description: 'Turn a quick note into a polished, parent-ready message in your voice.',
    badge: null,
  },
  {
    icon: MessageCircleQuestion,
    title: 'Ask about a student',
    description: 'Get a plain-language summary of any student\'s recent performance.',
    badge: 'New',
  },
];

const recentGenerations = [
  { title: 'Fractions Quiz — 3 tiers', time: '12 minutes ago', type: 'Quiz' },
  { title: 'Unit 5 Lesson Plan: Ratios', time: 'Yesterday', type: 'Lesson plan' },
  { title: 'Message to Maya Chen\'s parents', time: 'Yesterday', type: 'Message' },
  { title: 'Pre-Algebra Study Guide', time: '3 days ago', type: 'Study guide' },
];

export default function AIStudio() {
  return (
    <div className="flex flex-col gap-6 animate-fade-up">
      {/* Hero prompt bar */}
      <div className="relative overflow-hidden rounded-card bg-gradient-to-br from-navy-900 via-navy-900 to-teal-900/40 p-8 shadow-navy-glow">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal-500/25 blur-3xl" />
        <div className="relative z-10">
          <div className="mb-1 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-teal-300" />
            <p className="text-[12.5px] font-medium text-teal-300">AI Studio</p>
          </div>
          <h2 className="mb-5 font-display text-[22px] font-semibold text-white">What do you want to create today?</h2>
          <div className="flex items-center gap-2 rounded-pill border border-white/10 bg-white/[0.06] p-2 pl-5">
            <input
              type="text"
              placeholder="e.g. Create a differentiated quiz for students struggling with fractions"
              className="flex-1 bg-transparent text-[13.5px] text-white placeholder:text-navy-500 focus:outline-none"
            />
            <button className="flex items-center gap-2 rounded-pill bg-teal-500 px-4 py-2.5 text-[13px] font-semibold text-white transition-all duration-200 hover:bg-teal-600">
              <Wand2 className="h-4 w-4" />
              Generate
            </button>
          </div>
        </div>
      </div>

      {/* Tools grid */}
      <div>
        <p className="mb-4 font-display text-[16px] font-semibold text-ink-900">AI tools</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {tools.map((tool) => (
            <Card key={tool.title} padding="lg" className="cursor-pointer">
              <div className="mb-4 flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-card-sm bg-teal-50 text-teal-600">
                  <tool.icon className="h-5 w-5" strokeWidth={2} />
                </div>
                {tool.badge && <Badge variant="teal">{tool.badge}</Badge>}
              </div>
              <p className="mb-1 text-[14.5px] font-semibold text-ink-900">{tool.title}</p>
              <p className="text-[12.5px] leading-relaxed text-ink-500">{tool.description}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent generations */}
      <Card padding="lg" hover={false}>
        <p className="mb-4 font-display text-[16px] font-semibold text-ink-900">Recent generations</p>
        <div className="flex flex-col divide-y divide-ink-100">
          {recentGenerations.map((item) => (
            <div key={item.title} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-50">
                  <Sparkles className="h-3.5 w-3.5 text-teal-500" />
                </div>
                <div>
                  <p className="text-[13px] font-medium text-ink-900">{item.title}</p>
                  <p className="text-[11.5px] text-ink-400">{item.time}</p>
                </div>
              </div>
              <Badge variant="neutral">{item.type}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
