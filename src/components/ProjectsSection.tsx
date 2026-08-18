import React, { useState } from 'react';
import { 
  Layers, 
  ExternalLink, 
  Sparkles, 
  Activity, 
  Terminal, 
  ChevronRight, 
  ShieldCheck, 
  ArrowRight, 
  Database, 
  Cpu,
  Mail
} from 'lucide-react';
import { PROJECTS, PERSONAL_INFO } from '../data/portfolioData';
import { ProjectData } from '../types';
import { ArchitectureModal } from './ArchitectureModal';
import { GeometricPanel } from './GeometricPanel';
import { playTechClick } from '../utils/audio';

interface ProjectsSectionProps {
  onOpenJarvis: () => void;
  onOpenNeuromorphic: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onOpenJarvis,
  onOpenNeuromorphic
}) => {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'IMPLEMENTED':
        return (
          <span className="text-[9px] font-mono px-2 py-0.5 border border-[#00FFC2]/40 bg-[#00FFC2]/10 text-[#00FFC2] flex items-center gap-1 font-bold rounded-none">
            [VERIFIED]
          </span>
        );
      case 'IN DEVELOPMENT':
        return (
          <span className="text-[9px] font-mono px-2 py-0.5 border border-sky-500/40 bg-sky-500/10 text-sky-400 flex items-center gap-1 font-bold rounded-none">
            [ACTIVE]
          </span>
        );
      case 'RESEARCH':
      case 'EXPLORATION':
        return (
          <span className="text-[9px] font-mono px-2 py-0.5 border border-orange-500/40 bg-orange-500/10 text-orange-400 flex items-center gap-1 font-bold rounded-none">
            [R&D]
          </span>
        );
      default:
        return (
          <span className="text-[9px] font-mono px-2 py-0.5 border border-[#1A1A1A] bg-[#050505] text-[#888] flex items-center gap-1 font-bold rounded-none">
            [{status}]
          </span>
        );
    }
  };

  return (
    <section id="projects-section" className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1A1A1A] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#00FFC2] text-xs font-mono">
            <span className="w-1 h-1 bg-[#00FFC2]"></span>
            <span>VERIFIED SYSTEMS MATRIX // GEOMETRIC PANELS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-mono text-white tracking-tight">
            Flagship Engineering Systems
          </h2>
          <p className="text-xs sm:text-sm text-[#888] max-w-2xl">
            Each system is housed in an interactive geometric panel featuring sharp 90° corners, inset highlight frames, and real-time cursor stroke illumination.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            id="projects-direct-email-btn"
            href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('Project Architecture & Codebase Inquiry | Janani Priya Ravikumar')}`}
            onClick={() => playTechClick(1100, 0.03)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-[#050505] hover:bg-[#111] text-[#00FFC2] border border-[#00FFC2]/40 hover:border-[#00FFC2] text-xs font-mono transition-all cursor-pointer shadow-[0_0_10px_rgba(0,255,194,0.1)]"
            title={`Direct Email: ${PERSONAL_INFO.email}`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>EMAIL ABOUT PROJECTS</span>
          </a>
          <span className="text-xs font-mono px-3 py-1.5 rounded-none bg-[#080808] text-[#888] border border-[#1A1A1A]">
            SHOWING {PROJECTS.length} VERIFIED SYSTEMS
          </span>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((project) => (
          <GeometricPanel
            key={project.id}
            id={`project-card-${project.id}`}
            insetOffset={6}
            tag={project.category.replace(/[^a-zA-Z]/g, '').slice(0, 7).toUpperCase()}
            className="p-6 shadow-2xl"
          >
            {/* Top Bar */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono text-[#666] tracking-wider uppercase">
                  {project.category}
                </span>
                {getStatusBadge(project.status)}
              </div>

              {/* Title & Tagline */}
              <div>
                <h3 className="font-mono text-lg font-bold text-white group-hover:text-[#00FFC2] transition-colors leading-snug">
                  {project.name}
                </h3>
                <p className="text-xs font-mono text-[#00FFC2] font-semibold mt-1">
                  {project.tagline}
                </p>
              </div>

              {/* Summary / Approach Description */}
              <p className="text-xs text-[#888] leading-relaxed font-sans line-clamp-3">
                {project.solution || project.approach}
              </p>

              {/* Architecture Blueprint Snapshot */}
              {project.architecture && (
                <div className="bg-[#050505] p-3 rounded-none border border-[#1A1A1A] space-y-1.5 font-mono text-[11px]">
                  <div className="text-[10px] text-[#666] uppercase flex items-center gap-1">
                    <Cpu className="w-3 h-3 text-[#00FFC2]" />
                    Architecture Summary:
                  </div>
                  <div className="text-[#E0E0E0] truncate font-medium">
                    {project.architecture.summary}
                  </div>
                </div>
              )}

              {/* Verified Impact / Results */}
              {project.results && project.results.length > 0 && (
                <div className="space-y-1">
                  <div className="text-[10px] font-mono text-[#666] uppercase">Key Verified Result:</div>
                  <div className="text-xs font-mono text-emerald-400 bg-emerald-950/20 border border-emerald-500/20 px-2.5 py-1 rounded-none line-clamp-2">
                    {project.results[0]}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 mt-4 border-t border-[#1A1A1A] flex items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1">
                {project.technologies.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded-none bg-[#050505] text-[#888] border border-[#1A1A1A] text-[10px] font-mono"
                  >
                    {t}
                  </span>
                ))}
                {project.technologies.length > 3 && (
                  <span className="text-[10px] font-mono text-[#666] self-center">
                    +{project.technologies.length - 3}
                  </span>
                )}
              </div>

              <button
                id={`btn-open-modal-${project.id}`}
                onClick={() => {
                  playTechClick(900, 0.03);
                  setSelectedProject(project);
                }}
                className="px-3 py-1.5 rounded-none bg-[#050505] hover:bg-[#00FFC2] text-[#888] hover:text-black border border-[#1A1A1A] hover:border-[#00FFC2] font-mono text-xs flex items-center gap-1 transition-all shrink-0 cursor-pointer font-bold"
              >
                <span>SPEC</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </GeometricPanel>
        ))}
      </div>

      {/* Architecture Modal */}
      <ArchitectureModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenJarvis={onOpenJarvis}
        onOpenNeuromorphic={onOpenNeuromorphic}
      />
    </section>
  );
};
