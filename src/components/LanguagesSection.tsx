import React, { useState } from 'react';
import { 
  Globe, 
  Volume2, 
  VolumeX, 
  Award, 
  CheckCircle, 
  Sparkles, 
  BookOpen, 
  MessageSquare, 
  ShieldCheck,
  Languages as LanguagesIcon,
  Mail
} from 'lucide-react';
import { LANGUAGES_DATA, PERSONAL_INFO } from '../data/portfolioData';
import { GeometricPanel } from './GeometricPanel';
import { playTechClick, playSuccessChime } from '../utils/audio';

export const LanguagesSection: React.FC = () => {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>('all');

  const handleSpeak = (lang: typeof LANGUAGES_DATA[0]) => {
    playTechClick(1200, 0.03);
    setPlayingId(lang.id);

    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(lang.sampleGreeting);
        
        // Match language code
        const langCodeMap: Record<string, string> = {
          kannada: 'kn-IN',
          tamil: 'ta-IN',
          english: 'en-US',
          hindi: 'hi-IN',
          japanese: 'ja-JP'
        };

        utterance.lang = langCodeMap[lang.id] || 'en-US';
        utterance.rate = 0.95;
        utterance.pitch = 1.0;

        utterance.onend = () => {
          setPlayingId(null);
        };
        utterance.onerror = () => {
          setPlayingId(null);
        };

        window.speechSynthesis.speak(utterance);
      } else {
        setTimeout(() => {
          setPlayingId(null);
          playSuccessChime();
        }, 1200);
      }
    } catch {
      setTimeout(() => setPlayingId(null), 1000);
    }
  };

  const filteredLanguages = activeTab === 'all' 
    ? LANGUAGES_DATA 
    : activeTab === 'jlpt' 
      ? LANGUAGES_DATA.filter(l => l.id === 'japanese')
      : LANGUAGES_DATA.filter(l => l.id !== 'japanese');

  return (
    <section id="languages-section" className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1A1A1A] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#00FFC2] text-xs font-mono">
            <span className="w-1 h-1 bg-[#00FFC2]" />
            <span>LINGUISTIC CAPABILITIES // MULTILINGUAL REPERTOIRE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-mono text-white tracking-tight">
            Languages & Global Communication
          </h2>
          <p className="text-xs sm:text-sm text-[#888] max-w-2xl">
            Multilingual fluency across 5 natural languages encompassing native fluency, international technical business communication, and certified Japanese proficiency (JLPT N5 & N4 certified, JLPT N3 currently in progress).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            id="languages-direct-email-btn"
            href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('Multilingual & Japanese JLPT Collaboration | Janani Priya Ravikumar')}`}
            onClick={() => playTechClick(1100, 0.03)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-[#050505] hover:bg-[#111] text-[#00FFC2] border border-[#00FFC2]/40 hover:border-[#00FFC2] text-xs font-mono transition-all cursor-pointer shadow-[0_0_10px_rgba(0,255,194,0.1)]"
            title={`Direct Email: ${PERSONAL_INFO.email}`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>EMAIL IN ANY LANGUAGE</span>
          </a>

          {/* Filter Pills */}
          <div className="flex items-center gap-1 bg-[#080808] p-1 border border-[#1A1A1A]">
          {[
            { id: 'all', label: 'ALL (5 LANGUAGES)' },
            { id: 'jlpt', label: 'JAPANESE (JLPT N5/N4/N3)' },
            { id: 'regional', label: 'REGIONAL & BUSINESS' }
          ].map((tab) => (
            <button
              key={tab.id}
              id={`lang-filter-${tab.id}`}
              onClick={() => {
                playTechClick(900, 0.02);
                setActiveTab(tab.id);
              }}
              className={`px-3 py-1.5 text-xs font-mono transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#00FFC2] text-black font-bold shadow-[0_0_12px_rgba(0,255,194,0.3)]'
                  : 'text-[#888] hover:text-[#E0E0E0] hover:bg-[#151515]'
              }`}
            >
              {tab.label}
            </button>
          ))}
          </div>
        </div>
      </div>

      {/* Featured JLPT Milestone Banner */}
      <div className="bg-[#00FFC2]/5 border border-[#00FFC2]/30 p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-[#00FFC2]/10 border border-[#00FFC2]/50 flex items-center justify-center text-[#00FFC2] shrink-0">
            <Award className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-mono text-sm font-bold text-white">
                Japanese Language Proficiency Test (JLPT) Portfolio
              </span>
              <span className="px-2 py-0.5 bg-[#00FFC2] text-black text-[10px] font-mono font-bold">
                N5 CERTIFIED
              </span>
              <span className="px-2 py-0.5 bg-[#00FFC2] text-black text-[10px] font-mono font-bold">
                N4 CERTIFIED
              </span>
              <span className="px-2 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-mono font-bold">
                N3 IN PROGRESS / LEARNING
              </span>
            </div>
            <p className="text-xs text-[#AAA] font-sans">
              Accredited by the Japan Foundation and Japan Educational Exchanges and Services (JEES). Conversational fluency with ~300+ Kanji mastered, currently advancing toward JLPT N3 intermediate mastery.
            </p>
          </div>
        </div>

        <button
          id="lang-listen-jp-btn"
          onClick={() => {
            const jp = LANGUAGES_DATA.find(l => l.id === 'japanese');
            if (jp) handleSpeak(jp);
          }}
          className="px-3.5 py-2 bg-[#080808] hover:bg-[#111] border border-[#00FFC2]/50 hover:border-[#00FFC2] text-[#00FFC2] font-mono text-xs flex items-center gap-2 shrink-0 transition-all cursor-pointer"
        >
          <Volume2 className="w-4 h-4" />
          <span>LISTEN SAMPLE (日本語)</span>
        </button>
      </div>

      {/* Languages Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLanguages.map((lang) => {
          const isJp = lang.id === 'japanese';
          return (
            <GeometricPanel
              key={lang.id}
              id={`lang-card-${lang.id}`}
              className={`p-5 flex flex-col justify-between space-y-4 ${
                isJp ? 'border-[#00FFC2]/50 bg-[#080808]' : ''
              }`}
              cornerTag={isJp ? 'JLPT.VERIFIED' : `LANG.${lang.name.toUpperCase().slice(0, 4)}`}
            >
              <div className="space-y-3">
                {/* Header */}
                <div className="flex items-start justify-between border-b border-[#1A1A1A] pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-mono font-bold text-white">
                        {lang.name}
                      </span>
                      <span className="text-xs font-medium text-[#00FFC2] font-mono">
                        ({lang.nativeName})
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-[#888] mt-0.5">
                      {lang.script}
                    </div>
                  </div>

                  <span className={`text-[10px] font-mono px-2 py-0.5 font-bold border ${
                    lang.proficiency === 'Native'
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                      : lang.proficiency === 'Fluent'
                        ? 'bg-[#00FFC2]/10 text-[#00FFC2] border-[#00FFC2]/30'
                        : lang.proficiency === 'Business Level'
                          ? 'bg-sky-500/10 text-sky-400 border-sky-500/30'
                          : 'bg-purple-500/10 text-purple-300 border-purple-500/30'
                  }`}>
                    {lang.proficiency.toUpperCase()}
                  </span>
                </div>

                {/* Level Description */}
                <div className="text-xs text-[#AAA] font-sans leading-relaxed">
                  {lang.description}
                </div>

                {/* Sample Greeting & Audio Player */}
                <div className="bg-[#050505] p-3 border border-[#1A1A1A] space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#666]">
                    <span>SAMPLE PHRASE:</span>
                    <button
                      id={`lang-audio-btn-${lang.id}`}
                      onClick={() => handleSpeak(lang)}
                      className={`flex items-center gap-1 px-2 py-0.5 border text-[10px] font-mono transition-colors cursor-pointer ${
                        playingId === lang.id
                          ? 'bg-[#00FFC2] text-black border-[#00FFC2] font-bold'
                          : 'bg-[#111] hover:bg-[#1A1A1A] text-[#00FFC2] border-[#333]'
                      }`}
                    >
                      <Volume2 className="w-3 h-3" />
                      <span>{playingId === lang.id ? 'PLAYING...' : 'PRONOUNCE'}</span>
                    </button>
                  </div>

                  <div className="text-xs font-mono text-white font-medium">
                    {lang.sampleGreeting}
                  </div>
                  <div className="text-[11px] text-[#777] italic font-sans">
                    ↳ {lang.sampleMeaning}
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {lang.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-[#080808] text-[#888] border border-[#1A1A1A] text-[10px] font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Level Indicator Bar */}
              <div className="pt-3 border-t border-[#1A1A1A] space-y-1.5">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-[#666]">PROFICIENCY LEVEL:</span>
                  <span className="text-[#00FFC2] font-bold">{lang.level}</span>
                </div>
                <div className="w-full bg-[#111] h-1.5 overflow-hidden">
                  <div 
                    className="bg-[#00FFC2] h-full transition-all duration-500"
                    style={{ width: `${lang.percentage}%` }}
                  />
                </div>
              </div>
            </GeometricPanel>
          );
        })}
      </div>
    </section>
  );
};
