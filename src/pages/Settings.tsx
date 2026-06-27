import { User, Bell, Palette, Shield, ChevronRight } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const sections = [
  { icon: User, title: 'Profile', description: 'Name, email, and how you appear to students' },
  { icon: Bell, title: 'Notifications', description: 'Choose what alerts you see and where' },
  { icon: Palette, title: 'Appearance', description: 'Theme, density, and layout preferences' },
  { icon: Shield, title: 'Privacy & data', description: 'Manage data sharing and account access' },
];

export default function Settings() {
  return (
    <div className="flex max-w-3xl flex-col gap-6 animate-fade-up">
      {/* Profile summary card */}
      <Card padding="lg" hover={false}>
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-azure-400 to-azure-600 text-[20px] font-semibold text-white">
            RT
          </div>
          <div className="flex-1">
            <p className="font-display text-[16px] font-semibold text-ink-900">Rosa Torres</p>
            <p className="text-[13px] text-ink-500">rosa.torres@brightpath.edu · Math, Grade 6</p>
          </div>
          <Button variant="secondary" size="sm">
            Edit profile
          </Button>
        </div>
      </Card>

      {/* Settings sections */}
      <div className="overflow-hidden rounded-card border border-ink-100/80 bg-white shadow-soft">
        <div className="flex flex-col divide-y divide-ink-100">
          {sections.map((section) => (
            <button
              key={section.title}
              className="flex items-center gap-4 px-6 py-4 text-left transition-colors hover:bg-ink-100/40"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-card-sm bg-ink-100 text-ink-700">
                <section.icon className="h-[18px] w-[18px]" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <p className="text-[13.5px] font-semibold text-ink-900">{section.title}</p>
                <p className="text-[12px] text-ink-500">{section.description}</p>
              </div>
              <ChevronRight className="h-4 w-4 text-ink-400" />
            </button>
          ))}
        </div>
      </div>

      {/* Color theme preview - ties back to palette feedback */}
      <Card padding="lg" hover={false}>
        <p className="mb-1 font-display text-[15px] font-semibold text-ink-900">Workspace theme</p>
        <p className="mb-4 text-[12.5px] text-ink-500">Your current palette — calm, structured, with color reserved for what matters.</p>
        <div className="flex gap-3">
          {[
            { name: 'Navy', class: 'bg-navy-900' },
            { name: 'Azure', class: 'bg-azure-500' },
            { name: 'Teal', class: 'bg-teal-500' },
            { name: 'Alert', class: 'bg-alert-500' },
          ].map((color) => (
            <div key={color.name} className="flex flex-col items-center gap-2">
              <div className={`h-12 w-12 rounded-card-sm ${color.class} shadow-soft`} />
              <span className="text-[11px] font-medium text-ink-500">{color.name}</span>
            </div>
          ))}
        </div>
      </Card>

      <div className="flex justify-end">
        <Button variant="ghost" size="sm" className="text-alert-500 hover:bg-alert-50 hover:text-alert-600">
          Sign out
        </Button>
      </div>
    </div>
  );
}
