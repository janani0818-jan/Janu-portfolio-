import React from 'react';
import { 
  Briefcase, 
  Award, 
  GraduationCap, 
  ExternalLink, 
  Mail, 
  FileText, 
  CheckCircle2, 
  Github, 
  Linkedin,
  MapPin,
  ShieldCheck
} from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCES, CERTIFICATIONS, SKILL_CATEGORIES } from '../data/portfolioData';
import { playTechClick } from '../utils/audio';

interface RecruiterQuickViewProps {
  onOpenResume?: () => void;
}

export const RecruiterQuickView: React.FC<RecruiterQuickViewProps> = ({ onOpenResume }) => {
  return (
    <section 
      id="recruiter-quick-view"
      className="bg-[#080808] border-2 border-[#00FFC2]/40 rounded-none p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden"
    >
      {/* 90-Degree Inset Highlight Frame */}
      <div className="absolute inset-1 border border-[#00FFC2]/20 pointer-events-none" />

      {/* 4 Corner Accent Brackets */}
      <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#00FFC2]" />
      <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#00FFC2]" />
      <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-[#00FFC2]" />
      <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-[#00FFC2]" />

      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1A1A1A] pb-4 relative z-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#00FFC2]"></span>
            <span className="text-xs font-mono text-[#00FFC2] uppercase tracking-wider font-bold">
              [RECRUITER 60-SECOND EXECUTIVE TELEMETRY]
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold font-mono text-white mt-1">
            Candidate Profile Summary
          </h2>
        </div>

        <div className="flex items-center gap-3">
          {onOpenResume && (
            <button
              id="recruiter-resume-cta"
              onClick={() => {
                playTechClick(1000, 0.04);
                onOpenResume();
              }}
              className="px-4 py-2 rounded-none bg-[#00FFC2]/15 hover:bg-[#00FFC2]/25 text-[#00FFC2] border border-[#00FFC2]/60 hover:border-[#00FFC2] font-mono font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-[0_0_10px_rgba(0,255,194,0.15)]"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>VIEW RESUME (PDF)</span>
            </button>
          )}

          <a
            id="recruiter-email-cta"
            href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('Software Engineering Opportunity | Janani Priya Ravikumar')}`}
            onClick={() => playTechClick(1100, 0.03)}
            className="px-4 py-2 rounded-none bg-[#00FFC2] hover:bg-[#00e6af] text-black font-mono font-bold text-xs flex items-center gap-1.5 transition-all shadow-lg shadow-[#00FFC2]/20 cursor-pointer"
            title={`Direct Email: ${PERSONAL_INFO.email}`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>EMAIL CANDIDATE ({PERSONAL_INFO.email})</span>
          </a>
        </div>
      </div>

      {/* 3 Core Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
        {/* Column 1: Identity & Education */}
        <div className="bg-[#050505] p-5 rounded-none border border-[#1A1A1A] hover:border-[#00FFC2]/40 transition-colors space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-[#00FFC2] font-bold">
            <GraduationCap className="w-4 h-4" />
            <span>ACADEMIC FOUNDATION</span>
          </div>

          <div className="space-y-2 font-mono text-xs">
            <div>
              <div className="text-white font-bold text-sm">{PERSONAL_INFO.education.degree}</div>
              <div className="text-[#888]">{PERSONAL_INFO.education.institution}</div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#1A1A1A] text-[11px]">
              <span className="text-[#666]">Graduation:</span>
              <span className="text-white font-bold">{PERSONAL_INFO.education.expectedGraduation}</span>
            </div>
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#666]">Cumulative CGPA:</span>
              <span className="text-[#00FFC2] font-bold">{PERSONAL_INFO.education.cgpa}</span>
            </div>
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[#666]">Location:</span>
              <span className="text-[#888]">{PERSONAL_INFO.location}</span>
            </div>
          </div>
        </div>

        {/* Column 2: Verified Internship Highlights */}
        <div className="bg-[#050505] p-5 rounded-none border border-[#1A1A1A] hover:border-[#00FFC2]/40 transition-colors space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-[#00FFC2] font-bold">
            <Briefcase className="w-4 h-4" />
            <span>PRODUCTION EXPERIENCE</span>
          </div>

          <div className="space-y-2 font-mono text-xs">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">{exp.role}</span>
                  <span className="text-[10px] text-[#00FFC2]">{exp.period}</span>
                </div>
                <div className="text-[11px] text-[#888]">{exp.organization}</div>
                <div className="text-[11px] text-[#666] pt-1">
                  • 3 core production modules delivered (Healthcare AI, Citizen Services, Analytics)
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Column 3: Verified Industry Accreditations */}
        <div className="bg-[#050505] p-5 rounded-none border border-[#1A1A1A] hover:border-[#00FFC2]/40 transition-colors space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-[#00FFC2] font-bold">
            <Award className="w-4 h-4" />
            <span>KEY CERTIFICATIONS</span>
          </div>

          <div className="space-y-1.5 font-mono text-xs">
            {CERTIFICATIONS.slice(0, 3).map((cert) => (
              <div key={cert.id} className="flex items-center justify-between text-[11px] border-b border-[#1A1A1A] pb-1">
                <span className="text-[#888] truncate max-w-[170px]">{cert.title}</span>
                <span className="text-[#00FFC2] shrink-0 font-medium">{cert.issuer}</span>
              </div>
            ))}
            <div className="pt-2 text-[10px] text-[#00FFC2] font-mono flex items-center gap-1 font-bold">
              <ShieldCheck className="w-3 h-3" />
              <span>+ JLPT N5/N4 Certified • 5 Languages Fluent</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recruiter Action Bar */}
      <div className="pt-2 border-t border-[#1A1A1A] flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#888] relative z-10">
        <div className="flex items-center gap-2">
          <span>AVAILABILITY:</span>
          <span className="text-[#00FFC2] font-bold">READY FOR 2026/2027 ROLES & COLLABORATIONS</span>
        </div>

        <div className="flex items-center gap-4">
          <a
            id="recruiter-gh-link"
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#00FFC2] flex items-center gap-1 transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub Profile</span>
          </a>
          <a
            id="recruiter-li-link"
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#00FFC2] flex items-center gap-1 transition-colors"
          >
            <Linkedin className="w-3.5 h-3.5" />
            <span>LinkedIn Profile</span>
          </a>
        </div>
      </div>
    </section>
  );
};
