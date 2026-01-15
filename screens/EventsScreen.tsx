
import React, { useState } from 'react';
import { SecurityEvent } from '../types';

interface EventsScreenProps {
  events: SecurityEvent[];
  onSelectEvent: (event: SecurityEvent) => void;
}

const EventsScreen: React.FC<EventsScreenProps> = ({ events, onSelectEvent }) => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Motion', 'Person', 'Vehicles'];

  const filteredEvents = events.filter(e => {
    if (filter === 'All') return true;
    if (filter === 'Motion') return e.type === 'motion';
    if (filter === 'Person') return e.type === 'person';
    if (filter === 'Vehicles') return e.type === 'vehicle';
    return true;
  });

  return (
    <div className="h-full flex flex-col p-6 space-y-6 overflow-hidden">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2 uppercase tracking-widest">
            Security_Audit_Log
          </h2>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">Showing historical event data and AI classifications</p>
        </div>
        
        <div className="flex gap-4">
           <div className="flex bg-panel-dark rounded-xl p-1 border border-white/5">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-widest rounded-lg transition-all ${
                    filter === cat ? 'bg-primary text-black' : 'text-slate-500 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
           </div>
           <button className="px-6 py-2 bg-white/5 hover:bg-white/10 text-xs font-bold uppercase tracking-widest rounded-xl border border-white/10 transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">download</span>
            Export Audit
           </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar space-y-8 pr-2">
        {['today', 'yesterday'].map((day) => {
          const dayEvents = filteredEvents.filter(e => e.date === day);
          if (dayEvents.length === 0) return null;

          return (
            <div key={day} className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary shrink-0">{day}</span>
                <div className="h-px bg-white/5 grow"></div>
              </div>
              
              <div className="grid grid-cols-1 gap-1">
                {dayEvents.map((event) => (
                  <div 
                    key={event.id}
                    onClick={() => onSelectEvent(event)}
                    className="flex items-center gap-6 bg-panel-dark/40 hover:bg-panel-dark p-4 rounded-xl border border-white/5 hover:border-white/10 transition-all group cursor-pointer"
                  >
                    <div className="relative size-20 rounded-lg overflow-hidden shrink-0 border border-white/10">
                       <div 
                        className="size-full bg-cover bg-center transition-transform group-hover:scale-110" 
                        style={{ backgroundImage: `url("${event.thumbnail}")` }}
                       ></div>
                       {!event.hasSeen && (
                          <div className="absolute top-1 right-1 size-2 bg-primary rounded-full shadow-[0_0_8px_rgba(0,242,255,1)]"></div>
                       )}
                    </div>

                    <div className="flex-1 grid grid-cols-4 items-center">
                      <div className="flex flex-col col-span-1">
                        <span className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">TIMESTAMP</span>
                        <span className="text-sm font-mono font-bold text-white">{event.time}</span>
                      </div>
                      
                      <div className="flex flex-col col-span-1">
                        <span className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">EVENT TYPE</span>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="material-symbols-outlined text-sm text-primary">
                            {event.type === 'person' ? 'person_search' : 'sensors'}
                          </span>
                          <span className="text-xs font-bold text-white uppercase">{event.type}</span>
                        </div>
                      </div>

                      <div className="flex flex-col col-span-1">
                        <span className="text-[9px] text-slate-500 uppercase font-bold tracking-widest">LOCATION</span>
                        <span className="text-xs font-bold text-slate-300 mt-1 uppercase">{event.location}</span>
                      </div>

                      <div className="flex flex-col col-span-1 items-end">
                        <span className={`px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${
                          event.priority === 'high' ? 'bg-danger text-white' : 'bg-white/5 text-slate-400'
                        }`}>
                          {event.priority}
                        </span>
                      </div>
                    </div>

                    <button className="size-10 flex items-center justify-center bg-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="material-symbols-outlined text-slate-400">chevron_right</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EventsScreen;
