import React, { useState } from 'react';
import { 
  Sparkles, 
  Terminal, 
  Cpu, 
  Send, 
  Play, 
  CheckCircle, 
  AlertCircle, 
  Layers, 
  Mic, 
  Database,
  ArrowRight,
  RefreshCw,
  Mail
} from 'lucide-react';
import { JARVIS_SPEC, PERSONAL_INFO } from '../data/portfolioData';
import { Jarvis3DReactor } from './3d/Jarvis3DReactor';
import { playTechClick, playSuccessChime } from '../utils/audio';

export const JarvisSection: React.FC = () => {
  const [activePipelineStep, setActivePipelineStep] = useState<number>(0);
  const [testPrompt, setTestPrompt] = useState<string>('Diagnose potential memory fragmentation in SNN layer');
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [simulationLog, setSimulationLog] = useState<string[]>([]);
  const [selectedPreset, setSelectedPreset] = useState<string>('DIAGNOSTICS');

  const presetQueries = [
    { label: 'DIAGNOSTICS', query: 'Analyze system memory and WebGL GPU buffer health' },
    { label: 'DATABASE QUERY', query: 'Retrieve high-priority citizen service requests from Oracle DB' },
    { label: 'NEUROMORPHIC SIM', query: 'Simulate Leaky Integrate-and-Fire spike waveform with 2.5nA stimulus' }
  ];

  const handleRunSimulation = (queryToRun?: string) => {
    const q = queryToRun || testPrompt;
    if (!q.trim()) return;

    setIsSimulating(true);
    setSimulationLog([]);
    playTechClick(800, 0.03);

    const stages = [
      `[INGEST] Audio/Text Stream Captured: "${q}"`,
      `[NLP/INTENT] Intent classified with 96.4% confidence`,
      `[LLM CORE] Reasoning loop executing tool dispatch sequence`,
      `[EXECUTION] Local sandbox tool completed task safely in 42ms`,
      `[SYNTHESIS] Output payload rendered to HUD canvas`
    ];

    stages.forEach((step, idx) => {
      setTimeout(() => {
        setActivePipelineStep(idx + 1);
        setSimulationLog((prev) => [...prev, step]);
        playTechClick(750 + idx * 80, 0.02);

        if (idx === stages.length - 1) {
          setIsSimulating(false);
          playSuccessChime();
        }
      }, (idx + 1) * 450);
    });
  };

  return (
    <section id="jarvis-section" className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1A1A1A] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#00FFC2] text-xs font-mono">
            <span className="w-1 h-1 bg-[#00FFC2]"></span>
            <span>FLAGSHIP ARCHITECTURE // AUTONOMOUS COMPUTING</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-mono text-white tracking-tight">
            J.A.R.V.I.S Intelligent Computing Core
          </h2>
          <p className="text-xs sm:text-sm text-[#888] max-w-2xl">
            {JARVIS_SPEC.tagline} — Designed with modular voice/text ingestion, local LLM reasoning, and sandboxed tool orchestration.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            id="jarvis-direct-email-btn"
            href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('J.A.R.V.I.S AI Architecture Inquiry | Janani Priya Ravikumar')}`}
            onClick={() => playTechClick(1100, 0.03)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-[#050505] hover:bg-[#111] text-[#00FFC2] border border-[#00FFC2]/40 hover:border-[#00FFC2] text-xs font-mono transition-all cursor-pointer shadow-[0_0_10px_rgba(0,255,194,0.1)]"
            title={`Direct Email: ${PERSONAL_INFO.email}`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>EMAIL ABOUT J.A.R.V.I.S</span>
          </a>
          <span className="text-xs font-mono px-3 py-1.5 rounded bg-[#00FFC2]/10 text-[#00FFC2] border border-[#00FFC2]/30 font-bold">
            STATUS: ACTIVE ENGINEERING SYSTEM
          </span>
        </div>
      </div>

      {/* Main Grid: 3D Reactor + Pipeline & Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: 3D Holographic Reactor HUD */}
        <div className="lg:col-span-5 bg-[#080808] border border-[#1A1A1A] rounded-2xl p-6 flex flex-col justify-between space-y-6 shadow-xl relative overflow-hidden">
          <div>
            <div className="flex items-center justify-between border-b border-[#1A1A1A] pb-3 mb-2">
              <span className="text-xs font-mono font-bold text-[#00FFC2] flex items-center gap-2">
                <Cpu className="w-4 h-4" />
                REASONING CORE
              </span>
              <span className="text-[10px] font-mono text-emerald-400">
                LOOP // {isSimulating ? 'TRANSMITTING' : 'IDLE'}
              </span>
            </div>

            {/* 3D Canvas */}
            <Jarvis3DReactor isProcessing={isSimulating} activeModuleIndex={activePipelineStep} />
          </div>

          {/* Module Verification Ledger */}
          <div className="space-y-2 font-mono text-xs">
            <div className="text-[10px] text-[#666] uppercase tracking-wider">
              VERIFIED SUBSYSTEM LEDGER:
            </div>
            <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
              {JARVIS_SPEC.moduleStatus.map((mod, idx) => (
                <div
                  key={idx}
                  className="bg-[#050505] p-2.5 rounded-lg border border-[#1A1A1A] flex items-center justify-between text-[11px]"
                >
                  <span className="text-[#888]">{mod.name}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                    mod.status === 'IMPLEMENTED'
                      ? 'bg-[#00FFC2]/10 text-[#00FFC2] border border-[#00FFC2]/30'
                      : mod.status === 'IN_DEVELOPMENT'
                      ? 'bg-sky-500/10 text-sky-300 border border-sky-500/30'
                      : 'bg-orange-500/10 text-orange-300 border border-orange-500/30'
                  }`}>
                    [{mod.status}]
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: 6-Stage Pipeline & Interactive Sandbox */}
        <div className="lg:col-span-7 space-y-6">
          {/* 6-Stage End-to-End Pipeline Visualization */}
          <div className="bg-[#080808] border border-[#1A1A1A] rounded-2xl p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#1A1A1A] pb-3">
              <span className="text-xs font-mono font-bold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#00FFC2]" />
                END-TO-END DATAFLOW PIPELINE
              </span>
              <span className="text-[10px] font-mono text-[#666]">
                6-STAGE PIPELINE
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 font-mono text-xs">
              {JARVIS_SPEC.pipeline.map((stage, idx) => {
                const isActive = activePipelineStep === stage.step;
                return (
                  <div
                    key={stage.step}
                    className={`p-3 rounded-xl border transition-all ${
                      isActive
                        ? 'bg-[#00FFC2]/10 border-[#00FFC2] text-[#00FFC2]'
                        : 'bg-[#050505] border-[#1A1A1A] text-[#888]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-bold mb-1">
                      <span>0{stage.step} // STAGE</span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#00FFC2] animate-ping" />}
                    </div>
                    <div className="font-bold text-xs text-white mb-1">{stage.name}</div>
                    <p className="text-[11px] text-[#666] font-sans leading-snug">{stage.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Intent Sandbox Simulator */}
          <div className="bg-[#080808] border border-[#1A1A1A] rounded-2xl p-6 space-y-4 shadow-xl font-mono text-xs">
            <div className="flex items-center justify-between border-b border-[#1A1A1A] pb-3">
              <span className="font-bold text-white flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#00FFC2]" />
                INTENT REASONING SANDBOX
              </span>
              <span className="text-[10px] text-emerald-400">INPUT DISPATCHER</span>
            </div>

            {/* Presets */}
            <div className="flex flex-wrap gap-2">
              {presetQueries.map((p) => (
                <button
                  key={p.label}
                  onClick={() => {
                    playTechClick();
                    setSelectedPreset(p.label);
                    setTestPrompt(p.query);
                    handleRunSimulation(p.query);
                  }}
                  className={`px-3 py-1.5 rounded text-[10px] transition-all cursor-pointer ${
                    selectedPreset === p.label
                      ? 'bg-[#00FFC2] text-black font-bold'
                      : 'bg-[#050505] text-[#888] border border-[#1A1A1A] hover:text-white'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <div className="flex gap-2">
              <input
                id="jarvis-prompt-input"
                type="text"
                value={testPrompt}
                onChange={(e) => setTestPrompt(e.target.value)}
                placeholder="Enter command or intent to simulate pipeline..."
                className="w-full bg-[#050505] border border-[#1A1A1A] rounded-xl px-4 py-2.5 text-[#E0E0E0] placeholder:text-[#666] focus:outline-none focus:border-[#00FFC2] text-xs transition-colors"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleRunSimulation();
                }}
              />

              <button
                id="jarvis-execute-btn"
                onClick={() => handleRunSimulation()}
                disabled={isSimulating}
                className="px-5 py-2.5 rounded-xl bg-[#00FFC2] hover:bg-[#00e6af] text-black font-bold flex items-center gap-1.5 shrink-0 transition-all disabled:opacity-50 cursor-pointer"
              >
                {isSimulating ? (
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current" />
                )}
                <span>EXEC</span>
              </button>
            </div>

            {/* Console Log Output */}
            <div className="bg-[#050505] p-3.5 rounded-xl border border-[#1A1A1A] space-y-1.5 text-[11px] font-mono min-h-28">
              <div className="text-[10px] text-[#666] uppercase border-b border-[#1A1A1A] pb-1">
                TELEMETRY CONSOLE FEED:
              </div>
              {simulationLog.length === 0 ? (
                <div className="text-[#666] italic py-2">
                  System ready. Select a preset query or input custom instruction to trace execution loop.
                </div>
              ) : (
                simulationLog.map((log, i) => (
                  <div key={i} className="text-[#00FFC2] flex items-center gap-2">
                    <span className="text-[#666]">»</span>
                    <span>{log}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
