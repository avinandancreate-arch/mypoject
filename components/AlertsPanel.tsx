
import React from 'react';
import { SecurityEvent } from '../types';

interface AlertsPanelProps {
  events: SecurityEvent[];
}

const AlertsPanel: React.FC<AlertsPanelProps> = ({ events }) => {
  return (
    <aside className="w-80 h-full bg-panel-dark border-l border-white/5 hidden xl:flex flex-col shrink-0">
      <div className="p-6 border-b border-white/5 flex items-center justify-between">
        <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white">Live Alerts</h3>
        <span className="px-2 py-0.5 rounded bg-danger/20 text-danger text-[10px] font-bold border border-danger/30">
          3 NEW
        </span>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
        {events.map((event) => (
          <div 
            key={event.id}
            className={`p-4 rounded-xl border group cursor-pointer transition-all ${
              event.priority === 'high' 
                ? 'bg-danger/5 border-danger/20 hover:bg-danger/10' 
                : 'bg-white/5 border-white/5 hover:bg-white/10'
            }`}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className={`material-symbols-outlined text-lg ${
                  event.priority === 'high' ? 'text-danger' : 'text-primary'
                }`}>
                  {event.type === 'person' ? 'person_search' : event.type === 'vehicle' ? 'directions_car' : 'sensors'}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">
                  {event.time}
                </span>
              </div>
              <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                event.priority === 'high' ? 'bg-danger text-white' : 'bg-white/10 text-slate-400'
              }`}>
                {event.priority}
              </span>
            </div>
            <p className="text-xs font-bold text-white mb-2 leading-tight">
              {event.type.charAt(0).toUpperCase() + event.type.slice(1)} detected at {event.location}
            </p>
            <div 
              className="aspect-video rounded-lg bg-cover bg-center ring-1 ring-white/10 mb-2 opacity-80 group-hover:opacity-100 transition-opacity"
              style={{ backgroundImage: `url("${event.thumbnail}")` }}
            ></div>
            <div className="flex justify-end gap-2">
              <button className="text-[10px] font-bold uppercase tracking-wider text-primary px-3 py-1 rounded bg-primary/10 hover:bg-primary/20">Review</button>
              <button className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1 rounded bg-white/5 hover:bg-white/10">Dismiss</button>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-black/40 border-t border-white/5">
        <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3">Camera Health Status</h4>
        <div className="space-y-3">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="flex items-center justify-between">
              <span className="text-[11px] text-slate-400">CAM-0{i} UNIT</span>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold text-success">98%</span>
                <div className="w-12 h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-success w-[98%]"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default AlertsPanel;
