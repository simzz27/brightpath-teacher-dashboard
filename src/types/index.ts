export type AlertLevel = 'none' | 'watch' | 'urgent';

export interface StudentAlert {
  id: string;
  name: string;
  initials: string;
  className: string;
  reason: string;
  metric: string;
  level: AlertLevel;
}

export interface ClassSummary {
  id: string;
  name: string;
  subject: string;
  period: string;
  studentCount: number;
  avgMastery: number; // 0-100
  color: 'azure' | 'teal' | 'navy';
  needsAttention: number;
}

export interface InsightCard {
  id: string;
  title: string;
  body: string;
  tag: string;
}

export interface QuickAction {
  id: string;
  label: string;
  description: string;
  icon: string;
}

export interface ActivityItem {
  id: string;
  actor: string;
  action: string;
  target: string;
  time: string;
}

export interface CopilotSuggestedAction {
  id: string;
  label: string;
}

export interface CopilotMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  actions?: CopilotSuggestedAction[];
}
