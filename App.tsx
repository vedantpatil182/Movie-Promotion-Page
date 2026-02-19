
import React, { useState, useEffect } from 'react';
import { AppSection } from './types';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Characters from './components/Characters';
import Media from './components/Media';
import Timeline from './components/Timeline';
import Tickets from './components/Tickets';
import ArchivistAI from './components/ArchivistAI';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<AppSection>(AppSection.HOME);

  // Simple hash-based routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as AppSection;
      if (Object.values(AppSection).includes(hash)) {
        setActiveSection(hash);
      } else {
        setActiveSection(AppSection.HOME);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial check

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderSection = () => {
    switch (activeSection) {
      case AppSection.HOME: return <Home onNavigate={(s) => window.location.hash = s} />;
      case AppSection.CHARACTERS: return <Characters />;
      case AppSection.MEDIA: return <Media />;
      case AppSection.TIMELINE: return <Timeline />;
      case AppSection.TICKETS: return <Tickets />;
      default: return <Home onNavigate={(s) => window.location.hash = s} />;
    }
  };

  return (
    <div className="relative min-h-screen selection:bg-primary/30">
      <div className="fixed inset-0 z-0 nebula-bg pointer-events-none" />
      
      <Navbar activeSection={activeSection} onSectionChange={(s) => window.location.hash = s} />
      
      <main className="relative z-10 pt-20">
        {renderSection()}
      </main>

      {/* Floating UI Decorative Elements */}
      <div className="fixed bottom-8 left-8 z-50 pointer-events-none opacity-20 hidden md:block">
        <p className="vertical-text text-slate-500 font-bold uppercase tracking-[1em] text-[10px]">
          NEBULA.SYS // ARCHIVE v4.2
        </p>
      </div>

      <ArchivistAI />
    </div>
  );
};

export default App;
