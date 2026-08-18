import React from 'react';
import { Award, CheckCircle, ShieldCheck, Mail } from 'lucide-react';
import { CERTIFICATIONS, PERSONAL_INFO } from '../data/portfolioData';
import { GeometricPanel } from './GeometricPanel';
import { playTechClick } from '../utils/audio';

export const CertificationsSection: React.FC = () => {
  return (
    <section id="certifications-section" className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1A1A1A] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#00FFC2] text-xs font-mono">
            <span className="w-1 h-1 bg-[#00FFC2]"></span>
            <span>CREDENTIAL VERIFICATION // ACCREDITATIONS & RESEARCH</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-mono text-white tracking-tight">
            Certifications & Verified Credentials
          </h2>
          <p className="text-xs sm:text-sm text-[#888] max-w-2xl">
            Verified technical certifications and engineering credentials from Oracle, Microsoft, Security Research Programs, Deloitte Australia, and Tata Consultancy Services validating practical full-stack, AI, ethical hacking, and database architecture competencies.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            id="certifications-direct-email-btn"
            href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('Certification Verification Inquiry | Janani Priya Ravikumar')}`}
            onClick={() => playTechClick(1100, 0.03)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-[#050505] hover:bg-[#111] text-[#00FFC2] border border-[#00FFC2]/40 hover:border-[#00FFC2] text-xs font-mono transition-all cursor-pointer shadow-[0_0_10px_rgba(0,255,194,0.1)]"
            title={`Direct Email: ${PERSONAL_INFO.email}`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>EMAIL REGARDING CREDENTIALS</span>
          </a>
        </div>
      </div>

      {/* Certifications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CERTIFICATIONS.map((cert) => (
          <GeometricPanel
            key={cert.id}
            id={`cert-card-${cert.id}`}
            className="p-5 flex flex-col justify-between space-y-4"
            cornerTag="CERT.VERIFIED"
          >
            <div className="space-y-3">
              {/* Top Issuer & Status */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-[#00FFC2]">
                  {cert.issuer}
                </span>
                <span className="flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-none bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-bold">
                  <ShieldCheck className="w-3 h-3" />
                  {cert.verificationStatus}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-mono text-sm sm:text-base font-bold text-white leading-snug">
                {cert.title}
              </h3>

              {/* Description */}
              <p className="text-xs text-[#888] leading-relaxed font-sans">
                {cert.description}
              </p>

              {/* Skills Tags */}
              <div className="space-y-1.5 pt-1">
                <div className="text-[10px] font-mono text-[#666] uppercase">Skills Validated:</div>
                <div className="flex flex-wrap gap-1">
                  {cert.skillsCovered.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded-none bg-[#050505] text-[#888] hover:text-[#00FFC2] border border-[#1A1A1A] hover:border-[#00FFC2]/50 text-[10px] font-mono transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Status */}
            <div className="pt-3 border-t border-[#1A1A1A] flex items-center justify-between text-[11px] font-mono text-[#666]">
              <span>{cert.date}</span>
              <span className="text-[#00FFC2] flex items-center gap-1 font-bold">
                <CheckCircle className="w-3.5 h-3.5" />
                VERIFIED
              </span>
            </div>
          </GeometricPanel>
        ))}
      </div>
    </section>
  );
};
