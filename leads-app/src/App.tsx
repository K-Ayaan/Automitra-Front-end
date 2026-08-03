import { useState } from 'react';
import { AppShell, Sidebar, TopBar } from './components';
import { LeadsPage, NAV_GROUPS } from './features/leads';

export default function App() {
  const [activeKey, setActiveKey] = useState('leads');

  return (
    <AppShell
      sidebar={
        <Sidebar brand="Automitra" groups={NAV_GROUPS} activeKey={activeKey} onNavigate={setActiveKey} />
      }
      topBar={<TopBar user={{ name: 'Automitra Admin', initials: 'AM' }} />}
    >
      <LeadsPage />
    </AppShell>
  );
}
