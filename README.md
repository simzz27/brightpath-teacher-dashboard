# Brightpath — Teacher Workspace

A teacher-facing dashboard concept for an AI-powered classroom platform. Built as a UI/UX exploration: clean information hierarchy, a calm "Dynamic Active" color system, and a floating AI Copilot as the signature interaction.

## Stack

- React 18 + TypeScript
- Tailwind CSS
- React Router
- Vite
- lucide-react (icons)

## Pages

- **Dashboard** — AI Insights hero, students needing attention, grouped quick actions, class snapshot, activity feed
- **Classes** — class roster cards with mastery progress
- **AI Studio** — AI tool launcher + recent generations
- **Students** — searchable/filterable student roster table
- **Settings** — profile, preferences, and the workspace color system

## Design notes

**Palette** — deep navy for structure (sidebar, hero surfaces), azure for primary actions, teal reserved for AI-related features, neutral white/gray for the workspace, and orange/red used only for alerts. The intent is a calmer, more deliberate feel than a generic SaaS template.

**Cards** — 20px radius, soft layered shadows, consistent padding, and a subtle lift on hover.

**Sidebar** — pill-style active indicator (gradient left border), hover micro-interactions, collapsible.

**AI Copilot** — a floating panel in the bottom-right that auto-demos a differentiated-quiz prompt on first load, then accepts free input. This is the "wow" element — everything else in the UI stays quiet so this stands out.

All data in this prototype (students, classes, insights, activity) is mock data defined in `src/data/mockData.ts` — there's no backend.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy to Vercel

Push this repo to GitHub, then import it at [vercel.com/new](https://vercel.com/new). Vercel auto-detects Vite — no config needed. Build command: `npm run build`, output directory: `dist`.
