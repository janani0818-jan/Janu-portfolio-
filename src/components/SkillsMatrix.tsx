import React, { useState } from 'react';
import { Cpu, Code, Server, Layers, Terminal, Sparkles, ShieldCheck, Mail } from 'lucide-react';
import { SKILL_CATEGORIES, PERSONAL_INFO } from '../data/portfolioData';
import { playTechClick } from '../utils/audio';
import { GeometricPanel } from './GeometricPanel';

export const SkillsMatrix: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const getCategoryIcon = (key: string) => {
    switch (key) {
      case 'languages':
        return <Code className="w-4 h-4 text-[#00FFC2]" />;
      case 'backend':
        return <Server className="w-4 h-4 text-emerald-400" />;
      case 'ai-ml':
        return <Cpu className="w-4 h-4 text-[#00FFC2]" />;
      case 'cybersecurity':
        return <ShieldCheck className="w-4 h-4 text-rose-400" />;
      case 'emerging':
        return <Sparkles className="w-4 h-4 text-orange-400" />;
      case 'devops':
        return <Terminal className="w-4 h-4 text-cyan-400" />;
      default:
        return <Layers className="w-4 h-4 text-[#888]" />;
    }
  };

  const displayedCategories = selectedCategory === 'all'
    ? SKILL_CATEGORIES
    : SKILL_CATEGORIES.filter(c => c.categoryKey === selectedCategory);

  return (
    <section id="skills-section" className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1A1A1A] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#00FFC2] text-xs font-mono">
            <span className="w-1 h-1 bg-[#00FFC2]"></span>
            <span>COMPETENCY TAXONOMY // VERIFIED REPERTOIRE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-mono text-white tracking-tight">
            Skills & Technical Capabilities
          </h2>
          <p className="text-xs sm:text-sm text-[#888] max-w-2xl">
            Structured competency matrix with interactive telemetry. Every listed technology is verified through production builds, research implementations, and verified security assessments.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            id="skills-direct-email-btn"
            href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('Technical Stack & Capabilities Inquiry | Janani Priya Ravikumar')}`}
            onClick={() => playTechClick(1100, 0.03)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-[#050505] hover:bg-[#111] text-[#00FFC2] border border-[#00FFC2]/40 hover:border-[#00FFC2] text-xs font-mono transition-all cursor-pointer shadow-[0_0_10px_rgba(0,255,194,0.1)]"
            title={`Direct Email: ${PERSONAL_INFO.email}`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>EMAIL ABOUT SKILLS</span>
          </a>

          {/* Category Pill Filters */}
          <div className="flex flex-wrap items-center gap-1 bg-[#080808] p-1 border border-[#1A1A1A] rounded-none">
          <button
            id="skill-filter-all"
            onClick={() => {
              playTechClick();
              setSelectedCategory('all');
            }}
            className={`px-3 py-1.5 rounded-none text-xs font-mono transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#00FFC2] text-black font-bold shadow-[0_0_12px_rgba(0,255,194,0.3)]'
                : 'text-[#888] hover:text-[#E0E0E0] hover:bg-[#151515]'
            }`}
          >
            ALL
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.categoryKey}
              id={`skill-filter-${cat.categoryKey}`}
              onClick={() => {
                playTechClick();
                setSelectedCategory(cat.categoryKey);
              }}
              className={`px-3 py-1.5 rounded-none text-xs font-mono transition-all cursor-pointer ${
                selectedCategory === cat.categoryKey
                  ? 'bg-[#00FFC2] text-black font-bold shadow-[0_0_12px_rgba(0,255,194,0.3)]'
                  : 'text-[#888] hover:text-[#E0E0E0] hover:bg-[#151515]'
              }`}
            >
              {cat.title.split(' ')[0]}
            </button>
          ))}
          </div>
        </div>
      </div>

      {/* Skills Category Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedCategories.map((category) => (
          <GeometricPanel
            key={category.categoryKey}
            id={`skill-group-${category.categoryKey}`}
            className="p-5 flex flex-col justify-between space-y-4"
            cornerTag={`SKILL.${category.categoryKey.toUpperCase().slice(0, 4)}`}
          >
            <div className="space-y-3">
              {/* Category Header */}
              <div className="flex items-center justify-between border-b border-[#1A1A1A] pb-3">
                <div className="flex items-center gap-2">
                  {getCategoryIcon(category.categoryKey)}
                  <h3 className="font-mono text-sm font-bold text-white">{category.title}</h3>
                </div>
                <span className="text-[10px] font-mono text-[#666]">
                  {category.skills.length} ITEMS
                </span>
              </div>

              {/* Skills List */}
              <div className="space-y-2">
                {category.skills.map((skill) => {
                  const isHovered = hoveredSkill === skill.name;
                  return (
                    <div
                      key={skill.name}
                      onMouseEnter={() => {
                        setHoveredSkill(skill.name);
                        playTechClick(1100, 0.02);
                      }}
                      onMouseLeave={() => setHoveredSkill(null)}
                      className={`p-2.5 rounded-none border transition-all duration-200 cursor-pointer relative overflow-hidden group ${
                        isHovered
                          ? 'bg-[#00FFC2]/10 border-[#00FFC2] shadow-[0_0_16px_rgba(0,255,194,0.25)] translate-x-1'
                          : skill.highlight
                          ? 'bg-[#050505] border-[#222] hover:border-[#00FFC2]/60 hover:bg-[#00FFC2]/5'
                          : 'bg-[#050505]/60 border-[#1A1A1A] hover:border-[#00FFC2]/40'
                      }`}
                    >
                      {/* Left accent bar on hover */}
                      <div
                        className={`absolute left-0 top-0 bottom-0 w-0.5 transition-all ${
                          isHovered ? 'bg-[#00FFC2] opacity-100' : 'bg-transparent opacity-0'
                        }`}
                      />

                      <div className="flex items-center justify-between text-xs font-mono">
                        <span
                          className={`font-bold transition-colors ${
                            isHovered
                              ? 'text-[#00FFC2]'
                              : skill.highlight
                              ? 'text-[#E0E0E0] group-hover:text-[#00FFC2]'
                              : 'text-[#888] group-hover:text-white'
                          }`}
                        >
                          {skill.name}
                        </span>
                        {skill.highlight && (
                          <span
                            className={`text-[9px] px-1.5 py-0.5 rounded-none font-bold border transition-colors ${
                              isHovered
                                ? 'bg-[#00FFC2] text-black border-[#00FFC2]'
                                : 'bg-[#00FFC2]/10 text-[#00FFC2] border-[#00FFC2]/30'
                            }`}
                          >
                            CORE
                          </span>
                        )}
                      </div>

                      {skill.description && (
                        <p
                          className={`text-[11px] mt-1 font-sans leading-snug transition-colors ${
                            isHovered ? 'text-[#C0C0C0]' : 'text-[#666]'
                          }`}
                        >
                          {skill.description}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </GeometricPanel>
        ))}
      </div>
    </section>
  );
};
