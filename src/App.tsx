import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import Dashboard from './pages/Dashboard';
import Classes from './pages/Classes';
import AIStudio from './pages/AIStudio';
import Students from './pages/Students';
import Settings from './pages/Settings';

const pageMeta: Record<string, { title: string; subtitle: string }> = {
  dashboard: { title: 'Dashboard', subtitle: "Here's what's happening across your classes today" },
  classes: { title: 'Classes', subtitle: 'Manage your sections, rosters, and gradebooks' },
  ai: { title: 'AI Studio', subtitle: 'Generate quizzes, lesson plans, and messages in seconds' },
  students: { title: 'Students', subtitle: 'Track mastery and progress across every roster' },
  settings: { title: 'Settings', subtitle: 'Manage your profile and workspace preferences' },
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell title={pageMeta.dashboard.title} subtitle={pageMeta.dashboard.subtitle} />}>
          <Route path="/" element={<Dashboard />} />
        </Route>
        <Route element={<AppShell title={pageMeta.classes.title} subtitle={pageMeta.classes.subtitle} />}>
          <Route path="/classes" element={<Classes />} />
        </Route>
        <Route element={<AppShell title={pageMeta.ai.title} subtitle={pageMeta.ai.subtitle} />}>
          <Route path="/ai" element={<AIStudio />} />
        </Route>
        <Route element={<AppShell title={pageMeta.students.title} subtitle={pageMeta.students.subtitle} />}>
          <Route path="/students" element={<Students />} />
        </Route>
        <Route element={<AppShell title={pageMeta.settings.title} subtitle={pageMeta.settings.subtitle} />}>
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
