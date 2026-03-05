import { useState } from 'react';
import { Shell } from './components/Shell';
import { PLView } from './components/PLView';
import { ProgressDashboard } from './components/ProgressDashboard';
import { InvoiceView } from './components/InvoiceView';
import { ListView } from './components/ListView';

function App() {
  const [currentView, setCurrentView] = useState('list');
  const [selectedProjectId, setSelectedProjectId] = useState<string | undefined>();

  const handleSelectProject = (id: string) => {
    setSelectedProjectId(id);
    setCurrentView('pl');
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <ProgressDashboard onSelectProject={handleSelectProject} />;
      case 'pl':
        return <PLView projectId={selectedProjectId} onBack={() => setCurrentView('list')} />;
      case 'invoice':
        return <InvoiceView onSelectProject={handleSelectProject} />;
      case 'list':
      default:
        return <ListView onSelectProject={handleSelectProject} />;
    }
  };

  return (
    <Shell currentView={currentView} onViewChange={setCurrentView}>
      {renderView()}
    </Shell>
  );
}

export default App;
