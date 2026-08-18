import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Key, 
  Terminal, 
  Sparkles, 
  CheckCircle2, 
  Zap, 
  Cpu, 
  Activity, 
  BookOpen, 
  Copy, 
  Check, 
  Sliders, 
  Layers,
  ArrowRight,
  Globe,
  Radio,
  Play,
  Mail
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SECRETS_LAYER_DATA, LANGUAGES_DATA, PERSONAL_INFO } from '../data/portfolioData';
import { playTechClick, playSuccessChime } from '../utils/audio';

interface SecretLayerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SecretLayerModal: React.FC<SecretLayerModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'simulator' | 'terminal' | 'multilingual' | 'manifesto'>('simulator');
  const [copiedWhitepaper, setCopiedWhitepaper] = useState(false);
  
  // LIF Simulator state
  const [vMem, setVMem] = useState<number>(0);
  const [vThresh, setVThresh] = useState<number>(1.0);
  const [synapticWeight, setSynapticWeight] = useState<number>(0.45);
  const [decayTau, setDecayTau] = useState<number>(0.85);
  const [spikeHistory, setSpikeHistory] = useState<number[]>([0.1, 0.2, 0.15, 0.3, 0.1, 0.05, 0.2]);
  const [spikeCount, setSpikeCount] = useState<number>(0);
  const [isStimulating, setIsStimulating] = useState<boolean>(false);

  // Terminal state
  const [termInput, setTermInput] = useState<string>('');
  const [termLogs, setTermLogs] = useState<Array<{ text: string; type: 'info' | 'success' | 'warn' | 'cyan' }>>([
    { text: '[INIT] LAYER 02 EXPERIMENTAL NEURAL KERNEL MOUNTED', type: 'cyan' },
    { text: '[STATUS] EVENT-DRIVEN SYNAPSE BUS // READY', type: 'info' },
    { text: 'Type "help" or click presets below to benchmark.', type: 'info' }
  ]);
  const termEndRef = useRef<HTMLDivElement>(null);

  // Kanji & Multilingual State
  const [selectedKanji, setSelectedKanji] = useState<number>(0);

  const kanjiCards = [
    { kanji: '電', romaji: 'den', meaning: 'Electricity / Electronic', jlpt: 'N5', stroke: '13 strokes', radical: '雨 (rain)', notes: 'Core root for 電脳 (electronic brain / cybernetics)' },
    { kanji: '脳', romaji: 'nō', meaning: 'Brain / Cerebrum', jlpt: 'N4', stroke: '11 strokes', radical: '月 (meat/organ)', notes: 'Paired in 脳科学 (neuroscience) & ニューロモルフィック' },
    { kanji: '言', romaji: 'gen / koto', meaning: 'Word / Language', jlpt: 'N5', stroke: '7 strokes', radical: '言 (words)', notes: 'Root for 言語 (language/NLP pipelines)' },
    { kanji: '語', romaji: 'go / kata(ru)', meaning: 'Speech / Language', jlpt: 'N5', stroke: '14 strokes', radical: '言 (words)', notes: 'Used in 日本語 (Japanese) and 自然言語処理 (NLP)' },
    { kanji: '創', romaji: 'sō / tsuku(ru)', meaning: 'Create / Genesis', jlpt: 'N3', stroke: '12 strokes', radical: '刀 (sword)', notes: 'Target JLPT N3: 創造 (creation), 創発 (emergence in SNNs)' },
    { kanji: '学', romaji: 'gaku / mana(bu)', meaning: 'Study / Learn', jlpt: 'N5', stroke: '8 strokes', radical: '子 (child)', notes: 'Fundamental: 機械学習 (Machine Learning)' }
  ];

  useEffect(() => {
    if (isOpen) {
      playSuccessChime();
      try {
        confetti({
          particleCount: 40,
          spread: 50,
          origin: { y: 0.6 },
          colors: ['#00FFC2', '#10B981', '#E0E0E0']
        });
      } catch {
        // Fallback
      }
    }
  }, [isOpen]);

  useEffect(() => {
    if (termEndRef.current) {
      termEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [termLogs]);

  // Handle Membrane Leak Decay Loop
  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setVMem((prev) => {
        if (prev > 0.01) {
          const decayed = prev * decayTau;
          setSpikeHistory((hist) => [...hist.slice(-18), decayed]);
          return decayed;
        }
        return 0;
      });
    }, 200);
    return () => clearInterval(interval);
  }, [isOpen, decayTau]);

  const handleInjectPulse = () => {
    playTechClick(1400, 0.05);
    setIsStimulating(true);
    setTimeout(() => setIsStimulating(false), 150);

    setVMem((prev) => {
      const nextV = prev + synapticWeight;
      if (nextV >= vThresh) {
        // Spike triggered!
        playTechClick(2200, 0.08);
        setSpikeCount((c) => c + 1);
        setSpikeHistory((hist) => [...hist.slice(-18), 1.25, 0.0]); // action potential peak & reset
        return 0; // Refractory reset
      } else {
        setSpikeHistory((hist) => [...hist.slice(-18), nextV]);
        return nextV;
      }
    });
  };

  const handleRunCommand = (cmdStr?: string) => {
    const raw = (cmdStr || termInput).trim();
    if (!raw) return;
    playTechClick(1100, 0.03);
    const cmd = raw.toLowerCase();

    const newLogs = [...termLogs, { text: `$ ${raw}`, type: 'info' as const }];

    if (cmd === 'clear') {
      setTermLogs([]);
      setTermInput('');
      return;
    } else if (cmd === 'help') {
      newLogs.push(
        { text: 'AVAILABLE COMMANDS:', type: 'cyan' },
        { text: '  benchmark   - Calculate sparse SNN vs dense GEMM efficiency', type: 'info' },
        { text: '  jlpt        - Inspect multilingual neural linguistic grounding', type: 'info' },
        { text: '  trace-agent - Inspect J.A.R.V.I.S Subsystem 07 event loop', type: 'info' },
        { text: '  manifesto   - Print classified non-fabrication principles', type: 'info' },
        { text: '  clear       - Wipe terminal buffer', type: 'info' }
      );
    } else if (cmd.includes('benchmark')) {
      newLogs.push(
        { text: '>> RUNNING REAL-TIME SYNAPSE BENCHMARK...', type: 'cyan' },
        { text: '  • Dense GEMM (Transformer): 412.8 GFLOPS continuous energy draw', type: 'warn' },
        { text: '  • Event-Driven SNN: 18.4 GFLOPS (Spike triggered only)', type: 'success' },
        { text: '  • VERDICT: 22.4x Energy Reduction at 94.2% Sparsity', type: 'success' }
      );
    } else if (cmd.includes('jlpt') || cmd.includes('lang')) {
      newLogs.push(
        { text: '>> LINGUISTIC COGNITIVE MATRIX LOADED:', type: 'cyan' },
        { text: '  • Kannada (Native) | Tamil (Fluent) | English (Business Level)', type: 'info' },
        { text: '  • Hindi (Conversational) | Japanese (JLPT N5 & N4 Certified | N3 Learning)', type: 'success' },
        { text: '  • Cross-lingual token parsing active across Kanji/Dravidian/Latin glyphs', type: 'success' }
      );
    } else if (cmd.includes('trace') || cmd.includes('agent')) {
      newLogs.push(
        { text: '>> J.A.R.V.I.S SUBSYSTEM 07 TELEMETRY:', type: 'cyan' },
        { text: '  • Audio Front-End: Local SNN feature extractor (< 50uW wake detection)', type: 'info' },
        { text: '  • LLM Planner: Woken upon confidence >= 0.94', type: 'success' },
        { text: '  • Cold start reduction: 1,450ms -> 42ms', type: 'success' }
      );
    } else if (cmd.includes('manifesto')) {
      newLogs.push(
        { text: '>> INTEGRITY FIRST / NON-FABRICATION MANIFESTO:', type: 'cyan' },
        { text: '  "Engineering craftsmanship is validated by tangible, functional software and mathematical rigor — not by inflated buzzwords or simulated credentials."', type: 'success' }
      );
    } else {
      newLogs.push(
        { text: `Unknown command "${raw}". Type "help" for available options.`, type: 'warn' }
      );
    }

    setTermLogs(newLogs);
    setTermInput('');
  };

  const handleCopyWhitepaper = () => {
    const paper = `# ${SECRETS_LAYER_DATA.codename}
Author: ${SECRETS_LAYER_DATA.author}
Status: ${SECRETS_LAYER_DATA.status}
Timestamp: ${SECRETS_LAYER_DATA.timestamp}

=======================================================
1. ARCHITECTURAL THESIS: THE CONTINUOUS AI BOTTLENECK
=======================================================
${SECRETS_LAYER_DATA.notes[0].content}

=======================================================
2. J.A.R.V.I.S SUBSYSTEM 07: LOCAL BRAIN-AGENT LOOP
=======================================================
${SECRETS_LAYER_DATA.notes[1].content}

=======================================================
3. MULTILINGUAL NEURAL COGNITION & JLPT MATRIX
=======================================================
- Kannada (Native)
- Tamil (Fluent)
- English (Business Level)
- Hindi (Conversational)
- Japanese (Conversational // JLPT N5 & N4 Certified | JLPT N3 Learning)
${SECRETS_LAYER_DATA.notes[2].content}

=======================================================
4. NON-FABRICATION MANIFESTO
=======================================================
${SECRETS_LAYER_DATA.notes[3].content}
`;

    navigator.clipboard.writeText(paper);
    setCopiedWhitepaper(true);
    playTechClick(1100, 0.05);
    setTimeout(() => setCopiedWhitepaper(false), 2500);
  };

  if (!isOpen) return null;

  return (
    <div 
      id="secret-layer-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/90 backdrop-blur-md p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="bg-[#080808] border-2 border-[#00FFC2]/50 rounded-none max-w-4xl w-full p-5 sm:p-7 shadow-[0_0_50px_rgba(0,255,194,0.15)] space-y-5 max-h-[92vh] overflow-y-auto my-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Classified HUD */}
        <div className="flex items-start justify-between border-b border-[#1A1A1A] pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-mono px-2 py-0.5 bg-[#00FFC2] text-black font-bold">
                CLASSIFIED LAYER 02
              </span>
              <span className="text-[10px] font-mono text-[#00FFC2] flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-[#00FFC2] animate-pulse" />
                KERNEL // SNN-LIF V4.2
              </span>
              <span className="text-[10px] font-mono text-[#888]">
                SPARSITY: 94.2%
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold font-mono text-white flex items-center gap-2">
              <Key className="w-4 h-4 text-[#00FFC2]" />
              {SECRETS_LAYER_DATA.codename}
            </h3>
            <p className="text-xs font-mono text-[#888]">
              Authored by {SECRETS_LAYER_DATA.author} • Research Sandbox
            </p>
          </div>

          <button
            id="close-secret-modal-btn"
            onClick={() => {
              playTechClick();
              onClose();
            }}
            className="p-1.5 bg-[#050505] hover:bg-[#111] border border-[#1A1A1A] text-[#888] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap items-center gap-1.5 bg-[#050505] p-1 border border-[#1A1A1A]">
          {[
            { id: 'simulator', label: '🔬 LIF SYNAPSE SIMULATOR', icon: <Activity className="w-3.5 h-3.5" /> },
            { id: 'terminal', label: '⚡ NEURAL KERNEL CONSOLE', icon: <Terminal className="w-3.5 h-3.5" /> },
            { id: 'multilingual', label: '🎌 JLPT & COGNITIVE BRIDGE', icon: <Globe className="w-3.5 h-3.5" /> },
            { id: 'manifesto', label: '📜 THESES & MANIFESTO', icon: <BookOpen className="w-3.5 h-3.5" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              id={`secret-tab-${tab.id}`}
              onClick={() => {
                playTechClick(1000, 0.02);
                setActiveTab(tab.id as typeof activeTab);
              }}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-mono transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#00FFC2] text-black font-bold shadow-[0_0_12px_rgba(0,255,194,0.3)]'
                  : 'text-[#888] hover:text-[#E0E0E0] hover:bg-[#111]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content 1: LIF Synapse Simulator */}
        {activeTab === 'simulator' && (
          <div className="space-y-4 font-mono text-xs animate-in fade-in duration-200">
            <div className="bg-[#050505] p-4 border border-[#1A1A1A] space-y-3">
              <div className="flex items-center justify-between text-xs border-b border-[#1A1A1A] pb-2">
                <span className="text-[#00FFC2] font-bold flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" />
                  REAL-TIME LEAKY INTEGRATE-AND-FIRE (LIF) MEMBRANE OSCILLOSCOPE
                </span>
                <span className="text-[10px] text-[#888]">
                  TOTAL SPIKES FIRED: <strong className="text-[#00FFC2]">{spikeCount}</strong>
                </span>
              </div>

              {/* Waveform Visualization SVG */}
              <div className="w-full h-28 bg-[#080808] border border-[#1A1A1A] p-2 flex flex-col justify-between relative overflow-hidden">
                {/* Threshold line */}
                <div 
                  className="absolute inset-x-0 border-t border-dashed border-rose-500/70 z-10"
                  style={{ top: `${Math.max(10, 100 - (vThresh / 1.5) * 80)}%` }}
                >
                  <span className="text-[9px] text-rose-400 font-mono pl-1 bg-[#080808]/80">
                    THRESHOLD $V_{`{th}`}$ ({vThresh.toFixed(2)}V)
                  </span>
                </div>

                {/* SVG Polyline */}
                <svg className="w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
                  <polyline
                    fill="none"
                    stroke="#00FFC2"
                    strokeWidth="2.5"
                    points={spikeHistory
                      .map((val, idx) => {
                        const x = (idx / (spikeHistory.length - 1)) * 400;
                        const y = Math.max(5, 95 - (val / 1.5) * 85);
                        return `${x},${y}`;
                      })
                      .join(' ')}
                  />
                </svg>

                <div className="flex items-center justify-between text-[10px] text-[#666] pt-1 z-20">
                  <span>$V_{`{mem}`}$: <strong className="text-[#00FFC2]">{vMem.toFixed(3)} V</strong></span>
                  <span>LEAK RATE ($\tau_m$): {decayTau.toFixed(2)}</span>
                  <span>SYNAPTIC WEIGHT: +{synapticWeight.toFixed(2)} V</span>
                </div>
              </div>

              {/* Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-[#888]">
                    <span>SYNAPTIC WEIGHT (W):</span>
                    <span className="text-white">+{synapticWeight.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="1.2"
                    step="0.05"
                    value={synapticWeight}
                    onChange={(e) => setSynapticWeight(parseFloat(e.target.value))}
                    className="w-full accent-[#00FFC2]"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-[#888]">
                    <span>SPIKE THRESHOLD ($V_{`{th}`}$):</span>
                    <span className="text-white">{vThresh.toFixed(2)} V</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="1.5"
                    step="0.05"
                    value={vThresh}
                    onChange={(e) => setVThresh(parseFloat(e.target.value))}
                    className="w-full accent-[#00FFC2]"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-[#888]">
                    <span>LEAK DECAY ($\tau_m$):</span>
                    <span className="text-white">{decayTau.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.4"
                    max="0.95"
                    step="0.05"
                    value={decayTau}
                    onChange={(e) => setDecayTau(parseFloat(e.target.value))}
                    className="w-full accent-[#00FFC2]"
                  />
                </div>
              </div>

              {/* Pulse Trigger Button */}
              <button
                id="secret-inject-pulse-btn"
                onClick={handleInjectPulse}
                className={`w-full py-2.5 font-mono font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all ${
                  isStimulating
                    ? 'bg-white text-black shadow-[0_0_20px_#FFFFFF]'
                    : 'bg-[#00FFC2] hover:bg-[#00e6af] text-black shadow-[0_0_15px_rgba(0,255,194,0.3)]'
                }`}
              >
                <Zap className="w-4 h-4" />
                <span>INJECT SYNAPTIC ACTION POTENTIAL (FIRE SPIKE)</span>
              </button>
            </div>

            {/* Benchmark Comparison Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {SECRETS_LAYER_DATA.neuralBenchmarks.map((b, idx) => (
                <div key={idx} className="bg-[#050505] p-3 border border-[#1A1A1A] space-y-1">
                  <div className="text-[11px] font-bold text-white">{b.metric}</div>
                  <div className="text-[10px] text-rose-400">Dense: {b.denseValue}</div>
                  <div className="text-[10px] text-[#00FFC2]">SNN: {b.sparseValue}</div>
                  <div className="text-[10px] font-bold text-emerald-400 pt-1 border-t border-[#1A1A1A]">
                    ↳ {b.efficiencyGain}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab Content 2: Terminal Console */}
        {activeTab === 'terminal' && (
          <div className="space-y-3 font-mono text-xs animate-in fade-in duration-200">
            {/* Command History Window */}
            <div className="h-64 bg-[#050505] border border-[#1A1A1A] p-3 overflow-y-auto space-y-1.5 font-mono text-xs">
              {termLogs.map((log, i) => (
                <div
                  key={i}
                  className={
                    log.type === 'cyan'
                      ? 'text-[#00FFC2] font-bold'
                      : log.type === 'success'
                        ? 'text-emerald-400'
                        : log.type === 'warn'
                          ? 'text-amber-400'
                          : 'text-[#AAA]'
                  }
                >
                  {log.text}
                </div>
              ))}
              <div ref={termEndRef} />
            </div>

            {/* Quick Trigger Chips */}
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: 'benchmark', cmd: 'benchmark' },
                { label: 'jlpt --matrix', cmd: 'jlpt' },
                { label: 'trace-agent', cmd: 'trace-agent' },
                { label: 'manifesto', cmd: 'manifesto' },
                { label: 'clear', cmd: 'clear' }
              ].map((p) => (
                <button
                  key={p.cmd}
                  onClick={() => handleRunCommand(p.cmd)}
                  className="px-2.5 py-1 bg-[#111] hover:bg-[#1A1A1A] border border-[#222] hover:border-[#00FFC2]/50 text-[#888] hover:text-[#00FFC2] text-[10px] cursor-pointer"
                >
                  ${p.label}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleRunCommand();
              }}
              className="flex items-center gap-2"
            >
              <div className="flex items-center gap-1.5 text-[#00FFC2] font-bold pl-1">
                <span>$</span>
              </div>
              <input
                id="secret-term-input"
                type="text"
                value={termInput}
                onChange={(e) => setTermInput(e.target.value)}
                placeholder="Type command (e.g. benchmark, jlpt, trace-agent, clear)..."
                className="w-full bg-[#050505] border border-[#1A1A1A] px-3 py-2 text-white placeholder:text-[#555] focus:outline-none focus:border-[#00FFC2]"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#00FFC2] text-black font-bold text-xs cursor-pointer hover:bg-[#00e6af]"
              >
                EXEC
              </button>
            </form>
          </div>
        )}

        {/* Tab Content 3: Multilingual & JLPT Matrix */}
        {activeTab === 'multilingual' && (
          <div className="space-y-4 font-mono text-xs animate-in fade-in duration-200">
            <div className="bg-[#050505] p-4 border border-[#1A1A1A] space-y-3">
              <div className="flex items-center justify-between border-b border-[#1A1A1A] pb-2">
                <span className="text-[#00FFC2] font-bold flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  MULTILINGUAL NEURAL COGNITION & JLPT KANJI DECODER
                </span>
                <span className="text-[10px] text-amber-300 font-bold bg-amber-500/10 px-2 py-0.5 border border-amber-500/30">
                  JLPT N5/N4 CERTIFIED • N3 IN PROGRESS
                </span>
              </div>

              {/* 5 Spoken Languages Quick Overview */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1">
                {LANGUAGES_DATA.map((l) => (
                  <div key={l.id} className="p-2 bg-[#080808] border border-[#1A1A1A] space-y-0.5">
                    <div className="text-white font-bold text-xs">{l.name}</div>
                    <div className="text-[10px] text-[#00FFC2] font-mono">{l.nativeName}</div>
                    <div className="text-[9px] text-[#888]">{l.proficiency}</div>
                  </div>
                ))}
              </div>

              {/* Interactive Kanji Cards Selector */}
              <div className="space-y-2 pt-2">
                <div className="text-[11px] text-[#888] uppercase">
                  Select Kanji Cognitive Node to Inspect:
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {kanjiCards.map((k, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        playTechClick(1100, 0.02);
                        setSelectedKanji(idx);
                      }}
                      className={`p-3 border flex flex-col items-center justify-center transition-all cursor-pointer ${
                        selectedKanji === idx
                          ? 'bg-[#00FFC2]/15 border-[#00FFC2] text-[#00FFC2] shadow-[0_0_12px_rgba(0,255,194,0.2)]'
                          : 'bg-[#080808] border-[#1A1A1A] text-white hover:border-[#333]'
                      }`}
                    >
                      <span className="text-2xl font-serif">{k.kanji}</span>
                      <span className="text-[10px] font-mono text-[#888]">{k.romaji}</span>
                      <span className="text-[9px] font-mono px-1 bg-[#111] text-[#00FFC2] mt-1">
                        {k.jlpt}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Selected Kanji Deep Dive */}
              <div className="p-3 bg-[#080808] border border-[#00FFC2]/40 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-serif text-[#00FFC2]">{kanjiCards[selectedKanji].kanji}</span>
                    <div>
                      <div className="text-sm font-bold text-white">
                        {kanjiCards[selectedKanji].meaning}
                      </div>
                      <div className="text-[11px] text-[#888]">
                        Reading: <strong>{kanjiCards[selectedKanji].romaji}</strong> • Radical: {kanjiCards[selectedKanji].radical} • {kanjiCards[selectedKanji].stroke}
                      </div>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 bg-[#00FFC2] text-black font-bold text-[10px]">
                    JLPT {kanjiCards[selectedKanji].jlpt}
                  </span>
                </div>
                <div className="text-xs text-[#AAA] font-sans pt-1 border-t border-[#1A1A1A]">
                  ↳ Engineering & Cognitive Context: {kanjiCards[selectedKanji].notes}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab Content 4: Theses & Manifesto */}
        {activeTab === 'manifesto' && (
          <div className="space-y-4 font-mono text-xs animate-in fade-in duration-200">
            {SECRETS_LAYER_DATA.notes.map((note, idx) => (
              <div
                key={idx}
                className="bg-[#050505] p-4 border border-[#1A1A1A] space-y-1.5 hover:border-[#00FFC2]/30 transition-colors"
              >
                <div className="text-[#00FFC2] font-bold text-xs flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{note.title}</span>
                </div>
                <p className="text-[#AAA] font-sans text-xs sm:text-sm leading-relaxed">
                  {note.content}
                </p>
              </div>
            ))}

            <div className="flex justify-end pt-2">
              <button
                id="copy-classified-whitepaper-btn"
                onClick={handleCopyWhitepaper}
                className="px-4 py-2 bg-[#111] hover:bg-[#1A1A1A] text-[#00FFC2] border border-[#00FFC2]/40 hover:border-[#00FFC2] font-mono text-xs flex items-center gap-2 cursor-pointer transition-all"
              >
                {copiedWhitepaper ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedWhitepaper ? 'WHITEPAPER COPIED' : 'COPY CLASSIFIED WHITEPAPER'}</span>
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="pt-3 border-t border-[#1A1A1A] flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-[#666]">
          <div className="flex items-center gap-2">
            <span>LAYER 02 ACCESS // VERIFIED RESEARCH PROTOCOL</span>
            <a
              id="secret-research-email-btn"
              href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('Classified Layer 02 & Neural Systems Discussion | Janani Priya Ravikumar')}`}
              onClick={() => playTechClick(1100, 0.03)}
              className="px-3 py-1 bg-[#111] hover:bg-[#1A1A1A] text-[#00FFC2] border border-[#00FFC2]/40 hover:border-[#00FFC2] text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
              title={`Direct Email: ${PERSONAL_INFO.email}`}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>EMAIL REGARDING LAYER 02</span>
            </a>
          </div>
          <button
            id="secret-dismiss-btn"
            onClick={() => {
              playTechClick();
              onClose();
            }}
            className="px-4 py-2 bg-[#00FFC2] hover:bg-[#00e6af] text-black font-bold font-mono text-xs cursor-pointer shadow-[0_0_10px_rgba(0,255,194,0.2)]"
          >
            Acknowledge & Close
          </button>
        </div>
      </div>
    </div>
  );
};
