import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Terminal, 
  Layers, 
  Sparkles, 
  Cpu, 
  Briefcase, 
  Award, 
  ShieldCheck, 
  Mail, 
  Key, 
  Activity, 
  X, 
  ExternalLink,
  FileText,
  Globe
} from 'lucide-react';
import { LabZone, ViewMode } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import { playTechClick } from '../utils/audio';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectZone: (zone: LabZone) => void;
  onToggleViewMode: () => void;
  onOpenSecret: () => void;
  onOpenDiagnostics: () => void;
  onOpenResume: () => void;
}

interface CommandItem {
  id: string;
  label: string;
  category: 'NAVIGATION' | 'SYSTEM' | 'SECRETS';
  icon: React.ReactNode;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectZone,
  onToggleViewMode,
  onOpenSecret,
  onOpenDiagnostics,
  onOpenResume
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const commands: CommandItem[] = [
    {
      id: 'cmd-direct-email',
      label: `Compose Direct Email to Janani (${PERSONAL_INFO.email})`,
      category: 'SYSTEM',
      icon: <Mail className="w-4 h-4 text-[#00FFC2]" />,
      action: () => {
        window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('Direct Engineering Inquiry | Janani Priya Ravikumar')}`;
        onClose();
      }
    },
    {
      id: 'cmd-resume',
      label: 'View Verified Resume (ATS / PDF Format)',
      category: 'SYSTEM',
      icon: <FileText className="w-4 h-4 text-[#00FFC2]" />,
      action: () => { onOpenResume(); onClose(); }
    },
    {
      id: 'cmd-core',
      label: 'Navigate to Core Identity & Overview',
      category: 'NAVIGATION',
      icon: <Layers className="w-4 h-4 text-[#00FFC2]" />,
      action: () => { onSelectZone('core'); onClose(); }
    },
    {
      id: 'cmd-projects',
      label: 'Navigate to Verified Projects Matrix',
      category: 'NAVIGATION',
      icon: <Layers className="w-4 h-4 text-[#00FFC2]" />,
      action: () => { onSelectZone('projects'); onClose(); }
    },
    {
      id: 'cmd-jarvis',
      label: 'Launch J.A.R.V.I.S Intelligent Computing Core',
      category: 'NAVIGATION',
      icon: <Sparkles className="w-4 h-4 text-[#00FFC2]" />,
      action: () => { onSelectZone('jarvis'); onClose(); }
    },
    {
      id: 'cmd-neuromorphic',
      label: 'Open Neuromorphic Computing & SNN Lab',
      category: 'NAVIGATION',
      icon: <Activity className="w-4 h-4 text-emerald-400" />,
      action: () => { onSelectZone('neuromorphic'); onClose(); }
    },
    {
      id: 'cmd-experience',
      label: 'View Amdox Technologies Internship Experience',
      category: 'NAVIGATION',
      icon: <Briefcase className="w-4 h-4 text-sky-400" />,
      action: () => { onSelectZone('experience'); onClose(); }
    },
    {
      id: 'cmd-skills',
      label: 'Inspect Skills & Technical Capabilities',
      category: 'NAVIGATION',
      icon: <Cpu className="w-4 h-4 text-[#00FFC2]" />,
      action: () => { onSelectZone('skills'); onClose(); }
    },
    {
      id: 'cmd-languages',
      label: 'Inspect Languages Repertoire (Kannada, Tamil, English, Hindi, Japanese)',
      category: 'NAVIGATION',
      icon: <Globe className="w-4 h-4 text-[#00FFC2]" />,
      action: () => { onSelectZone('languages'); onClose(); }
    },
    {
      id: 'cmd-jlpt',
      label: 'Verify Japanese JLPT Certifications (N5 & N4 Certified, N3 Learning)',
      category: 'NAVIGATION',
      icon: <Award className="w-4 h-4 text-emerald-400" />,
      action: () => { onSelectZone('languages'); onClose(); }
    },
    {
      id: 'cmd-certifications',
      label: 'Verify Oracle, Deloitte & TCS Certifications',
      category: 'NAVIGATION',
      icon: <Award className="w-4 h-4 text-emerald-400" />,
      action: () => { onSelectZone('certifications'); onClose(); }
    },
    {
      id: 'cmd-security',
      label: 'Review Defensive Architecture & Security Policies',
      category: 'NAVIGATION',
      icon: <ShieldCheck className="w-4 h-4 text-rose-400" />,
      action: () => { onSelectZone('security'); onClose(); }
    },
    {
      id: 'cmd-contact',
      label: 'Open Communication Channels & Dispatch',
      category: 'NAVIGATION',
      icon: <Mail className="w-4 h-4 text-[#00FFC2]" />,
      action: () => { onSelectZone('contact'); onClose(); }
    },
    {
      id: 'cmd-toggle-mode',
      label: 'Toggle Mode: Engineer Deep-Dive ↔ Recruiter Fast Track',
      category: 'SYSTEM',
      icon: <Briefcase className="w-4 h-4 text-amber-400" />,
      action: () => { onToggleViewMode(); onClose(); }
    },
    {
      id: 'cmd-diagnostics',
      label: 'Open Real-time Telemetry & System Diagnostics',
      category: 'SYSTEM',
      icon: <Terminal className="w-4 h-4 text-[#00FFC2]" />,
      action: () => { onOpenDiagnostics(); onClose(); }
    },
    {
      id: 'cmd-secret-layer02',
      label: 'Access Secret Layer 02: Experimental Neural Kernel Notes',
      category: 'SECRETS',
      icon: <Key className="w-4 h-4 text-yellow-400" />,
      action: () => { onOpenSecret(); onClose(); }
    }
  ];

  const filteredCommands = commands.filter(c =>
    c.label.toLowerCase().includes(query.toLowerCase()) ||
    c.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % (filteredCommands.length || 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % (filteredCommands.length || 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          playTechClick(900, 0.03);
          filteredCommands[selectedIndex].action();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      id="command-palette-overlay"
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 sm:pt-28 bg-[#050505]/85 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <div 
        className="bg-[#080808] border border-[#1A1A1A] rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden space-y-0 animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#1A1A1A]">
          <Search className="w-4 h-4 text-[#888] shrink-0" />
          <input
            id="command-palette-input"
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or jump to zone (e.g. 'jarvis', 'projects', 'secret')..."
            className="w-full bg-transparent text-sm font-mono text-[#E0E0E0] placeholder:text-[#666] focus:outline-none"
          />
          <kbd className="text-[10px] font-mono bg-[#050505] px-2 py-0.5 rounded text-[#00FFC2] border border-[#333] shrink-0">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1 font-mono text-xs">
          {filteredCommands.length === 0 ? (
            <div className="p-4 text-center text-[#666]">
              No matching commands found. Try 'about', 'skills', 'experience', or 'secret'.
            </div>
          ) : (
            filteredCommands.map((cmd, idx) => (
              <button
                key={cmd.id}
                id={`cmd-item-${cmd.id}`}
                onClick={() => {
                  playTechClick(900, 0.03);
                  cmd.action();
                }}
                onMouseEnter={() => setSelectedIndex(idx)}
                className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all cursor-pointer ${
                  idx === selectedIndex
                    ? 'bg-[#00FFC2]/10 border border-[#00FFC2]/40 text-[#00FFC2]'
                    : 'text-[#888] hover:bg-[#111] border border-transparent'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {cmd.icon}
                  <span className="truncate">{cmd.label}</span>
                </div>
                <span className="text-[9px] px-1.5 py-0.2 rounded bg-[#050505] text-[#666] border border-[#1A1A1A]">
                  {cmd.category}
                </span>
              </button>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 border-t border-[#1A1A1A] bg-[#050505] flex items-center justify-between text-[10px] font-mono text-[#666]">
          <span>Navigate: ↑ ↓ | Execute: ↵ Enter</span>
          <span className="text-[#00FFC2]">JANANI PRIYA RAVIKUMAR // KERNEL</span>
        </div>
      </div>
    </div>
  );
};
