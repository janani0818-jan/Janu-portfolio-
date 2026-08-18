import React from 'react';
import { ShieldCheck, Lock, CheckCircle2, Mail } from 'lucide-react';
import { SECURITY_PRACTICES, PERSONAL_INFO } from '../data/portfolioData';
import { GeometricPanel } from './GeometricPanel';
import { playTechClick } from '../utils/audio';

export const SecurityResearchSection: React.FC = () => {
  return (
    <section id="security-section" className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1A1A1A] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-rose-400 text-xs font-mono">
            <ShieldCheck className="w-4 h-4" />
            <span>DEFENSIVE ENGINEERING, ETHICAL HACKING & BUG BOUNTY POSTURE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-mono text-white tracking-tight">
            Security & Defensive Architecture
          </h2>
          <p className="text-xs sm:text-sm text-[#888] max-w-2xl">
            Proactive security design principles, ethical hacking penetration testing methodology, OWASP Top 10 defenses, and responsible vulnerability disclosure standards.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            id="security-direct-email-btn"
            href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('Security Research & Penetration Testing Collaboration | Janani Priya Ravikumar')}`}
            onClick={() => playTechClick(1100, 0.03)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-[#050505] hover:bg-[#111] text-rose-400 border border-rose-500/40 hover:border-rose-400 text-xs font-mono transition-all cursor-pointer shadow-[0_0_10px_rgba(244,63,94,0.1)]"
            title={`Direct Email: ${PERSONAL_INFO.email}`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>EMAIL ABOUT SECURITY</span>
          </a>
          <span className="text-xs font-mono px-3 py-1.5 rounded-none bg-rose-500/10 text-rose-300 border border-rose-500/30 font-bold">
            POLICY: ZERO SECRET LEAKAGE // OWASP ENFORCED
          </span>
        </div>
      </div>

      {/* Security Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SECURITY_PRACTICES.map((sec, idx) => (
          <GeometricPanel
            key={idx}
            className="p-6 space-y-3"
            cornerTag={`SEC.${idx + 1 < 10 ? `0${idx + 1}` : idx + 1}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-rose-400 uppercase tracking-wider font-bold">
                {sec.category}
              </span>
              <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1 font-bold">
                <CheckCircle2 className="w-3 h-3" />
                ENFORCED
              </span>
            </div>
            <h3 className="font-mono text-sm sm:text-base font-bold text-white">{sec.title}</h3>
            <p className="text-xs text-[#888] font-sans leading-relaxed">
              {sec.description}
            </p>
          </GeometricPanel>
        ))}
      </div>

      {/* Responsible Disclosure Manifesto */}
      <GeometricPanel className="p-6 space-y-3 font-mono text-xs" cornerTag="ETHICAL.ETHOS">
        <div className="flex items-center gap-2 text-white font-bold">
          <Lock className="w-4 h-4 text-[#00FFC2]" />
          <span>RESPONSIBLE DISCLOSURE & ETHICAL BOUNDARIES</span>
        </div>
        <p className="text-[#888] font-sans text-xs sm:text-sm leading-relaxed">
          Security audits and vulnerability testing must strictly respect target authorization scopes, avoid data corruption, protect user privacy, and communicate findings through official coordinated disclosure channels. No undisclosed exploits or private target information are ever published.
        </p>
      </GeometricPanel>
    </section>
  );
};
