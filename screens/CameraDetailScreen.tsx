
import React, { useState, useEffect } from 'react';
import { Camera } from '../types';
import { MOCK_HISTORY } from '../constants';
import { analyzeCameraFeed } from '../geminiService';

interface CameraDetailScreenProps {
  camera: Camera;
  onBack: () => void;
}

const CameraDetailScreen: React.FC<CameraDetailScreenProps> = ({ camera, onBack }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAIAnalyze = async () => {
    setIsAnalyzing(true);
    setAnalysisResult(null);
    const result = await analyzeCameraFeed(camera.image, camera.name);
    setAnalysisResult(result);
    setIsAnalyzing(false);
  };

  return (
    <div className="fixed inset-0 lg:relative h-full flex flex-col bg-background-dark overflow-hidden z-[100] lg:z-auto">
      {/* Header */}
      <div className="p-4 lg:p-6 flex items-center justify-between bg-panel-dark/90 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="size-9 flex items-center justify-center rounded-lg bg-white/5 text-slate-400 border border-white/10"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="flex flex-col">
            <h2 className="text-sm lg:text-lg font-bold text-white tracking-tight">{camera.name}</h2>
            <p className="text-[8px] lg:text-[10px] text-slate-500 uppercase tracking-widest leading-none mt-0.5">{camera.location}</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-4">
           <div className="flex flex-col items-end">
              <span className="text-sm font-mono font-bold text-primary">{currentTime.toLocaleTimeString([], {hour12: false})}</span>
              <span className="text-[8px] text-slate-500 font-bold tracking-widest">RECORDING</span>
           </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-y-auto custom-scrollbar p-4 lg:p-6 space-y-4 lg:space-y-6">
        {/* Main Feed */}
        <div className="relative aspect-video bg-black rounded-2xl overflow-hidden border border-white/10">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url("${camera.image}")` }}></div>
          <div className="absolute top-4 left-4 pointer-events-none">
            <div className="bg-black/40 backdrop-blur-md px-2 py-1 rounded text-[10px] font-mono text-white/80 border border-white/10">
              NODE_{camera.id.padStart(4, '0')}
            </div>
          </div>
          <div className="scanline opacity-30"></div>
        </div>

        {/* AI Analysis View */}
        {analysisResult && (
          <div className="bg-primary/5 rounded-2xl border border-primary/20 p-5 lg:p-8 animate-in slide-in-from-bottom duration-300">
             <div className="flex items-center gap-3 mb-4">
                <div className="size-8 bg-primary/20 rounded-lg flex items-center justify-center border border-primary/30">
                  <span className="material-symbols-outlined text-primary text-xl">psychology</span>
                </div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Neural Report</h3>
             </div>
             <p className="text-slate-300 text-sm lg:text-base leading-relaxed">{analysisResult}</p>
             <button onClick={() => setAnalysisResult(null)} className="mt-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest hover:text-white transition-colors">Clear Report</button>
          </div>
        )}

        {/* History Log - Responsive */}
        <div className="bg-panel-dark/50 rounded-2xl border border-white/5 p-4 flex-1">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-4">Motion Events</h4>
          <div className="space-y-4">
            {MOCK_HISTORY.slice(0, 3).map((item, idx) => (
              <div key={idx} className="flex gap-3">
                <div className={`size-1.5 rounded-full mt-1.5 ${item.isImportant ? 'bg-primary shadow-[0_0_5px_rgba(0,242,255,1)]' : 'bg-slate-700'}`}></div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-slate-500">{item.time}</span>
                  <p className="text-xs text-slate-300">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Action Button (Neural Scan) */}
      <div className="p-4 lg:p-6 bg-panel-dark/95 backdrop-blur-xl border-t border-white/5 flex gap-3">
         <button 
          onClick={handleAIAnalyze}
          disabled={isAnalyzing}
          className={`flex-1 flex items-center justify-center gap-3 h-14 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
            isAnalyzing 
              ? 'bg-slate-800 text-slate-600' 
              : 'bg-primary text-black hover:scale-[1.02] shadow-[0_4px_20px_rgba(0,242,255,0.3)]'
          }`}
        >
          <span className="material-symbols-outlined">{isAnalyzing ? 'sync' : 'psychology'}</span>
          {isAnalyzing ? 'Analyzing...' : 'Neural Scan'}
        </button>
        <button onClick={() => setIsMuted(!isMuted)} className={`size-14 rounded-xl flex items-center justify-center border transition-all ${isMuted ? 'bg-white/5 border-white/10 text-slate-400' : 'bg-primary/20 border-primary/30 text-primary'}`}>
          <span className="material-symbols-outlined">{isMuted ? 'volume_off' : 'volume_up'}</span>
        </button>
      </div>
    </div>
  );
};

export default CameraDetailScreen;
