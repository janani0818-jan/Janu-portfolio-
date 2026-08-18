import React, { useState } from 'react';
import { 
  X, 
  Layers, 
  Cpu, 
  Database, 
  Terminal, 
  ExternalLink, 
  Github, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight,
  TrendingUp,
  BrainCircuit,
  Lock,
  Mail
} from 'lucide-react';
import { ProjectData } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import { playTechClick } from '../utils/audio';

interface ArchitectureModalProps {
  project: ProjectData | null;
  onClose: () => void;
  onOpenJarvis?: () => void;
  onOpenNeuromorphic?: () => void;
}

export const ArchitectureModal: React.FC<ArchitectureModalProps> = ({
  project,
  onClose,
  onOpenJarvis,
  onOpenNeuromorphic
}) => {
  const [activeTab, setActiveTab] = useState<'architecture' | 'implementation' | 'results' | 'learnings'>('architecture');

  if (!project) return null;

  return (
    <div 
      id="architecture-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/85 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="bg-[#080808] border border-[#1A1A1A] rounded-none max-w-4xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto my-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Inset Corner Accent Marks */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#00FFC2]" />
        <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#00FFC2]" />
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#00FFC2]" />
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#00FFC2]" />

        {/* Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#00FFC2]/5 rounded-none blur-3xl pointer-events-none" />

        {/* Modal Top Header */}
        <div className="flex items-start justify-between border-b border-[#1A1A1A] pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-mono px-2 py-0.5 border border-[#00FFC2]/40 bg-[#00FFC2]/10 text-[#00FFC2] font-bold rounded-none">
                [{project.status}]
              </span>
              <span className="text-xs font-mono text-[#666] uppercase">
                {project.category}
              </span>
              {project.organization && (
                <span className="text-xs font-mono text-[#888]">
                  • {project.organization}
                </span>
              )}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-mono text-white">
              {project.name}
            </h2>
            <p className="text-xs font-mono text-[#00FFC2]">
              {project.tagline}
            </p>
          </div>

          <button
            id="close-modal-btn"
            onClick={() => {
              playTechClick();
              onClose();
            }}
            className="p-2 rounded-none bg-[#050505] hover:bg-[#111] border border-[#1A1A1A] hover:border-[#00FFC2] text-[#888] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 border-b border-[#1A1A1A] pb-2 font-mono text-xs">
          {[
            { id: 'architecture', label: 'SYSTEM ARCHITECTURE' },
            { id: 'implementation', label: 'IMPLEMENTATION & PIPELINE' },
            { id: 'results', label: 'VERIFIED METRICS' },
            { id: 'learnings', label: 'ENGINEERING LEARNINGS' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                playTechClick();
                setActiveTab(tab.id as any);
              }}
              className={`px-3 py-1.5 rounded-none transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#00FFC2] text-black font-bold'
                  : 'bg-[#050505] text-[#888] hover:text-[#E0E0E0] border border-[#1A1A1A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Architecture */}
        {activeTab === 'architecture' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#050505] p-4 rounded-none border border-[#1A1A1A] space-y-2">
                <div className="text-xs font-mono font-bold text-[#00FFC2]">PROBLEM DEFINITION</div>
                <p className="text-xs text-[#888] font-sans leading-relaxed">{project.problem}</p>
              </div>

              <div className="bg-[#050505] p-4 rounded-none border border-[#1A1A1A] space-y-2">
                <div className="text-xs font-mono font-bold text-[#00FFC2]">ENGINEERING APPROACH</div>
                <p className="text-xs text-[#888] font-sans leading-relaxed">{project.approach}</p>
              </div>
            </div>

            {/* Architectural Dataflow & Nodes */}
            {project.architecture && (
              <div className="bg-[#050505] p-5 rounded-none border border-[#1A1A1A] space-y-4">
                <div className="text-xs font-mono font-bold text-white flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#00FFC2]" />
                  <span>ARCHITECTURE BLUEPRINT & TOPOLOGY</span>
                </div>

                <div className="text-xs font-mono text-[#888] bg-[#080808] p-3 rounded-none border border-[#1A1A1A]">
                  {project.architecture.summary}
                </div>

                {project.architecture.nodes && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 font-mono text-xs">
                    {project.architecture.nodes.map((node) => (
                      <div key={node.id} className="bg-[#080808] p-3 rounded-none border border-[#1A1A1A] space-y-1">
                        <div className="text-[#00FFC2] text-[10px] font-bold">[{node.category.toUpperCase()}]</div>
                        <div className="text-white font-bold">{node.label}</div>
                        <div className="text-[#888] text-[11px] font-sans leading-snug">{node.description}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Implementation */}
        {activeTab === 'implementation' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            <div className="bg-[#050505] p-5 rounded-none border border-[#1A1A1A] space-y-3">
              <div className="text-xs font-mono font-bold text-white flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#00FFC2]" />
                <span>KEY IMPLEMENTATION STAGES & DETAILS</span>
              </div>
              <ul className="space-y-2 font-mono text-xs">
                {project.implementationDetails.map((detail, i) => (
                  <li key={i} className="flex items-start gap-2 text-[#888]">
                    <CheckCircle2 className="w-4 h-4 text-[#00FFC2] shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2 font-mono text-xs">
              <div className="text-[10px] text-[#666] uppercase">FULL TECHNOLOGY REPERTOIRE:</div>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-none bg-[#050505] text-[#888] border border-[#1A1A1A] text-xs">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Results */}
        {activeTab === 'results' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            {project.results && project.results.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.results.map((result, idx) => (
                  <div key={idx} className="bg-[#050505] p-4 rounded-none border border-[#1A1A1A] space-y-1">
                    <div className="text-[10px] font-mono text-[#00FFC2]">VERIFIED OUTCOME // 0{idx + 1}</div>
                    <div className="text-sm font-bold font-mono text-white">{result}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-[#050505] p-4 rounded-none border border-[#1A1A1A] text-xs font-mono text-[#888]">
                Outcomes tracked actively in laboratory development ledger.
              </div>
            )}

            <div className="bg-[#050505] p-4 rounded-none border border-[#1A1A1A] space-y-2">
              <div className="text-xs font-mono font-bold text-white">SYSTEM SOLUTION OVERVIEW</div>
              <p className="text-xs text-[#888] font-sans leading-relaxed">{project.solution}</p>
            </div>
          </div>
        )}

        {/* Tab 4: Learnings */}
        {activeTab === 'learnings' && (
          <div className="space-y-4 animate-in fade-in duration-150">
            <div className="bg-[#050505] p-5 rounded-none border border-[#1A1A1A] space-y-3">
              <div className="text-xs font-mono font-bold text-white">ENGINEERING TAKEAWAYS & TRADEOFFS</div>
              <ul className="space-y-2 font-mono text-xs">
                {project.learnings.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[#888]">
                    <span className="text-[#00FFC2] font-bold">»</span>
                    <span className="font-sans leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="pt-4 border-t border-[#1A1A1A] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-none bg-[#050505] hover:bg-[#111] border border-[#1A1A1A] hover:border-[#00FFC2]/50 text-white font-mono text-xs flex items-center gap-1.5 transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub Repository</span>
              </a>
            )}
            <a
              id="spec-inquiry-email-btn"
              href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(`Technical Inquiry Regarding [${project.name}] | Janani Priya Ravikumar`)}`}
              onClick={() => playTechClick(1100, 0.03)}
              className="px-4 py-2 rounded-none bg-[#050505] hover:bg-[#111] border border-[#00FFC2]/50 hover:border-[#00FFC2] text-[#00FFC2] font-mono text-xs flex items-center gap-1.5 transition-colors shadow-[0_0_10px_rgba(0,255,194,0.1)]"
              title={`Direct Email: ${PERSONAL_INFO.email}`}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>EMAIL INQUIRY ON THIS SYSTEM</span>
            </a>
          </div>

          <button
            onClick={() => {
              playTechClick();
              onClose();
            }}
            className="px-4 py-2 rounded-none bg-[#00FFC2] hover:bg-[#00e6af] text-black font-mono font-bold text-xs cursor-pointer"
          >
            Close Specification
          </button>
        </div>
      </div>
    </div>
  );
};
