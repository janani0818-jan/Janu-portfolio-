import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2, Building2, ArrowRight, ShieldCheck, Mail } from 'lucide-react';
import { EXPERIENCES, PERSONAL_INFO } from '../data/portfolioData';
import { GeometricPanel } from './GeometricPanel';
import { playTechClick } from '../utils/audio';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience-section" className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1A1A1A] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#00FFC2] text-xs font-mono">
            <span className="w-1 h-1 bg-[#00FFC2]"></span>
            <span>PROFESSIONAL TENURE // GEOMETRIC EXPERIENCE PANELS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-mono text-white tracking-tight">
            Engineering Experience
          </h2>
          <p className="text-xs sm:text-sm text-[#888] max-w-2xl">
            Verified full-stack and web development internship experience delivering production software solutions at Amdox Technologies.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            id="experience-direct-email-btn"
            href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('Engineering Tenure & Roles Inquiry | Janani Priya Ravikumar')}`}
            onClick={() => playTechClick(1100, 0.03)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-[#050505] hover:bg-[#111] text-[#00FFC2] border border-[#00FFC2]/40 hover:border-[#00FFC2] text-xs font-mono transition-all cursor-pointer shadow-[0_0_10px_rgba(0,255,194,0.1)]"
            title={`Direct Email: ${PERSONAL_INFO.email}`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>EMAIL ABOUT ROLES</span>
          </a>
        </div>
      </div>

      {/* Experience Timeline */}
      <div className="space-y-6">
        {EXPERIENCES.map((exp) => (
          <GeometricPanel
            key={exp.id}
            id={`exp-card-${exp.id}`}
            insetOffset={8}
            tag="EXP.VERIFIED"
            className="p-6 sm:p-8 space-y-6 shadow-2xl"
          >
            {/* Top Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1A1A1A] pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg sm:text-xl font-bold font-mono text-white">{exp.role}</h3>
                  <span className="px-2 py-0.5 rounded-none bg-[#00FFC2]/10 text-[#00FFC2] border border-[#00FFC2]/30 text-[10px] font-mono font-bold">
                    {exp.type}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#888] mt-1">
                  <Building2 className="w-3.5 h-3.5 text-[#00FFC2]" />
                  <span className="font-semibold text-white">{exp.organization}</span>
                  <span className="text-[#666]">•</span>
                  <span className="text-[#888] flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#666]" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-400 bg-[#050505] px-3 py-1.5 rounded-none border border-[#1A1A1A]">
                <Calendar className="w-3.5 h-3.5" />
                <span>{exp.period}</span>
              </div>
            </div>

            {/* Summary */}
            <p className="text-sm text-[#888] leading-relaxed font-sans">
              {exp.summary}
            </p>

            {/* Verified Deliverables */}
            <div className="space-y-3">
              <div className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#00FFC2]"></span>
                <span>VERIFIED INTERNSHIP DELIVERABLES & IMPACT:</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {exp.verifiedDeliverables.map((deliv, idx) => (
                  <GeometricPanel
                    key={idx}
                    insetOffset={4}
                    showCornerMarks={true}
                    tag={`DELIV.0${idx + 1}`}
                    className="p-4 space-y-2 flex flex-col justify-between bg-[#050505] border-[#1A1A1A]"
                  >
                    <div className="space-y-1">
                      <div className="text-xs font-mono font-bold text-[#00FFC2] flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#00FFC2] shrink-0" />
                        <span>{deliv.title}</span>
                      </div>
                      <p className="text-xs text-[#888] leading-snug font-sans">{deliv.description}</p>
                    </div>
                    <div className="pt-2 border-t border-[#1A1A1A] text-[11px] font-mono text-emerald-400">
                      Impact: {deliv.impact}
                    </div>
                  </GeometricPanel>
                ))}
              </div>
            </div>

            {/* Stack Tags */}
            <div className="pt-2 border-t border-[#1A1A1A] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="text-[#666]">TECHNOLOGY STACK:</span>
              <div className="flex flex-wrap gap-1.5">
                {exp.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-none bg-[#050505] text-[#888] border border-[#1A1A1A] text-[11px]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </GeometricPanel>
        ))}
      </div>
    </section>
  );
};
