
import React from 'react';
import { TabType } from '../types';

interface SidebarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  isOpen: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange, isOpen, onToggle }) => {
  const navItems = [
    { type: TabType.DASHBOARD, label: 'Dashboard', icon: 'grid_view' },
    { type: TabType.LIVE, label: 'Live View', icon: 'videocam' },
    { type: TabType.RECORDINGS, label: 'Recordings', icon: 'fiber_smart_record' },
    { type: TabType.ALERTS, label: 'Alerts', icon: 'warning' },
    { type: TabType.ANALYTICS, label: 'Analytics', icon: 'analytics' },
    { type: TabType.SETTINGS, label: 'Settings', icon: 'settings' },
  ];

  return (
    <aside 
      className={`relative h-full bg-panel-dark border-r border-white/5 transition-all duration-300 z-50 flex flex-col ${
        isOpen ? 'w-64' : 'w-20'
      }`}
    >
      <div className="h-20 flex items-center px-6 gap-3 border-b border-white/5">
        <div className="size-10 bg-primary/20 rounded-lg flex items-center justify-center border border-primary/30 shadow-[0_0_15px_rgba(0,242,255,0.2)] shrink-0">
          <span className="material-symbols-outlined text-primary text-2xl font-bold">security</span>
        </div>
        {isOpen && (
          <div className="flex flex-col">
            <h1 className="text-lg font-bold tracking-tight text-white leading-none">SENTINEL</h1>
            <span className="text-[10px] uppercase tracking-widest text-primary/70 font-bold">CCTV OS v4.2</span>
          </div>
        )}
      </div>

      <nav className="flex-1 px-3 py-6 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.type}
            onClick={() => onTabChange(item.type)}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all group relative ${
              activeTab === item.type 
                ? 'bg-primary/10 text-primary border border-primary/20' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {activeTab === item.type && (
              <div className="absolute left-0 w-1 h-6 bg-primary rounded-r-full"></div>
            )}
            <span className={`material-symbols-outlined text-2xl ${activeTab === item.type ? 'scale-110' : ''}`}>
              {item.icon}
            </span>
            {isOpen && <span className="text-sm font-semibold tracking-wide">{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="p-4">
        <button 
          onClick={onToggle}
          className="w-full h-10 flex items-center justify-center bg-white/5 hover:bg-white/10 rounded-lg text-slate-400 transition-colors"
        >
          <span className="material-symbols-outlined">
            {isOpen ? 'keyboard_double_arrow_left' : 'keyboard_double_arrow_right'}
          </span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
