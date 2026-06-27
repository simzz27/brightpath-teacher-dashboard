import type {
  StudentAlert,
  ClassSummary,
  InsightCard,
  QuickAction,
  ActivityItem,
} from '../types';

export const studentAlerts: StudentAlert[] = [
  {
    id: 's1',
    name: 'Maya Chen',
    initials: 'MC',
    className: 'Period 3 · Math 6',
    reason: 'Scored below 60% on last 3 fraction quizzes',
    metric: '54% avg',
    level: 'urgent',
  },
  {
    id: 's2',
    name: 'Jordan Patel',
    initials: 'JP',
    className: 'Period 1 · Math 6',
    reason: 'Missed 4 assignments in the last 2 weeks',
    metric: '4 missing',
    level: 'urgent',
  },
  {
    id: 's3',
    name: 'Aaliyah Brooks',
    initials: 'AB',
    className: 'Period 5 · Pre-Algebra',
    reason: 'Mastery dropped 18 points after unit 4',
    metric: '−18 pts',
    level: 'watch',
  },
  {
    id: 's4',
    name: 'Ethan Ng',
    initials: 'EN',
    className: 'Period 3 · Math 6',
    reason: "Hasn't logged in for 6 days",
    metric: '6 days',
    level: 'watch',
  },
];

export const classSummaries: ClassSummary[] = [
  {
    id: 'c1',
    name: 'Math 6 — Period 1',
    subject: 'Mathematics',
    period: '8:10 – 9:00 AM',
    studentCount: 28,
    avgMastery: 76,
    color: 'azure',
    needsAttention: 2,
  },
  {
    id: 'c2',
    name: 'Math 6 — Period 3',
    subject: 'Mathematics',
    period: '10:15 – 11:05 AM',
    studentCount: 26,
    avgMastery: 68,
    color: 'teal',
    needsAttention: 3,
  },
  {
    id: 'c3',
    name: 'Pre-Algebra — Period 5',
    subject: 'Mathematics',
    period: '1:20 – 2:10 PM',
    studentCount: 24,
    avgMastery: 81,
    color: 'navy',
    needsAttention: 1,
  },
];

export const insightCards: InsightCard[] = [
  {
    id: 'i1',
    title: 'Fractions are the #1 sticking point this week',
    body: '11 students across two classes scored below mastery on equivalent fractions. Last year this topic recovered fastest with visual fraction-bar practice.',
    tag: 'Pattern detected',
  },
  {
    id: 'i2',
    title: 'Period 3 is 8% below your other sections',
    body: 'The gap opened right after the unit 4 quiz. Consider a 10-minute warm-up review before Monday.',
    tag: 'Class comparison',
  },
];

export const quickActions: QuickAction[] = [
  { id: 'qa1', label: 'New assignment', description: 'Create from scratch or a template', icon: 'FilePlus2' },
  { id: 'qa2', label: 'Take attendance', description: "Today's classes", icon: 'CalendarCheck2' },
  { id: 'qa3', label: 'Message parents', description: 'Send a class update', icon: 'MessageSquare' },
  { id: 'qa4', label: 'Grade queue', description: '14 submissions waiting', icon: 'ClipboardCheck' },
];

export const activityFeed: ActivityItem[] = [
  { id: 'a1', actor: 'Maya Chen', action: 'submitted', target: 'Fractions Quiz 4', time: '12 min ago' },
  { id: 'a2', actor: 'You', action: 'graded', target: '18 submissions for Quiz 3', time: '1 hr ago' },
  { id: 'a3', actor: 'Jordan Patel', action: 'missed', target: 'Homework 7 deadline', time: '3 hrs ago' },
  { id: 'a4', actor: 'You', action: 'published', target: 'Unit 5 Study Guide', time: 'Yesterday' },
];
