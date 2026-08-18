import React from 'react';
import { 
  Terminal, 
  Briefcase, 
  Cpu, 
  Volume2, 
  VolumeX, 
  Search, 
  ShieldCheck, 
  Layers,
  FileText,
  Mail
} from 'lucide-react';
import { LabZone, ViewMode } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import { playTechClick } from '../utils/audio';

interface HeaderProps {
  activeZone: LabZone;
  onSelectZone: (zone: LabZone) => void;
  viewMode: ViewMode;
  onToggleViewMode: () => void;
  soundActive: boolean;
  onToggleSound: () => void;
  onOpenCommandPalette: () => void;
  onOpenDiagnostics: () => void;
  onOpenResume: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeZone,
  onSelectZone,
  viewMode,
  onToggleViewMode,
  soundActive,
  onToggleSound,
  onOpenCommandPalette,
  onOpenDiagnostics,
  onOpenResume
}) => {
  const navItems: { id: LabZone; label: string }[] = [
    { id: 'core', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'jarvis', label: 'J.A.R.V.I.S' },
    { id: 'neuromorphic', label: 'Neuromorphic' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'languages', label: 'Languages' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'security', label: 'Security' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <header 
      id="main-header"
      className="sticky top-0 z-40 w-full bg-[#050505]/85 backdrop-blur-md border-b border-[#1A1A1A]"
    >
      <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-6 h-18 flex items-center gap-3 2xl:gap-4">
        {/* Identity & Geometric Monogram */}
        <div className="flex items-center gap-3 shrink-0 min-w-0">
          <button
            id="brand-logo-btn"
            onClick={() => {
              playTechClick();
              onSelectZone('core');
            }}
            className="flex items-center gap-3 text-left group cursor-pointer"
          >
            <div className="w-10 h-10 border border-[#00FFC2] flex items-center justify-center bg-[#00FFC2]/10 group-hover:bg-[#00FFC2]/20 transition-all">
              <span className="font-mono text-xs font-bold text-[#00FFC2]">JP</span>
            </div>
            <div>
              <div className="font-mono text-sm font-bold tracking-tight uppercase text-white flex items-center gap-2">
                <span className="truncate">JANANI PRIYA RAVIKUMAR</span>
                <span className="text-[10px] text-[#00FFC2] font-mono">[SYS_CORE]</span>
              </div>
              <div className="text-[10px] uppercase font-mono tracking-widest text-[#666]">
                ID: 200618-MIT-ERODE
              </div>
            </div>
          </button>
        </div>

        {/* Center Desktop Navigation */}
        <nav className="hidden min-[1700px]:flex items-center justify-center gap-0.5 flex-1 min-w-0 overflow-hidden">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`nav-link-${item.id}`}
              onClick={() => {
                playTechClick();
                onSelectZone(item.id);
              }}
              className={`px-2 py-1.5 rounded text-[11px] font-mono whitespace-nowrap transition-all ${
                activeZone === item.id
                  ? 'bg-[#00FFC2]/10 text-[#00FFC2] font-bold border border-[#00FFC2]'
                  : 'text-[#888] hover:text-[#E0E0E0] hover:bg-[#111] border border-transparent'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Controls HUD */}
        <div className="flex items-center gap-1.5 shrink-0 ml-auto">
          {/* Direct Email Link */}
          <a
            id="header-direct-email-btn"
            href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('Direct Engineering Inquiry | Janani Priya Ravikumar')}`}
            onClick={() => playTechClick(1100, 0.03)}
            className="flex items-center gap-1.5 bg-[#050505] hover:bg-[#111] border border-[#1A1A1A] hover:border-[#00FFC2]/60 text-[#888] hover:text-[#00FFC2] px-2 py-1.5 rounded-none text-xs font-mono transition-all"
            title={`Direct Mail to ${PERSONAL_INFO.email}`}
          >
            <Mail className="w-3.5 h-3.5 text-[#00FFC2]" />
            <span className="hidden lg:inline text-[11px]">MAIL</span>
          </a>

          {/* Resume Modal Trigger */}
          <button
            id="header-resume-btn"
            onClick={() => {
              playTechClick(1000, 0.04);
              onOpenResume();
            }}
            className="flex items-center gap-1.5 bg-[#00FFC2]/10 hover:bg-[#00FFC2]/20 border border-[#00FFC2]/50 hover:border-[#00FFC2] text-[#00FFC2] px-2.5 py-1.5 rounded-none text-xs font-mono font-bold transition-all cursor-pointer shadow-[0_0_10px_rgba(0,255,194,0.15)]"
            title="View Full Verified Resume (PDF / ATS)"
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">RESUME</span>
          </button>

          {/* Command Palette Trigger */}
          <button
            id="header-cmd-palette-btn"
            onClick={() => {
              playTechClick();
              onOpenCommandPalette();
            }}
            className="flex items-center gap-2 bg-[#080808] border border-[#1A1A1A] hover:border-[#00FFC2]/50 text-[#888] hover:text-[#E0E0E0] px-2.5 py-1.5 rounded-none text-xs font-mono transition-all cursor-pointer"
            title="Open Command Palette (Ctrl+K / Cmd+K)"
          >
            <Search className="w-3.5 h-3.5 text-[#00FFC2]" />
            <span className="hidden md:inline">Command</span>
            <kbd className="hidden sm:inline bg-[#111] px-1.5 py-0.5 rounded-none text-[10px] text-[#00FFC2] border border-[#333]">
              CTRL + K
            </kbd>
          </button>

          {/* Mode Switcher: Recruiter vs Engineer */}
          <button
            id="mode-toggle-btn"
            onClick={() => {
              playTechClick(850, 0.04);
              onToggleViewMode();
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-none text-xs font-mono font-medium border transition-all cursor-pointer ${
              viewMode === 'recruiter'
                ? 'bg-amber-500/10 border-amber-500/50 text-amber-300'
                : 'bg-[#00FFC2]/10 border-[#00FFC2]/40 text-[#00FFC2]'
            }`}
            title="Toggle between Engineer Deep-Dive and Recruiter Fast Summary"
          >
            {viewMode === 'recruiter' ? (
              <>
                <Briefcase className="w-3.5 h-3.5 text-amber-400" />
                <span>RECRUITER</span>
              </>
            ) : (
              <>
                <Terminal className="w-3.5 h-3.5 text-[#00FFC2]" />
                <span>ENGINEER</span>
              </>
            )}
          </button>

          {/* Diagnostics Modal Trigger */}
          <button
            id="diagnostics-btn"
            onClick={() => {
              playTechClick();
              onOpenDiagnostics();
            }}
            className="p-2 rounded-none bg-[#080808] border border-[#1A1A1A] text-[#888] hover:text-[#00FFC2] hover:border-[#00FFC2]/30 transition-colors cursor-pointer"
            title="System Diagnostics & Telemetry"
          >
            <Layers className="w-3.5 h-3.5" />
          </button>

          {/* Audio Feedback Toggle */}
          <button
            id="sound-toggle-btn"
            onClick={() => {
              onToggleSound();
            }}
            className="p-2 rounded-none bg-[#080808] border border-[#1A1A1A] text-[#888] hover:text-[#00FFC2] transition-colors cursor-pointer"
            title={soundActive ? 'Audio Feedback: ON' : 'Audio Feedback: OFF'}
          >
            {soundActive ? (
              <Volume2 className="w-3.5 h-3.5 text-[#00FFC2]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
