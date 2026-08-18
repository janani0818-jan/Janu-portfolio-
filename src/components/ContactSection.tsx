import React, { useState } from 'react';
import { 
  Mail, 
  MapPin, 
  Github, 
  Linkedin, 
  Copy, 
  CheckCircle, 
  Send, 
  Terminal, 
  ArrowUpRight,
  ExternalLink,
  ShieldCheck,
  Cpu,
  Code2
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { playTechClick, playSuccessChime } from '../utils/audio';
import { GeometricPanel } from './GeometricPanel';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [copiedPayload, setCopiedPayload] = useState(false);
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('fullstack');
  const [formMessage, setFormMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    playTechClick(1100, 0.05);
    setTimeout(() => setCopied(false), 2000);
  };

  const getInquirySubject = () => {
    const typeMap: Record<string, string> = {
      fullstack: 'Full-Stack Engineering & Production Systems',
      aiml: 'AI/ML, Agents & Neuromorphic Computing',
      security: 'Defensive Architecture & Security Research',
      general: 'Technical Architecture & General Inquiry'
    };
    return `[Technical Inquiry: ${typeMap[inquiryType] || 'General'}] from ${formName.trim() || 'Engineer/Recruiter'} | Janani Priya Ravikumar`;
  };

  const getFormattedPayload = () => {
    return `==================================================
DISPATCH PACKET // JANANI PRIYA RAVIKUMAR LABS
==================================================
Timestamp: ${new Date().toISOString()}
Destination: ${PERSONAL_INFO.email}
Sender Name: ${formName}
Sender Email: ${formEmail}
Inquiry Category: ${inquiryType.toUpperCase()}
Message Content:
${formMessage}
==================================================`;
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim() || !formMessage.trim()) return;

    setIsSubmitting(true);
    playTechClick(900, 0.04);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      playSuccessChime();
    }, 500);
  };

  const handleLaunchMailClient = () => {
    playTechClick(1000, 0.03);
    const subject = encodeURIComponent(getInquirySubject());
    const body = encodeURIComponent(
      `Hello ${PERSONAL_INFO.name},\n\nName: ${formName}\nEmail: ${formEmail}\nCategory: ${inquiryType.toUpperCase()}\n\nMessage:\n${formMessage}\n\nSent via 3D Digital Engineering Lab`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyPayload = () => {
    navigator.clipboard.writeText(getFormattedPayload());
    setCopiedPayload(true);
    playTechClick(1100, 0.04);
    setTimeout(() => setCopiedPayload(false), 2500);
  };

  return (
    <section id="contact-section" className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1A1A1A] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#00FFC2] text-xs font-mono">
            <span className="w-1 h-1 bg-[#00FFC2]"></span>
            <span>COMMUNICATION PORTAL // DIRECT INQUIRIES</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-mono text-white tracking-tight">
            Initiate Contact & Inquiry Dispatch
          </h2>
          <p className="text-xs sm:text-sm text-[#888] max-w-2xl">
            Available for software engineering roles, full-stack development, AI/ML research collaborations, ethical hacking, and technical inquiries.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            id="contact-direct-mailto-btn"
            href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('Direct Engineering Inquiry | Janani Priya Ravikumar')}`}
            onClick={() => playTechClick(1100, 0.03)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-none bg-[#00FFC2] hover:bg-[#00e6af] text-black font-mono font-bold text-xs transition-all cursor-pointer shadow-[0_0_12px_rgba(0,255,194,0.25)]"
            title={`Send Email directly to ${PERSONAL_INFO.email}`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>EMAIL JANANI DIRECTLY</span>
          </a>
        </div>
      </div>

      {/* Grid: Contact Info & Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Verified Channels */}
        <div className="lg:col-span-5 space-y-4">
          <GeometricPanel
            id="contact-channels-panel"
            className="p-6 space-y-4"
            cornerTag="CHANNELS"
          >
            <div className="text-xs font-mono font-bold text-white uppercase tracking-wider border-b border-[#1A1A1A] pb-3">
              DIRECT CHANNELS & PROFILES:
            </div>

            {/* Email */}
            <div className="space-y-1.5 font-mono text-xs">
              <div className="text-[10px] text-[#666] uppercase">Primary Email:</div>
              <div className="flex items-center justify-between bg-[#050505] p-2.5 rounded-none border border-[#1A1A1A]">
                <a 
                  href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('Direct Engineering Inquiry | Janani Priya Ravikumar')}`}
                  className="text-[#00FFC2] hover:underline font-bold select-all flex items-center gap-1.5"
                  title="Click to send email directly"
                >
                  <Mail className="w-3.5 h-3.5 text-[#00FFC2]" />
                  <span>{PERSONAL_INFO.email}</span>
                </a>
                <div className="flex items-center gap-1">
                  <a
                    id="contact-mailto-link-btn"
                    href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('Direct Engineering Inquiry | Janani Priya Ravikumar')}`}
                    onClick={() => playTechClick(1100, 0.03)}
                    className="p-1.5 bg-[#080808] hover:bg-[#111] border border-[#1A1A1A] text-[#888] hover:text-[#00FFC2] transition-colors cursor-pointer"
                    title="Open in email client"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    id="contact-copy-email-btn"
                    onClick={handleCopyEmail}
                    className="p-1.5 bg-[#080808] hover:bg-[#111] border border-[#1A1A1A] text-[#888] hover:text-[#00FFC2] transition-colors cursor-pointer"
                    title="Copy email address"
                  >
                    {copied ? <CheckCircle className="w-4 h-4 text-[#00FFC2]" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="space-y-1 font-mono text-xs">
              <div className="text-[10px] text-[#666] uppercase">Location:</div>
              <div className="flex items-center gap-2 text-[#888] bg-[#050505] p-2.5 rounded-none border border-[#1A1A1A]">
                <MapPin className="w-4 h-4 text-[#00FFC2] shrink-0" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>

            {/* GitHub & LinkedIn Link Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
              <a
                id="contact-gh-link"
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#050505] hover:bg-[#111] border border-[#1A1A1A] hover:border-[#00FFC2]/50 p-3 rounded-none flex items-center justify-between text-xs font-mono text-[#E0E0E0] transition-all group"
              >
                <div className="flex items-center gap-2">
                  <Github className="w-4 h-4 text-[#00FFC2]" />
                  <span className="group-hover:text-[#00FFC2]">GitHub</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#666] group-hover:text-[#00FFC2]" />
              </a>

              <a
                id="contact-li-link"
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#050505] hover:bg-[#111] border border-[#1A1A1A] hover:border-[#00FFC2]/50 p-3 rounded-none flex items-center justify-between text-xs font-mono text-[#E0E0E0] transition-all group"
              >
                <div className="flex items-center gap-2">
                  <Linkedin className="w-4 h-4 text-sky-400" />
                  <span className="group-hover:text-sky-400">LinkedIn</span>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#666] group-hover:text-sky-400" />
              </a>
            </div>

            <div className="border-t border-[#1A1A1A] pt-3 text-[11px] font-mono text-[#666] flex items-center justify-between">
              <span>ACTIVE ENCRYPTION: SHA-256</span>
              <span className="text-[#00FFC2]">ONLINE // ACTIVE</span>
            </div>
          </GeometricPanel>
        </div>

        {/* Right: Message Dispatcher */}
        <div className="lg:col-span-7">
          <GeometricPanel
            id="contact-dispatcher-panel"
            className="p-6 sm:p-8 space-y-4"
            cornerTag="DISPATCH"
          >
            <div className="flex items-center justify-between border-b border-[#1A1A1A] pb-3">
              <span className="text-xs font-mono font-bold text-white flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#00FFC2]" />
                DISPATCH TECHNICAL INQUIRY
              </span>
              <span className="text-[10px] font-mono text-[#00FFC2]">STATUS: READY</span>
            </div>

            {submitted ? (
              <div className="p-6 bg-[#00FFC2]/5 border border-[#00FFC2]/30 rounded-none space-y-4 text-center">
                <CheckCircle className="w-10 h-10 text-[#00FFC2] mx-auto" />
                <div className="space-y-1">
                  <div className="font-mono text-sm font-bold text-white">TRANSMISSION PACKET PREPARED</div>
                  <p className="text-xs text-[#AAA] font-sans max-w-md mx-auto">
                    Thank you, <strong className="text-white">{formName}</strong>. Your technical inquiry envelope has been structured and staged for direct delivery to <strong className="text-[#00FFC2]">{PERSONAL_INFO.email}</strong>.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <button
                    id="contact-launch-email-btn"
                    onClick={handleLaunchMailClient}
                    className="w-full sm:w-auto px-4 py-2.5 bg-[#00FFC2] hover:bg-[#00e6af] text-black font-mono font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_12px_rgba(0,255,194,0.25)] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>LAUNCH IN EMAIL CLIENT</span>
                  </button>

                  <button
                    id="contact-copy-payload-btn"
                    onClick={handleCopyPayload}
                    className="w-full sm:w-auto px-4 py-2.5 bg-[#111] hover:bg-[#1A1A1A] text-[#E0E0E0] hover:text-white border border-[#333] hover:border-[#00FFC2]/50 font-mono text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    {copiedPayload ? <CheckCircle className="w-3.5 h-3.5 text-[#00FFC2]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedPayload ? 'ENVELOPE COPIED' : 'COPY ENVELOPE'}</span>
                  </button>
                </div>

                <div className="pt-2">
                  <button
                    id="contact-send-another-btn"
                    onClick={() => {
                      setSubmitted(false);
                      setFormMessage('');
                    }}
                    className="text-[#666] hover:text-[#AAA] text-xs font-mono underline cursor-pointer"
                  >
                    Dispatch Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSendMessage} className="space-y-4 font-mono text-xs">
                {/* Inquiry Category Selector */}
                <div className="space-y-1.5">
                  <label htmlFor="inquiry-category-select" className="text-[11px] text-[#888]">
                    INQUIRY CLASSIFICATION:
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: 'fullstack', label: 'Full-Stack', icon: <Code2 className="w-3 h-3" /> },
                      { id: 'aiml', label: 'AI/ML & RAG', icon: <Cpu className="w-3 h-3" /> },
                      { id: 'security', label: 'Sec & Bounty', icon: <ShieldCheck className="w-3 h-3" /> },
                      { id: 'general', label: 'General Tech', icon: <Terminal className="w-3 h-3" /> },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          playTechClick(1100, 0.02);
                          setInquiryType(tab.id);
                        }}
                        className={`p-2 border flex items-center justify-center gap-1.5 text-[10px] font-mono transition-colors cursor-pointer ${
                          inquiryType === tab.id
                            ? 'bg-[#00FFC2]/15 border-[#00FFC2] text-[#00FFC2] font-bold'
                            : 'bg-[#050505] border-[#1A1A1A] text-[#888] hover:text-white hover:border-[#333]'
                        }`}
                      >
                        {tab.icon}
                        <span>{tab.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="contact-input-name" className="text-[11px] text-[#888]">
                      YOUR NAME / ENTITY:
                    </label>
                    <input
                      id="contact-input-name"
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="e.g. Engineering Lead @ Tech Corp"
                      className="w-full bg-[#050505] border border-[#1A1A1A] rounded-none px-3.5 py-2.5 text-[#E0E0E0] placeholder:text-[#555] focus:outline-none focus:border-[#00FFC2] transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="contact-input-email" className="text-[11px] text-[#888]">
                      YOUR EMAIL ADDRESS:
                    </label>
                    <input
                      id="contact-input-email"
                      type="email"
                      required
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full bg-[#050505] border border-[#1A1A1A] rounded-none px-3.5 py-2.5 text-[#E0E0E0] placeholder:text-[#555] focus:outline-none focus:border-[#00FFC2] transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="contact-input-message" className="text-[11px] text-[#888]">
                    MESSAGE & TECHNICAL SCOPE:
                  </label>
                  <textarea
                    id="contact-input-message"
                    required
                    rows={4}
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    placeholder="Discuss an opportunity, project architecture, ethical hacking, or research inquiry..."
                    className="w-full bg-[#050505] border border-[#1A1A1A] rounded-none p-3.5 text-[#E0E0E0] placeholder:text-[#555] focus:outline-none focus:border-[#00FFC2] transition-colors font-sans text-xs sm:text-sm"
                  />
                </div>

                <button
                  id="contact-submit-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-none bg-[#00FFC2] hover:bg-[#00e6af] text-black font-mono font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(0,255,194,0.25)] disabled:opacity-50 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'PREPARING DISPATCH ENVELOPE...' : 'DISPATCH TECHNICAL INQUIRY'}</span>
                </button>
              </form>
            )}
          </GeometricPanel>
        </div>
      </div>
    </section>
  );
};
