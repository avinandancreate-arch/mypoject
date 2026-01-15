
import React, { useState, useEffect } from 'react';

interface LoginScreenProps {
  onSuccess: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onSuccess }) => {
  const [status, setStatus] = useState<'idle' | 'scanning' | 'success'>('idle');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (status === 'scanning') {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setStatus('success'), 500);
            return 100;
          }
          return prev + 2;
        });
      }, 30);
      return () => clearInterval(interval);
    }
  }, [status]);

  useEffect(() => {
    if (status === 'success') {
      const timer = setTimeout(() => onSuccess(), 800);
      return () => clearTimeout(timer);
    }
  }, [status, onSuccess]);

  return (
    <div className="fixed inset-0 z-[200] bg-background-dark flex flex-col items-center justify-center p-8 overflow-hidden font-display">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] size-[40%] rounded-full bg-primary/10 blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] size-[40%] rounded-full bg-primary/10 blur-[100px]"></div>
        <div className="size-full bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      </div>

      <div className="relative flex flex-col items-center w-full max-w-sm">
        {/* Branding */}
        <div className="size-16 bg-primary/20 rounded-2xl flex items-center justify-center border border-primary/30 shadow-[0_0_30px_rgba(0,242,255,0.2)] mb-6 animate-pulse">
          <span className="material-symbols-outlined text-primary text-4xl font-bold">security</span>
        </div>
        <h1 className="text-2xl font-bold text-white tracking-[0.2em] mb-1">SENTINEL OS</h1>
        <p className="text-[10px] text-primary font-bold uppercase tracking-[0.4em] mb-16 opacity-70">Neural Verification Active</p>

        {/* Scanner Area */}
        <div className="relative size-48 flex items-center justify-center mb-16">
          {/* Outer Rings */}
          <div className={`absolute inset-0 rounded-full border-2 border-white/5 transition-all duration-700 ${status === 'scanning' ? 'scale-110 border-primary/20 animate-spin-slow' : ''}`}></div>
          <div className={`absolute inset-4 rounded-full border border-white/5 transition-all duration-700 ${status === 'scanning' ? 'scale-90 border-primary/40 animate-spin-reverse-slow' : ''}`}></div>

          {/* Fingerprint / Face Icon */}
          <button 
            onClick={() => status === 'idle' && setStatus('scanning')}
            disabled={status !== 'idle'}
            className={`relative size-32 rounded-3xl flex items-center justify-center transition-all duration-500 group ${
              status === 'success' ? 'bg-success text-black scale-90' : 
              status === 'scanning' ? 'bg-primary/10 text-primary' : 
              'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
            }`}
          >
            <span className={`material-symbols-outlined text-6xl transition-all duration-500 ${status === 'scanning' ? 'animate-pulse' : ''}`}>
              {status === 'success' ? 'check_circle' : 'fingerprint'}
            </span>
            
            {/* Scan Line Overlay */}
            {status === 'scanning' && (
              <div className="absolute top-0 left-0 w-full h-1 bg-primary shadow-[0_0_15px_rgba(0,242,255,1)] animate-scan"></div>
            )}
          </button>
        </div>

        {/* Progress & Feedback */}
        <div className="w-full space-y-4">
          <div className="flex justify-between items-end mb-1">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
              {status === 'idle' ? 'Ready to verify' : status === 'scanning' ? 'Analyzing patterns...' : 'Identity Confirmed'}
            </span>
            {status === 'scanning' && <span className="text-[10px] font-mono text-primary">{progress}%</span>}
          </div>
          
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
            <div 
              className={`h-full transition-all duration-300 ${status === 'success' ? 'bg-success' : 'bg-primary'}`}
              style={{ width: `${status === 'idle' ? 0 : progress}%` }}
            ></div>
          </div>
          
          <div className="flex flex-col items-center gap-2 pt-4">
            {status === 'idle' && (
              <button 
                onClick={() => setStatus('scanning')}
                className="text-xs font-bold text-primary uppercase tracking-[0.2em] border-b border-primary/30 pb-1 hover:border-primary transition-all"
              >
                Tap to Authenticate
              </button>
            )}
            <span className="text-[9px] text-slate-600 uppercase tracking-widest font-mono">Restricted Area • UID: 0092-ALPHA</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scan {
          0% { top: 0; opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        .animate-scan {
          animation: scan 2s linear infinite;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-reverse-slow {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }
        .animate-spin-reverse-slow {
          animation: spin-reverse-slow 8s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default LoginScreen;
