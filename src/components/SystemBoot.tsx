import React, { useEffect, useState } from 'react';
import { Terminal, CheckCircle2, ChevronRight, Zap } from 'lucide-react';
import { playTechClick, playSuccessChime } from '../utils/audio';

interface SystemBootProps {
  onComplete: () => void;
}

export const SystemBoot: React.FC<SystemBootProps> = ({ onComplete }) => {
  const [stepIndex, setStepIndex] = useState(0);

  const bootLogs = [
    'MOUNTING COMPUTATIONAL ENVIRONMENT...',
    'INITIALIZING DIGITAL LAB KERNEL V4.1...',
    'VERIFYING IDENTITY CREDENTIALS: JANANI PRIYA RAVIKUMAR',
    'STATUS: FULL-STACK DEVELOPER | AI/ML ENTHUSIAST | PROBLEM SOLVER',
    'SYNAPSE BUS & 3D HARDWARE ACCELERATOR: ENGAGED',
    'SYSTEM READY // ENTERING LAB'
  ];

  useEffect(() => {
    if (stepIndex < bootLogs.length - 1) {
      const timer = setTimeout(() => {
        playTechClick(800 + stepIndex * 80, 0.02);
        setStepIndex((prev) => prev + 1);
      }, 340);
      return () => clearTimeout(timer);
    } else {
      const endTimer = setTimeout(() => {
        playSuccessChime();
        onComplete();
      }, 550);
      return () => clearTimeout(endTimer);
    }
  }, [stepIndex, onComplete]);

  return (
    <div 
      id="system-boot-overlay"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] text-[#E0E0E0] p-6 select-none geometric-grid-bg"
    >
      <div className="w-full max-w-xl bg-[#080808] border border-[#1A1A1A] rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-[#1A1A1A] pb-4 mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 border border-[#00FFC2] flex items-center justify-center bg-[#00FFC2]/10">
              <span className="font-mono text-[10px] font-bold text-[#00FFC2]">JP</span>
            </div>
            <span className="font-mono text-xs text-white font-semibold tracking-wider">
              ENGINEERING LAB INITIALIZATION // SYS_INIT
            </span>
          </div>
          <button
            id="boot-skip-btn"
            onClick={() => {
              playTechClick(1000, 0.02);
              onComplete();
            }}
            className="flex items-center gap-1 text-xs font-mono text-[#888] hover:text-[#00FFC2] transition-colors px-2.5 py-1 rounded border border-[#1A1A1A] hover:border-[#00FFC2]/40 cursor-pointer"
          >
            <span>SKIP BOOT</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Boot Sequence Log */}
        <div className="space-y-3 font-mono text-xs sm:text-sm min-h-[160px]">
          {bootLogs.slice(0, stepIndex + 1).map((log, idx) => (
            <div 
              key={idx} 
              className={`flex items-center gap-2.5 ${
                idx === stepIndex ? 'text-[#00FFC2] font-bold' : 'text-[#888]'
              }`}
            >
              {idx < stepIndex ? (
                <CheckCircle2 className="w-4 h-4 text-[#00FFC2] shrink-0" />
              ) : (
                <Zap className="w-4 h-4 text-[#00FFC2] animate-pulse shrink-0" />
              )}
              <span className="leading-relaxed">{log}</span>
            </div>
          ))}
        </div>

        {/* Footer info */}
        <div className="mt-8 pt-4 border-t border-[#1A1A1A] flex items-center justify-between text-[11px] font-mono text-[#666]">
          <div>TARGET ARCHITECTURE: JANANI_PRIYA_RAVIKUMAR</div>
          <div className="flex items-center gap-1.5 text-[#00FFC2] font-bold">
            <span className="w-2 h-2 bg-[#00FFC2] animate-pulse" />
            SYSTEM ONLINE
          </div>
        </div>
      </div>
    </div>
  );
};
