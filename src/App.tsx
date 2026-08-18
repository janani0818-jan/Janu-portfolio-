import React, { useState, useEffect, useRef } from 'react';
import { LabZone, ViewMode } from './types';
import { PERSONAL_INFO } from './data/portfolioData';
import { isSoundEnabled, setSoundEnabled, playTechClick } from './utils/audio';

// Components
import { SystemBoot } from './components/SystemBoot';
import { Header } from './components/Header';
import { LabCanvas3D } from './components/3d/LabCanvas3D';
import { HeroSection } from './components/HeroSection';
import { RecruiterQuickView } from './components/RecruiterQuickView';
import { ProjectsSection } from './components/ProjectsSection';
import { JarvisSection } from './components/JarvisSection';
import { NeuromorphicLab } from './components/NeuromorphicLab';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsMatrix } from './components/SkillsMatrix';
import { LanguagesSection } from './components/LanguagesSection';
import { CertificationsSection } from './components/CertificationsSection';
import { SecurityResearchSection } from './components/SecurityResearchSection';
import { ContactSection } from './components/ContactSection';
import { CommandPalette } from './components/CommandPalette';
import { SecretLayerModal } from './components/SecretLayerModal';
import { SystemDiagnosticsModal } from './components/SystemDiagnosticsModal';
import { ResumeModal } from './components/ResumeModal';
import { Custom404 } from './components/Custom404';

// Icons
import { Github, Linkedin, Mail, Key, Terminal, ArrowUp, Cpu } from 'lucide-react';

export default function App() {
  const [bootCompleted, setBootCompleted] = useState<boolean>(() => {
    return sessionStorage.getItem('lab_boot_done') === 'true';
  });
  const [activeZone, setActiveZone] = useState<LabZone>('core');
  const [viewMode, setViewMode] = useState<ViewMode>('engineer');
  const [soundActive, setSoundActive] = useState<boolean>(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);
  const [isSecretOpen, setIsSecretOpen] = useState<boolean>(false);
  const [isDiagnosticsOpen, setIsDiagnosticsOpen] = useState<boolean>(false);
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [show404, setShow404] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  // Section refs for smooth scrolling
  const sectionRefs: Record<LabZone, React.RefObject<HTMLDivElement | null>> = {
    core: useRef<HTMLDivElement>(null),
    projects: useRef<HTMLDivElement>(null),
    jarvis: useRef<HTMLDivElement>(null),
    neuromorphic: useRef<HTMLDivElement>(null),
    experience: useRef<HTMLDivElement>(null),
    skills: useRef<HTMLDivElement>(null),
    languages: useRef<HTMLDivElement>(null),
    certifications: useRef<HTMLDivElement>(null),
    security: useRef<HTMLDivElement>(null),
    contact: useRef<HTMLDivElement>(null),
    engineering: useRef<HTMLDivElement>(null),
    'ai-systems': useRef<HTMLDivElement>(null)
  };

  // Check system prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setReducedMotion(true);
    }
  }, []);

  // Global Keyboard listener for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleBootComplete = () => {
    sessionStorage.setItem('lab_boot_done', 'true');
    setBootCompleted(true);
  };

  const handleSelectZone = (zone: LabZone) => {
    setActiveZone(zone);
    setShow404(false);

    // Map special aliases
    const targetKey = zone === 'engineering' ? 'experience' : zone === 'ai-systems' ? 'jarvis' : zone;
    const targetRef = sectionRefs[targetKey as LabZone];
    if (targetRef && targetRef.current) {
      targetRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleSound = () => {
    const nextState = !soundActive;
    setSoundActive(nextState);
    setSoundEnabled(nextState);
    if (nextState) {
      playTechClick(1000, 0.05);
    }
  };

  const handleToggleViewMode = () => {
    setViewMode(prev => prev === 'engineer' ? 'recruiter' : 'engineer');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#E0E0E0] font-sans selection:bg-[#00FFC2] selection:text-black geometric-grid-bg relative overflow-x-hidden">
      {/* Background radial gradient glow overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#00FFC2]/5 pointer-events-none -z-10" />

      {/* System Boot Initialization */}
      {!bootCompleted && (
        <SystemBoot onComplete={handleBootComplete} />
      )}

      {/* Main HUD Header */}
      <Header
        activeZone={activeZone}
        onSelectZone={handleSelectZone}
        viewMode={viewMode}
        onToggleViewMode={handleToggleViewMode}
        soundActive={soundActive}
        onToggleSound={handleToggleSound}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onOpenDiagnostics={() => setIsDiagnosticsOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* 404 Rescue Mode */}
      {show404 ? (
        <Custom404 onReturnToLab={() => handleSelectZone('core')} />
      ) : (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-12">
          {/* Recruiter Quick Mode Banner */}
          {viewMode === 'recruiter' && (
            <div className="animate-in fade-in slide-in-from-top-4 duration-300">
              <RecruiterQuickView onOpenResume={() => setIsResumeOpen(true)} />
            </div>
          )}

          {/* Hero Section: Identity & Direct Actions */}
          <div ref={sectionRefs.core}>
            <HeroSection 
              onNavigate={handleSelectZone} 
              onOpenResume={() => setIsResumeOpen(true)}
            />
          </div>

          {/* 3D Interactive Digital Engineering Lab Canvas */}
          <section id="lab-canvas-container" className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono text-[#888]">
              <span className="flex items-center gap-1.5 text-[#00FFC2]">
                <Cpu className="w-4 h-4" />
                INTERACTIVE 3D COMPUTATIONAL CORE & TOPOLOGY
              </span>
              <span className="hidden sm:inline text-[#666]">
                DRAG OR HOVER TO ROTATE // CLICK NODE TO FOCUS
              </span>
            </div>

            <LabCanvas3D
              activeZone={activeZone}
              onSelectZone={handleSelectZone}
              reducedMotion={reducedMotion}
            />
          </section>

          {/* Verified Projects Section */}
          <div ref={sectionRefs.projects}>
            <ProjectsSection
              onOpenJarvis={() => handleSelectZone('jarvis')}
              onOpenNeuromorphic={() => handleSelectZone('neuromorphic')}
            />
          </div>

          {/* Flagship J.A.R.V.I.S Intelligent Computing Section */}
          <div ref={sectionRefs.jarvis}>
            <JarvisSection />
          </div>

          {/* Neuromorphic Computing Research Lab & LIF Simulator */}
          <div ref={sectionRefs.neuromorphic}>
            <NeuromorphicLab />
          </div>

          {/* Amdox Technologies Verified Internship Experience */}
          <div ref={sectionRefs.experience}>
            <ExperienceSection />
          </div>

          {/* Categorized Skills Matrix */}
          <div ref={sectionRefs.skills}>
            <SkillsMatrix />
          </div>

          {/* Languages & Multilingual Proficiency Section */}
          <div ref={sectionRefs.languages}>
            <LanguagesSection />
          </div>

          {/* Verified Certifications & Job Simulations */}
          <div ref={sectionRefs.certifications}>
            <CertificationsSection />
          </div>

          {/* Security & Defensive Architecture */}
          <div ref={sectionRefs.security}>
            <SecurityResearchSection />
          </div>

          {/* Direct Communication & Contact */}
          <div ref={sectionRefs.contact}>
            <ContactSection />
          </div>
        </main>
      )}

      {/* Global Geometric Balance Footer & Telemetry Bar */}
      <footer className="border-t border-[#1A1A1A] bg-[#050505] mt-16 py-6 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-[#666]">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span>LOC: 11.2720° N, 77.5925° E</span>
            <span>TEMP: 302.15 K</span>
            <span>BUILD: V2.4.0-STABLE</span>
            <span className="text-[#00FFC2] font-bold">ALL METRICS VERIFIED</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              id="footer-email-link"
              href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('Engineering & Collaboration Inquiry | Janani Priya Ravikumar')}`}
              onClick={() => playTechClick(1100, 0.03)}
              className="text-[#00FFC2] hover:underline flex items-center gap-1 font-semibold"
              title={`Direct Email: ${PERSONAL_INFO.email}`}
            >
              <Mail className="w-3 h-3" />
              <span>{PERSONAL_INFO.email}</span>
            </a>
            <a
              id="footer-gh-link"
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#888] hover:text-[#00FFC2] transition-colors"
            >
              GitHub
            </a>
            <a
              id="footer-li-link"
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#888] hover:text-[#00FFC2] transition-colors"
            >
              LinkedIn
            </a>
            <button
              id="footer-secret-trigger-btn"
              onClick={() => {
                playTechClick();
                setIsSecretOpen(true);
              }}
              className="flex items-center gap-1 text-[#666] hover:text-yellow-400 transition-colors cursor-pointer"
              title="Access Secret Layer 02"
            >
              <Key className="w-3.5 h-3.5" />
              <span>Layer 02</span>
            </button>
            <button
              id="footer-404-test-btn"
              onClick={() => setShow404(true)}
              className="text-[#555] hover:text-[#888] transition-colors cursor-pointer"
              title="Preview 404 error experience"
            >
              404
            </button>
            <div className="flex items-center gap-2 pl-2 border-l border-[#1A1A1A]">
              <span className="text-[#888]">COMMAND</span>
              <button
                onClick={() => setIsCommandPaletteOpen(true)}
                className="px-2 py-0.5 bg-[#1A1A1A] text-[#00FFC2] rounded border border-[#333] hover:border-[#00FFC2]/40 transition-colors cursor-pointer font-bold"
              >
                CTRL + K
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Global Modals */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectZone={handleSelectZone}
        onToggleViewMode={handleToggleViewMode}
        onOpenSecret={() => setIsSecretOpen(true)}
        onOpenDiagnostics={() => setIsDiagnosticsOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      <SecretLayerModal
        isOpen={isSecretOpen}
        onClose={() => setIsSecretOpen(false)}
      />

      <SystemDiagnosticsModal
        isOpen={isDiagnosticsOpen}
        onClose={() => setIsDiagnosticsOpen(false)}
      />
    </div>
  );
}
