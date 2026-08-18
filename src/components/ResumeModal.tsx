import React, { useState } from 'react';
import { 
  X, 
  Download, 
  Printer, 
  Copy, 
  Check, 
  ExternalLink, 
  FileText, 
  Mail, 
  Github, 
  Linkedin, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  Code, 
  ShieldCheck, 
  Award,
  Globe 
} from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, EXPERIENCES, SKILL_CATEGORIES, CERTIFICATIONS } from '../data/portfolioData';
import { playTechClick } from '../utils/audio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyText = () => {
    playTechClick(1100, 0.03);
    const plainTextResume = `
${PERSONAL_INFO.name}
Full-Stack Developer | AI/ML Systems | Ethical Hacking & Defensive Security Engineer
Location: ${PERSONAL_INFO.location}
Email: ${PERSONAL_INFO.email}
GitHub: ${PERSONAL_INFO.github}
LinkedIn: ${PERSONAL_INFO.linkedin}

==================================================
EDUCATION
==================================================
${PERSONAL_INFO.education.degree}
${PERSONAL_INFO.education.institution} | Expected: ${PERSONAL_INFO.education.expectedGraduation}
CGPA: ${PERSONAL_INFO.education.cgpa}

==================================================
LANGUAGES & LINGUISTIC PROFICIENCY
==================================================
* Kannada: Native (First Language / Full Bilingual Fluency)
* Tamil: Fluent (Full Professional Working Proficiency)
* English: Business Level (Technical Architecture, Specifications & International Business)
* Hindi: Conversational (Working & Verbal Communication)
* Japanese: Conversational (JLPT N5 Certified, JLPT N4 Certified, JLPT N3 Currently Learning)

==================================================
TECHNICAL SKILLS
==================================================
* Languages: Python, Java, C++, JavaScript (ES6+), SQL, PL/SQL
* Backend & Web: Flask, REST APIs, MySQL, Oracle APEX, Node.js
* AI, ML & Intelligence: RAG (Retrieval-Augmented Generation), NLP, LLM Prompt Engineering, Generative AI, Scikit-Learn, SHAP (Explainable AI)
* Cybersecurity & Offensive Security: Ethical Hacking, Web Penetration Testing (OWASP Top 10), Bug Bounty Hunting & Reconnaissance, Burp Suite, Nmap, Defensive Input Hardening
* DevOps & Tools: Docker & Containerization, Git/GitHub, Linux CLI, Bash
* Emerging Computing: Spiking Neural Networks (SNN), Leaky Integrate-and-Fire (LIF) Neuron Models, snnTorch

==================================================
PROFESSIONAL EXPERIENCE
==================================================
${EXPERIENCES[0].role} | ${EXPERIENCES[0].organization}
${EXPERIENCES[0].period} | ${EXPERIENCES[0].location}
- ${EXPERIENCES[0].summary}
Key Deliverables:
- ${EXPERIENCES[0].verifiedDeliverables[0].title}: ${EXPERIENCES[0].verifiedDeliverables[0].description} (Impact: ${EXPERIENCES[0].verifiedDeliverables[0].impact})
- ${EXPERIENCES[0].verifiedDeliverables[1].title}: ${EXPERIENCES[0].verifiedDeliverables[1].description} (Impact: ${EXPERIENCES[0].verifiedDeliverables[1].impact})
- ${EXPERIENCES[0].verifiedDeliverables[2].title}: ${EXPERIENCES[0].verifiedDeliverables[2].description} (Impact: ${EXPERIENCES[0].verifiedDeliverables[2].impact})

==================================================
FLAGSHIP PROJECTS
==================================================
1. J.A.R.V.I.S Intelligent Computing System
   - Personal AI Assistant with bi-directional speech I/O, NLP intent classification, multi-turn LLM reasoning, sandboxed tool dispatcher, and local automation.
   - Technologies: Python, NLP, LLM APIs, SpeechRecognition, pyttsx3, JSON Storage.

2. VyapaarTrust AI (MSME Financial Intelligence & Trust Scoring)
   - Explainable credit scoring platform using non-traditional financial signals, Scikit-Learn ensemble models, and SHAP feature attribution for auditable transparency.
   - Technologies: Python, Scikit-Learn, SHAP, Flask, MySQL, REST APIs.

3. Neuromorphic Computing & SNN Exploration
   - Research exploration into biologically plausible Leaky Integrate-and-Fire (LIF) neuron models and event-driven computing architectures.
   - Technologies: Python, PyTorch, snnTorch, LIF Dynamics, Brian2 Concepts.

==================================================
CERTIFICATIONS & ACCREDITATIONS
==================================================
${CERTIFICATIONS.map(c => `- ${c.title} (${c.issuer})`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(plainTextResume);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    playTechClick(950, 0.04);
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      {/* Modal Container */}
      <div 
        id="resume-modal-container"
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-[#080808] border-2 border-[#1A1A1A] rounded-none shadow-[0_0_50px_rgba(0,255,194,0.15)] text-[#E0E0E0] overflow-hidden"
      >
        {/* 90-Degree Inset Highlight Frame */}
        <div className="absolute inset-1.5 border border-[#00FFC2]/30 pointer-events-none z-10" />

        {/* 4 Corner Accent Brackets */}
        <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00FFC2] z-20 pointer-events-none" />
        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#00FFC2] z-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#00FFC2] z-20 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#00FFC2] z-20 pointer-events-none" />

        {/* Top Control Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1A1A1A] bg-[#050505] z-20">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#00FFC2]/10 border border-[#00FFC2] flex items-center justify-center">
              <FileText className="w-4 h-4 text-[#00FFC2]" />
            </div>
            <div>
              <div className="text-xs font-mono font-bold text-white flex items-center gap-2">
                <span>JANANI_PRIYA_RAVIKUMAR_RESUME.PDF</span>
                <span className="text-[9px] px-1.5 py-0.2 bg-[#00FFC2]/20 text-[#00FFC2] border border-[#00FFC2]/40 font-mono">
                  ATS VERIFIED
                </span>
              </div>
              <div className="text-[10px] font-mono text-[#888]">
                B.E. CSE | FULL-STACK | AI/ML | CYBERSECURITY & BUG BOUNTY
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="resume-copy-btn"
              onClick={handleCopyText}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#111] hover:bg-[#1A1A1A] border border-[#333] hover:border-[#00FFC2]/50 text-xs font-mono transition-colors text-[#E0E0E0] cursor-pointer"
              title="Copy plain text ATS resume to clipboard"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#00FFC2]" />
                  <span className="text-[#00FFC2] font-bold">COPIED</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#888]" />
                  <span className="hidden sm:inline">COPY ATS TEXT</span>
                </>
              )}
            </button>

            <button
              id="resume-print-btn"
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#00FFC2] hover:bg-[#00e6af] text-black font-mono font-bold text-xs transition-colors cursor-pointer shadow-[0_0_12px_rgba(0,255,194,0.25)]"
              title="Print or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>PRINT / PDF</span>
            </button>

            <button
              id="resume-close-btn"
              onClick={() => {
                playTechClick();
                onClose();
              }}
              className="p-1.5 text-[#888] hover:text-white hover:bg-[#1A1A1A] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Body / Printable Document Canvas */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm font-sans bg-[#080808] print:bg-white print:text-black">
          {/* Header Identity */}
          <div className="border-b border-[#1A1A1A] pb-5 space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h1 className="text-2xl sm:text-3xl font-mono font-bold text-white tracking-tight">
                {PERSONAL_INFO.name}
              </h1>
              <div className="text-xs font-mono text-[#00FFC2] font-semibold flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm font-mono text-[#00FFC2] font-medium">
              {PERSONAL_INFO.tagline} | Ethical Hacking & Bug Bounty Enthusiast
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#888] pt-1">
              <a 
                href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('Software Engineering Application & Resume Inquiry | Janani Priya Ravikumar')}`} 
                className="hover:text-[#00FFC2] flex items-center gap-1 text-[#00FFC2] font-semibold"
                title={`Send email directly to ${PERSONAL_INFO.email}`}
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{PERSONAL_INFO.email}</span>
              </a>
              <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#00FFC2] flex items-center gap-1">
                <Github className="w-3.5 h-3.5" />
                <span>github.com/janani0818-jan</span>
              </a>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#00FFC2] flex items-center gap-1">
                <Linkedin className="w-3.5 h-3.5" />
                <span>linkedin.com/in/janani-kumar</span>
              </a>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#00FFC2] uppercase border-b border-[#1A1A1A] pb-1">
              <GraduationCap className="w-4 h-4" />
              <span>EDUCATION</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs sm:text-sm">
              <div>
                <span className="font-bold text-white">{PERSONAL_INFO.education.degree}</span>
                <span className="text-[#888]"> — {PERSONAL_INFO.education.institution}</span>
              </div>
              <div className="font-mono text-xs text-[#888] flex items-center gap-3 mt-1 sm:mt-0">
                <span className="text-[#00FFC2] font-bold">CGPA: {PERSONAL_INFO.education.cgpa}</span>
                <span>Expected: {PERSONAL_INFO.education.expectedGraduation}</span>
              </div>
            </div>
          </div>

          {/* Languages & Linguistic Proficiency */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#00FFC2] uppercase border-b border-[#1A1A1A] pb-1">
              <Globe className="w-4 h-4" />
              <span>LANGUAGES & LINGUISTIC PROFICIENCY</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs font-mono">
              <div className="p-2.5 bg-[#050505] border border-[#1A1A1A]">
                <span className="font-bold text-white block">Kannada (ಕನ್ನಡ)</span>
                <span className="text-emerald-400 text-[11px]">Native / First Language</span>
              </div>
              <div className="p-2.5 bg-[#050505] border border-[#1A1A1A]">
                <span className="font-bold text-white block">Tamil (தமிழ்)</span>
                <span className="text-[#00FFC2] text-[11px]">Fluent (Full Professional)</span>
              </div>
              <div className="p-2.5 bg-[#050505] border border-[#1A1A1A]">
                <span className="font-bold text-white block">English</span>
                <span className="text-sky-400 text-[11px]">Business Level (Tech Architecture)</span>
              </div>
              <div className="p-2.5 bg-[#050505] border border-[#1A1A1A]">
                <span className="font-bold text-white block">Hindi (हिन्दी)</span>
                <span className="text-purple-300 text-[11px]">Conversational (Working Level)</span>
              </div>
              <div className="p-2.5 bg-[#050505] border border-[#00FFC2]/50 sm:col-span-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">Japanese (日本語)</span>
                  <span className="text-[10px] px-1.5 bg-[#00FFC2] text-black font-bold">JLPT CERTIFIED</span>
                </div>
                <span className="text-[#00FFC2] text-[11px] block mt-0.5">
                  Conversational • JLPT N5 (Certified) • JLPT N4 (Certified) • JLPT N3 (Active Study)
                </span>
              </div>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#00FFC2] uppercase border-b border-[#1A1A1A] pb-1">
              <Code className="w-4 h-4" />
              <span>TECHNICAL REPERTOIRE & SKILLS</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-[#050505] border border-[#1A1A1A]">
                <span className="font-mono font-bold text-white block mb-1">LANGUAGES & CORE:</span>
                <span className="text-[#AAA]">Python, Java, C++, JavaScript (ES6+), SQL, PL/SQL, OOP, DSA, DBMS</span>
              </div>
              <div className="p-3 bg-[#050505] border border-[#1A1A1A]">
                <span className="font-mono font-bold text-[#00FFC2] block mb-1">BACKEND & WEB:</span>
                <span className="text-[#AAA]">Flask, REST APIs, MySQL, Oracle APEX, Node.js / Express, HTML5/CSS3</span>
              </div>
              <div className="p-3 bg-[#050505] border border-[#1A1A1A]">
                <span className="font-mono font-bold text-[#00FFC2] block mb-1">AI, ML & RAG SYSTEMS:</span>
                <span className="text-[#AAA]">RAG (Retrieval-Augmented Generation), NLP, LLM Prompt Engineering, Generative AI, Scikit-Learn, SHAP</span>
              </div>
              <div className="p-3 bg-[#050505] border border-[#1A1A1A]">
                <span className="font-mono font-bold text-rose-400 block mb-1">CYBERSECURITY & OFFENSIVE:</span>
                <span className="text-[#AAA]">Ethical Hacking, Web Penetration Testing (OWASP Top 10), Bug Bounty Hunting, Burp Suite, Nmap</span>
              </div>
              <div className="p-3 bg-[#050505] border border-[#1A1A1A] md:col-span-2">
                <span className="font-mono font-bold text-cyan-400 block mb-1">DEVOPS, TOOLS & RESEARCH:</span>
                <span className="text-[#AAA]">Docker & Containerization, Git/GitHub, Linux CLI, Bash, Spiking Neural Networks (SNN), Leaky Integrate-and-Fire (LIF)</span>
              </div>
            </div>
          </div>

          {/* Professional Experience */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#00FFC2] uppercase border-b border-[#1A1A1A] pb-1">
              <Briefcase className="w-4 h-4" />
              <span>PROFESSIONAL EXPERIENCE</span>
            </div>
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs sm:text-sm">
                  <div>
                    <span className="font-bold text-white">{exp.role}</span>
                    <span className="text-[#00FFC2] font-mono"> — {exp.organization}</span>
                  </div>
                  <span className="font-mono text-xs text-[#888]">{exp.period}</span>
                </div>
                <p className="text-xs text-[#888] leading-relaxed">
                  {exp.summary}
                </p>
                <div className="space-y-1 pl-3 border-l border-[#222] text-xs text-[#AAA]">
                  {exp.verifiedDeliverables.map((deliv, i) => (
                    <div key={i} className="space-y-0.5">
                      <span className="text-white font-medium">• {deliv.title}: </span>
                      <span>{deliv.description}</span>
                      <span className="text-[#00FFC2] font-mono text-[11px] block pl-3">↳ Impact: {deliv.impact}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Key Engineering Projects */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#00FFC2] uppercase border-b border-[#1A1A1A] pb-1">
              <Code className="w-4 h-4" />
              <span>FLAGSHIP ENGINEERING & RESEARCH PROJECTS</span>
            </div>
            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <div className="flex items-center justify-between font-mono">
                  <span className="font-bold text-white">1. J.A.R.V.I.S Intelligent Computing System</span>
                  <span className="text-[#00FFC2]">Python, NLP, LLMs, Automation</span>
                </div>
                <p className="text-[#888]">
                  Architected multi-module personal AI assistant integrating speech ingestion, natural language intent routing, multi-turn LLM reasoning, and safe OS process dispatching.
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between font-mono">
                  <span className="font-bold text-white">2. VyapaarTrust AI (MSME Financial Intelligence)</span>
                  <span className="text-[#00FFC2]">Python, Scikit-Learn, SHAP, Flask</span>
                </div>
                <p className="text-[#888]">
                  Built explainable credit risk scoring engine utilizing non-traditional cashflow vectors, ensemble ML classification, and SHAP feature attribution for transparent scoring.
                </p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between font-mono">
                  <span className="font-bold text-white">3. Neuromorphic Computing & SNN Exploration</span>
                  <span className="text-[#00FFC2]">PyTorch, snnTorch, LIF Dynamics</span>
                </div>
                <p className="text-[#888]">
                  Investigated biological spiking neural networks, Leaky Integrate-and-Fire differential equations, and asynchronous event-driven compute vs dense GEMM architectures.
                </p>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#00FFC2] uppercase border-b border-[#1A1A1A] pb-1">
              <Award className="w-4 h-4" />
              <span>CERTIFICATIONS & ACCREDITATIONS</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.id} className="p-2 bg-[#050505] border border-[#1A1A1A] flex items-center justify-between">
                  <div>
                    <span className="font-mono font-medium text-white block">{cert.title}</span>
                    <span className="text-[11px] text-[#666]">{cert.issuer}</span>
                  </div>
                  <ShieldCheck className="w-4 h-4 text-[#00FFC2] shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
