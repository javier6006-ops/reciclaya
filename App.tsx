import React, { useState } from 'react';
import type { Section } from './types';
import BottomNav from './components/BottomNav';
import ScanSection from './components/ScanSection';
import MapSection from './components/MapSection';
import ProgressSection from './components/ProgressSection';
import GuideSection from './components/GuideSection';
import SplashScreen from './components/SplashScreen';
import { LogoIcon } from './components/icons';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>('scan');
  const [showSplash, setShowSplash] = useState(true);

  const renderSection = () => {
    switch (activeSection) {
      case 'scan':
        return <ScanSection />;
      case 'map':
        return <MapSection />;
      case 'progress':
        return <ProgressSection />;
      case 'guide':
        return <GuideSection />;
      default:
        return <ScanSection />;
    }
  };

  if (showSplash) {
    return <SplashScreen onStart={() => setShowSplash(false)} />;
  }

  return (
    <div className="min-h-screen w-full bg-swans-down font-sans text-heavy-metal flex flex-col">
      <header className="bg-emerald text-white p-3 text-center shadow-md flex items-center justify-center space-x-3">
        <LogoIcon className="w-8 h-8 border-2 border-white rounded-full bg-white/20" />
        <h1 className="text-xl font-bold tracking-wider">ReciclaYA</h1>
      </header>
      <main className="flex-grow p-4 md:p-6 pb-24">
        {renderSection()}
      </main>
      <BottomNav activeSection={activeSection} setActiveSection={setActiveSection} />
    </div>
  );
};

export default App;