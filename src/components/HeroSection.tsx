import React from 'react';
import { 
  Terminal, 
  Cpu, 
  Activity, 
  MapPin, 
  Github, 
  Linkedin, 
  Mail, 
  ArrowRight, 
  Sparkles, 
  CheckCircle,
  FileCode,
  ShieldAlert,
  FileText
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { LabZone } from '../types';
import { playTechClick } from '../utils/audio';

interface HeroSectionProps {
  onNavigate: (zone: LabZone) => void;
  onOpenResume?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate, onOpenResume }) => {
  return (
    <section id="hero-section" className="relative space-y-6 pt-2">
      {/* Geometric SVG Technical Blueprint Background Overlay */}
      <div className="absolute inset-0 overflow-hidden flex items-center justify-center opacity-15 pointer-events-none -z-10">
        <svg width="650" height="650" viewBox="0 0 100 100" className="text-[#00FFC2]">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.1" strokeDasharray="1 2"/>
          <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="0.2"/>
          <path d="M50 5 L50 95 M5 50 L95 50" stroke="currentColor" strokeWidth="0.05"/>
          <rect x="25" y="25" width="50" height="50" fill="none" stroke="currentColor" strokeWidth="0.1" transform="rotate(45 50 50)"/>
        </svg>
      </div>

      {/* Top Telemetry & Status Badges */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2">
          <div className="inline-block px-3 py-1 border border-[#00FFC2] bg-[#00FFC2]/10 text-[#00FFC2] text-[10px] font-mono uppercase tracking-[0.25em]">
            JARVIS Core Active
          </div>
          <span className="text-[#666] hidden sm:inline">•</span>
          <span className="text-[#888] hidden sm:inline">LOC: 11.2720° N, 77.5925° E (ERODE, INDIA)</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono px-2.5 py-1 rounded-none bg-[#080808] text-emerald-400 border border-[#1A1A1A] flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-[#00FFC2] animate-pulse"></span>
            SYSTEM ONLINE // ACADEMIC & SECURITY VERIFIED
          </span>
        </div>
      </div>

      {/* Main Hero Header Card */}
      <div className="relative bg-[#080808] border border-[#1A1A1A] rounded-none p-6 sm:p-10 space-y-6 shadow-2xl overflow-hidden">
        {/* Inset highlight border */}
        <div className="absolute inset-1 border border-[#00FFC2]/20 pointer-events-none" />
        
        {/* 4 Corner Accent Marks */}
        <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#00FFC2]" />
        <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#00FFC2]" />
        <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-[#00FFC2]" />
        <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-[#00FFC2]" />

        {/* Subtle accent corner glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#00FFC2]/5 blur-3xl pointer-events-none" />

        <div className="space-y-3 max-w-3xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#050505] border border-[#222] text-xs font-mono text-[#888]">
            <span className="w-2 h-2 bg-[#00FFC2]"></span>
            <span>COMPUTER SCIENCE & ENGINEERING // FULL-STACK & AI SYSTEMS</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-mono text-white tracking-tight uppercase">
            {PERSONAL_INFO.name}
          </h1>

          <p className="text-base sm:text-xl font-mono text-[#00FFC2] font-semibold">
            {PERSONAL_INFO.tagline} | Ethical Hacking & Bug Bounty
          </p>

          <p className="text-sm sm:text-base text-[#888] leading-relaxed font-sans pt-1">
            {PERSONAL_INFO.positioningStatement}
          </p>
        </div>

        {/* Narrative Flow Matrix / 01, 02, 03 Geometric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 relative z-10">
          <button
            id="hero-jump-engineering"
            onClick={() => {
              playTechClick();
              onNavigate('projects');
            }}
            className="p-5 bg-[#050505] border border-[#1A1A1A] hover:border-[#00FFC2] rounded-none text-left transition-all group cursor-pointer"
          >
            <div className="text-[#00FFC2] mb-2 font-mono text-xs">01 // BUILD SYSTEMS</div>
            <div className="text-sm font-bold font-mono text-white group-hover:text-[#00FFC2] transition-colors">
              Full-Stack & Docker
            </div>
            <p className="text-xs text-[#666] mt-1 font-sans">
              Distributed architectures, clean REST endpoints, Docker containerization, secure SQL.
            </p>
          </button>

          <button
            id="hero-jump-ai-systems"
            onClick={() => {
              playTechClick();
              onNavigate('jarvis');
            }}
            className="p-5 bg-[#050505] border border-[#1A1A1A] hover:border-[#00FFC2] rounded-none text-left transition-all group cursor-pointer"
          >
            <div className="text-[#00FFC2] mb-2 font-mono text-xs">02 // BUILD INTELLIGENCE</div>
            <div className="text-sm font-bold font-mono text-white group-hover:text-[#00FFC2] transition-colors">
              J.A.R.V.I.S & RAG
            </div>
            <p className="text-xs text-[#666] mt-1 font-sans">
              Autonomous reasoning loops, document RAG, tool calling, NLP speech pipelines.
            </p>
          </button>

          <button
            id="hero-jump-neuromorphic"
            onClick={() => {
              playTechClick();
              onNavigate('security');
            }}
            className="p-5 bg-[#050505] border border-[#1A1A1A] hover:border-[#00FFC2] rounded-none text-left transition-all group cursor-pointer"
          >
            <div className="text-rose-400 mb-2 font-mono text-xs">03 // DEFENSIVE SECURITY</div>
            <div className="text-sm font-bold font-mono text-white group-hover:text-rose-400 transition-colors">
              Ethical Hacking & Bug Bounty
            </div>
            <p className="text-xs text-[#666] mt-1 font-sans">
              OWASP Top 10 auditing, web penetration testing, reconnaissance, and responsible research.
            </p>
          </button>
        </div>

        {/* Action Buttons & Verified Channels */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#1A1A1A] relative z-10">
          <div className="flex flex-wrap items-center gap-3">
            <button
              id="hero-view-projects-btn"
              onClick={() => {
                playTechClick(850, 0.04);
                onNavigate('projects');
              }}
              className="px-5 py-2.5 rounded-none bg-[#00FFC2] hover:bg-[#00e6af] text-black font-mono font-bold text-xs flex items-center gap-2 transition-all shadow-lg shadow-[#00FFC2]/20 cursor-pointer"
            >
              <span>EXPLORE VERIFIED SYSTEMS</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {onOpenResume && (
              <button
                id="hero-open-resume-btn"
                onClick={() => {
                  playTechClick(1000, 0.04);
                  onOpenResume();
                }}
                className="px-4 py-2.5 rounded-none bg-[#00FFC2]/15 hover:bg-[#00FFC2]/25 text-[#00FFC2] border border-[#00FFC2]/60 hover:border-[#00FFC2] font-mono text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-[0_0_12px_rgba(0,255,194,0.2)]"
              >
                <FileText className="w-3.5 h-3.5 text-[#00FFC2]" />
                <span>VIEW RESUME (PDF)</span>
              </button>
            )}

            <button
              id="hero-open-jarvis-btn"
              onClick={() => {
                playTechClick(900, 0.04);
                onNavigate('jarvis');
              }}
              className="px-4 py-2.5 rounded-none bg-[#080808] hover:bg-[#111] text-[#E0E0E0] border border-[#1A1A1A] hover:border-[#00FFC2]/40 font-mono text-xs flex items-center gap-2 transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#00FFC2]" />
              <span>LAUNCH J.A.R.V.I.S CORE</span>
            </button>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs">
            <a
              id="hero-gh-link"
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-none bg-[#050505] hover:bg-[#111] border border-[#1A1A1A] hover:border-[#00FFC2]/50 text-[#888] hover:text-[#00FFC2] transition-colors"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              id="hero-li-link"
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-none bg-[#050505] hover:bg-[#111] border border-[#1A1A1A] hover:border-[#00FFC2]/50 text-[#888] hover:text-[#00FFC2] transition-colors"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              id="hero-mail-link"
              href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('Engineering & Collaboration Inquiry | Janani Priya Ravikumar')}`}
              onClick={() => playTechClick(1100, 0.03)}
              className="p-2.5 rounded-none bg-[#050505] hover:bg-[#111] border border-[#1A1A1A] hover:border-[#00FFC2] text-[#888] hover:text-[#00FFC2] transition-colors"
              title={`Send Direct Email to ${PERSONAL_INFO.email}`}
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
