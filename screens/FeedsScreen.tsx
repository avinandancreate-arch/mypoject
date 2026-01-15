
import React from 'react';
import { Camera } from '../types';

interface FeedsScreenProps {
  cameras: Camera[];
  onSelectCamera: (camera: Camera) => void;
}

const FeedsScreen: React.FC<FeedsScreenProps> = ({ cameras, onSelectCamera }) => {
  return (
    <div className="h-full flex flex-col p-4 lg:p-6 space-y-4 lg:space-y-6 overflow-y-auto custom-scrollbar">
      {/* Grid Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col">
          <h2 className="text-lg lg:text-xl font-bold tracking-tight text-white flex items-center gap-2">
            LIVE_GRID
            <span className="px-2 py-0.5 rounded bg-primary/20 text-primary text-[9px] font-bold border border-primary/30 tracking-widest uppercase">
              Nodes Online
            </span>
          </h2>
          <p className="text-[9px] text-slate-500 uppercase tracking-widest mt-1">Station 7G • Ready</p>
        </div>
        
        <div className="flex items-center gap-2 lg:gap-3">
          <div className="flex bg-panel-dark rounded-lg p-1 border border-white/5 shrink-0">
             <button className="p-1.5 text-primary bg-white/5 rounded-md"><span className="material-symbols-outlined text-[18px]">grid_view</span></button>
             <button className="p-1.5 text-slate-500"><span className="material-symbols-outlined text-[18px]">view_agenda</span></button>
          </div>
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-3 py-2 bg-white/5 rounded-lg text-[10px] font-bold uppercase tracking-widest border border-white/5">
            <span className="material-symbols-outlined text-sm">filter_list</span>
            Filters
          </button>
        </div>
      </div>

      {/* CCTV Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
        {cameras.map((camera) => (
          <div 
            key={camera.id}
            onClick={() => onSelectCamera(camera)}
            className="group relative aspect-video bg-black rounded-xl lg:rounded-2xl overflow-hidden border border-white/5 hover:border-primary/40 transition-all shadow-xl cursor-pointer"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700" 
              style={{ backgroundImage: `url("${camera.image}")` }}
            ></div>

            {/* Video Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/40 flex flex-col justify-between p-3 lg:p-4">
               <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/10">
                    <div className={`size-1.5 rounded-full ${camera.status === 'motion' ? 'bg-danger animate-pulse' : 'bg-primary'}`}></div>
                    <span className="text-[8px] font-bold text-white uppercase tracking-widest">
                      {camera.status === 'motion' ? 'MOTION' : 'LIVE'}
                    </span>
                  </div>
               </div>

               <div className="flex items-end justify-between">
                  <div className="flex flex-col">
                    <span className="text-xs lg:text-sm font-bold text-white tracking-tight">{camera.name}</span>
                    <span className="text-[8px] text-slate-400 uppercase tracking-widest">{camera.location}</span>
                  </div>
                  <div className="hidden sm:flex flex-col items-end text-right font-mono text-[8px] text-primary/80">
                    <span>{camera.fps} FPS</span>
                    <span>{camera.bitrate}</span>
                  </div>
               </div>
            </div>

            <div className="scanline opacity-30"></div>
          </div>
        ))}

        {/* Add Node placeholder */}
        <button className="aspect-video bg-panel-dark/30 rounded-xl lg:rounded-2xl border border-dashed border-white/10 flex flex-col items-center justify-center gap-2 hover:bg-panel-dark/50 transition-all">
          <span className="material-symbols-outlined text-2xl text-slate-600">add</span>
          <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500">Add Stream</span>
        </button>
      </div>
    </div>
  );
};

export default FeedsScreen;
