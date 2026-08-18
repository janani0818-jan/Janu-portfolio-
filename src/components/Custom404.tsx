import React from 'react';
import { AlertCircle, Terminal, ArrowRight, Home } from 'lucide-react';
import { playTechClick } from '../utils/audio';

interface Custom404Props {
  onReturnToLab: () => void;
}

export const Custom404: React.FC<Custom404Props> = ({ onReturnToLab }) => {
  return (
    <div 
      id="custom-404-container"
      className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6 space-y-6"
    >
      <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
        <AlertCircle className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <div className="text-xs font-mono text-rose-400 tracking-wider font-bold">
          ERROR 404 // ADDRESS UNMAPPED
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold font-mono text-white tracking-tight">
          SYSTEM NOT FOUND
        </h1>
        <p className="text-sm font-mono text-[#888] max-w-md mx-auto">
          The requested coordinate or protocol does not exist in this computational laboratory space.
        </p>
      </div>

      <div className="bg-[#080808] border border-[#1A1A1A] p-6 rounded-2xl max-w-md w-full space-y-4 shadow-xl">
        <div className="text-xs font-mono text-[#888] italic">
          "Since you're already here... why not inspect the verified systems?"
        </div>

        <button
          id="btn-rescue-enter-lab"
          onClick={() => {
            playTechClick(900, 0.04);
            onReturnToLab();
          }}
          className="w-full py-3 rounded-xl bg-[#00FFC2] hover:bg-[#00e6af] text-black font-mono font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#00FFC2]/20 cursor-pointer"
        >
          <Terminal className="w-4 h-4" />
          <span>[ ENTER THE LAB ]</span>
        </button>
      </div>
    </div>
  );
};
