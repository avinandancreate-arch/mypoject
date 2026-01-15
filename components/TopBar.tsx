
import React, { useState, useEffect } from 'react';

const TopBar: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-20 bg-panel-dark border-b border-white/5 flex items-center justify-between px-8 shrink-0">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3 bg-black/30 px-4 py-2 rounded-lg border border-white/5">
          <div className="size-2 rounded-full bg-success animate-pulse"></div>
          <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">SYSTEM_STATUS: <span className="text-success font-bold">OPTIMAL</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-6">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">CPU LOAD</span>
            <div className="w-24 h-1.5 bg-white/5 rounded-full overflow-hidden mt-1">
              <div className="h-full bg-primary/60 w-[42%]"></div>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">STORAGE_POOL</span>
            <div className="w-24 h-1.5 bg-white/5 rounded-full overflow-hidden mt-1">
              <div className="h-full bg-primary/60 w-[78%]"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex flex-col items-end pr-6 border-r border-white/5">
          <span className="text-xl font-mono font-bold text-white tracking-tight">
            {time.toLocaleTimeString([], { hour12: false })}
          </span>
          <span className="text-[10px] text-slate-500 uppercase font-bold tracking-[0.2em]">
            {time.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
            <span className="material-symbols-outlined">notifications</span>
            <div className="absolute top-2 right-2 size-2 bg-danger rounded-full border-2 border-panel-dark"></div>
          </button>
          <div className="flex items-center gap-3 pl-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-white leading-none">Officer K. Miller</p>
              <p className="text-[10px] text-primary font-bold uppercase tracking-widest mt-1">Chief Admin</p>
            </div>
            <div className="size-10 rounded-lg bg-white/5 border border-white/10 p-0.5 overflow-hidden">
               <div 
                className="size-full rounded-md bg-cover bg-center" 
                style={{ backgroundImage: `url('https://picsum.photos/seed/surveillance/100/100')` }}
               ></div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
