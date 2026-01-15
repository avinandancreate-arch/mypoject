
import React from 'react';
import { TabType } from '../types';

interface BottomNavBarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const BottomNavBar: React.FC<BottomNavBarProps> = ({ activeTab, onTabChange }) => {
  const navItems = [
    { type: TabType.DASHBOARD, label: 'Dash', icon: 'grid_view' },
    { type: TabType.LIVE, label: 'Live', icon: 'videocam' },
    { type: TabType.ALERTS, label: 'Alerts', icon: 'warning' },
    { type: TabType.RECORDINGS, label: 'Logs', icon: 'history' },
  ];

  return (
    <nav className="flex items-center justify-around bg-panel-dark border-t border-white/5 px-2 pb-6 pt-3 z-50 shrink-0 shadow-[0_-4px_20px_rgba(0,0,0,0.5)]">
      {navItems.map((item) => (
        <button
          key={item.type}
          onClick={() => onTabChange(item.type)}
          className={`flex flex-col items-center gap-1 min-w-[64px] transition-all ${
            activeTab === item.type ? 'text-primary scale-110' : 'text-slate-500'
          }`}
        >
          <span 
            className="material-symbols-outlined text-2xl" 
            style={{ fontVariationSettings: `'FILL' ${activeTab === item.type ? 1 : 0}` }}
          >
            {item.icon}
          </span>
          <span className="text-[9px] font-bold uppercase tracking-wider">{item.label}</span>
          {activeTab === item.type && <div className="w-1 h-1 bg-primary rounded-full mt-0.5 shadow-[0_0_5px_rgba(0,242,255,1)]"></div>}
        </button>
      ))}
    </nav>
  );
};

export default BottomNavBar;
