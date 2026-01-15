
import React, { useState, useEffect } from 'react';
import { TabType, Camera } from './types';
import { CAMERAS, EVENTS } from './constants';
import FeedsScreen from './screens/FeedsScreen';
import CameraDetailScreen from './screens/CameraDetailScreen';
import EventsScreen from './screens/EventsScreen';
import LoginScreen from './screens/LoginScreen';
import BottomNavBar from './components/BottomNavBar';
import TopBar from './components/TopBar';
import Sidebar from './components/Sidebar';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>(TabType.DASHBOARD);
  const [selectedCamera, setSelectedCamera] = useState<Camera | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

  // Handle window resizing for responsive behavior
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) setIsSidebarOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Screen selection logic
  const renderContent = () => {
    if (selectedCamera) {
      return (
        <CameraDetailScreen 
          camera={selectedCamera} 
          onBack={() => setSelectedCamera(null)} 
        />
      );
    }

    switch (activeTab) {
      case TabType.DASHBOARD:
      case TabType.LIVE:
        return <FeedsScreen cameras={CAMERAS} onSelectCamera={setSelectedCamera} />;
      case TabType.ALERTS:
      case TabType.RECORDINGS:
        return <EventsScreen events={EVENTS} onSelectEvent={(e) => console.log('Event clicked:', e)} />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full text-slate-500">
            <span className="material-symbols-outlined text-6xl mb-4">settings</span>
            <p className="text-sm font-bold uppercase tracking-widest">Module under maintenance</p>
          </div>
        );
    }
  };

  // Show login screen if not authenticated
  if (!isAuthenticated) {
    return <LoginScreen onSuccess={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="flex h-screen w-screen bg-background-dark text-slate-100 overflow-hidden font-display flex-col lg:flex-row animate-in fade-in duration-700">
      {/* Sidebar for Desktop only */}
      {!isMobile && (
        <Sidebar 
          activeTab={activeTab} 
          onTabChange={setActiveTab} 
          isOpen={isSidebarOpen} 
          onToggle={() => setIsSidebarOpen(!isSidebarOpen)} 
        />
      )}

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 h-full relative">
        {/* Top Bar - Hidden when a camera is in fullscreen on mobile */}
        {(!isMobile || !selectedCamera) && <TopBar />}

        {/* Content Area */}
        <main className="flex-1 relative overflow-hidden bg-black/20">
          {renderContent()}
          
          {/* Subtle background scanline effect for that CRT look */}
          <div className="scanline pointer-events-none opacity-[0.03]"></div>
        </main>

        {/* Bottom Navigation for Mobile only */}
        {isMobile && !selectedCamera && (
          <BottomNavBar 
            activeTab={activeTab} 
            onTabChange={setActiveTab} 
          />
        )}
      </div>

      {/* Global Status Bar (Hidden on Mobile) */}
      {!isMobile && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-panel-dark/80 backdrop-blur-md border border-white/5 rounded-full z-[60] flex items-center gap-4 shadow-2xl">
          <div className="flex items-center gap-2">
            <div className="size-2 rounded-full bg-success animate-pulse"></div>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Secure Link: Active</span>
          </div>
          <div className="h-3 w-px bg-white/10"></div>
          <span className="text-[10px] font-mono text-primary uppercase font-bold">Encrypted End-to-End</span>
        </div>
      )}
    </div>
  );
};

export default App;
