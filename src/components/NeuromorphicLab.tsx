import React, { useState, useEffect, useMemo } from 'react';
import { 
  Activity, 
  Cpu, 
  Zap, 
  Sparkles, 
  Sliders, 
  Layers, 
  Info, 
  Flame, 
  TrendingUp,
  Mail
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Neuromorphic3DGraph } from './3d/Neuromorphic3DGraph';
import { playTechClick, playSpikePulse } from '../utils/audio';

export const NeuromorphicLab: React.FC = () => {
  // LIF Neuron Simulator State
  const [currentI, setCurrentI] = useState<number>(1.8); // Input Stimulus Current I
  const [tauM, setTauM] = useState<number>(10.0); // Membrane Time Constant Tau (ms)
  const [vThreshold, setVThreshold] = useState<number>(1.0); // Threshold Potential V_th (V)
  const [spikeCount, setSpikeCount] = useState<number>(0);

  // Compute LIF simulation waveform data points
  const waveformData = useMemo(() => {
    const dt = 0.5; // step in ms
    const totalTime = 100; // 100 ms window
    const points: { t: number; v: number; spiked: boolean }[] = [];

    let v = 0.0; // Rest potential = 0V
    let refractoryTimer = 0;
    let localSpikes = 0;

    for (let t = 0; t <= totalTime; t += dt) {
      if (refractoryTimer > 0) {
        v = 0.0;
        refractoryTimer -= dt;
        points.push({ t, v, spiked: false });
      } else {
        // Leaky Integrate-and-Fire equation: dV/dt = -(V - V_rest)/tau + (R * I)
        const dv = (-(v - 0.0) / tauM + currentI * 0.15) * dt;
        v += dv;

        if (v >= vThreshold) {
          // Spike triggered!
          localSpikes++;
          points.push({ t, v: vThreshold * 1.5, spiked: true });
          v = 0.0; // Reset
          refractoryTimer = 4.0; // 4ms absolute refractory period
        } else {
          points.push({ t, v, spiked: false });
        }
      }
    }
    return { points, localSpikes };
  }, [currentI, tauM, vThreshold]);

  useEffect(() => {
    setSpikeCount(waveformData.localSpikes);
  }, [waveformData]);

  return (
    <section id="neuromorphic-section" className="space-y-6">
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1A1A1A] pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#00FFC2] text-xs font-mono">
            <span className="w-1 h-1 bg-[#00FFC2]"></span>
            <span>NEUROMORPHIC COMPUTING LAB // RESEARCH & EXPLORATION</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-mono text-white tracking-tight">
            Brain-Inspired Spiking Neural Networks
          </h2>
          <p className="text-xs sm:text-sm text-[#888] max-w-2xl">
            Investigating event-driven temporal architectures, Leaky Integrate-and-Fire (LIF) biological dynamics, and ultra-low-power computing paradigms.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            id="neuromorphic-direct-email-btn"
            href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent('Neuromorphic & SNN Research Collaboration | Janani Priya Ravikumar')}`}
            onClick={() => playTechClick(1100, 0.03)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-none bg-[#050505] hover:bg-[#111] text-orange-400 border border-orange-500/40 hover:border-orange-400 text-xs font-mono transition-all cursor-pointer shadow-[0_0_10px_rgba(249,115,22,0.1)]"
            title={`Direct Email: ${PERSONAL_INFO.email}`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>EMAIL ABOUT RESEARCH</span>
          </a>
          <span className="text-xs font-mono px-3 py-1.5 rounded bg-orange-500/10 text-orange-400 border border-orange-500/30 font-bold">
            STATUS: RESEARCH INTEREST / EXPLORATION
          </span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: 3D Synaptic Graph & Paradigm Comparison */}
        <div className="lg:col-span-6 bg-[#080808] border border-[#1A1A1A] rounded-2xl p-6 flex flex-col justify-between space-y-6 shadow-xl">
          <div>
            <div className="flex items-center justify-between border-b border-[#1A1A1A] pb-3 mb-2">
              <span className="text-xs font-mono font-bold text-[#00FFC2] flex items-center gap-2">
                <Cpu className="w-4 h-4" />
                3D SYNAPTIC EVENT PROPAGATION
              </span>
              <span className="text-[10px] font-mono text-[#666]">
                TEMPORAL CODES // ACTIVE
              </span>
            </div>

            {/* 3D Canvas */}
            <Neuromorphic3DGraph firingRate={currentI * 0.8} isSpiking={spikeCount > 4} />
          </div>

          {/* Von Neumann vs Neuromorphic Table */}
          <div className="space-y-2 font-mono text-xs">
            <div className="text-[10px] text-[#666] uppercase tracking-wider">
              PARADIGM CONTRAST:
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-[#050505] p-3 rounded-xl border border-[#1A1A1A] space-y-1">
                <div className="text-sky-400 font-bold text-[11px]">VON NEUMANN / STANDARD AI</div>
                <ul className="text-[10px] text-[#888] space-y-1 font-sans">
                  <li>• Continuous GEMM activations</li>
                  <li>• Clock-driven synchronization</li>
                  <li>• High static power dissipation</li>
                  <li>• Memory & compute bottleneck</li>
                </ul>
              </div>

              <div className="bg-[#050505] p-3 rounded-xl border border-[#00FFC2]/30 space-y-1">
                <div className="text-[#00FFC2] font-bold text-[11px]">NEUROMORPHIC / SNN</div>
                <ul className="text-[10px] text-[#888] space-y-1 font-sans">
                  <li>• Sparse asynchronous 1-bit spikes</li>
                  <li>• Event-driven temporal processing</li>
                  <li>• Dynamic energy only on spike event</li>
                  <li>• Colocated synaptic memory & logic</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Interactive Leaky Integrate-and-Fire (LIF) Sandbox */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-[#080808] border border-[#1A1A1A] rounded-2xl p-6 space-y-5 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#1A1A1A] pb-3">
              <span className="text-xs font-mono font-bold text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[#00FFC2]" />
                INTERACTIVE LIF NEURON SIMULATOR
              </span>
              <div className="flex items-center gap-1.5 text-xs font-mono text-[#00FFC2]">
                <Zap className="w-3.5 h-3.5" />
                <span>{spikeCount} SPIKES / 100ms</span>
              </div>
            </div>

            {/* Differential Equation Formula Display */}
            <div className="bg-[#050505] p-3 rounded-xl border border-[#1A1A1A] font-mono text-[11px] text-[#E0E0E0] flex items-center justify-between">
              <div>
                <span className="text-[#666]">LIF Model: </span>
                <span className="text-[#00FFC2]">τ_m · (dV/dt) = -(V - V_rest) + R · I(t)</span>
              </div>
              <span className="text-[10px] text-[#00FFC2] bg-[#00FFC2]/10 px-2 py-0.5 rounded border border-[#00FFC2]/20 font-bold">
                LIF MODEL
              </span>
            </div>

            {/* Sliders for biological parameters */}
            <div className="space-y-4 font-mono text-xs">
              {/* Parameter 1: Stimulus Current I */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-[#888]">Input Current Stimulus I(t):</span>
                  <span className="text-[#00FFC2] font-bold">{currentI.toFixed(2)} nA</span>
                </div>
                <input
                  id="lif-slider-current"
                  type="range"
                  min="0.2"
                  max="4.0"
                  step="0.1"
                  value={currentI}
                  onChange={(e) => {
                    playTechClick(700 + parseFloat(e.target.value) * 100, 0.015);
                    setCurrentI(parseFloat(e.target.value));
                  }}
                  className="w-full h-1.5 bg-[#050505] rounded-lg appearance-none cursor-pointer accent-[#00FFC2]"
                />
              </div>

              {/* Parameter 2: Membrane Time Constant Tau */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-[#888]">Membrane Leak Time Constant (τ_m):</span>
                  <span className="text-sky-400 font-bold">{tauM.toFixed(1)} ms</span>
                </div>
                <input
                  id="lif-slider-tau"
                  type="range"
                  min="4.0"
                  max="25.0"
                  step="0.5"
                  value={tauM}
                  onChange={(e) => {
                    playTechClick(800, 0.015);
                    setTauM(parseFloat(e.target.value));
                  }}
                  className="w-full h-1.5 bg-[#050505] rounded-lg appearance-none cursor-pointer accent-sky-400"
                />
              </div>

              {/* Parameter 3: Spike Threshold V_th */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-[#888]">Action Potential Threshold (V_th):</span>
                  <span className="text-orange-400 font-bold">{vThreshold.toFixed(2)} V</span>
                </div>
                <input
                  id="lif-slider-threshold"
                  type="range"
                  min="0.5"
                  max="2.0"
                  step="0.05"
                  value={vThreshold}
                  onChange={(e) => {
                    playTechClick(900, 0.015);
                    setVThreshold(parseFloat(e.target.value));
                  }}
                  className="w-full h-1.5 bg-[#050505] rounded-lg appearance-none cursor-pointer accent-orange-400"
                />
              </div>
            </div>

            {/* Real-time Oscilloscope SVG Waveform */}
            <div className="bg-[#050505] rounded-xl p-4 border border-[#1A1A1A] space-y-2">
              <div className="flex items-center justify-between text-[10px] font-mono text-[#666]">
                <span>MEMBRANE POTENTIAL V(t) OSCILLOSCOPE TRACE</span>
                <span className="text-[#00FFC2]">100 ms WINDOW</span>
              </div>

              <div className="relative h-28 w-full border-b border-[#1A1A1A]">
                {/* Threshold Reference Line */}
                <div 
                  className="absolute inset-x-0 border-b border-dashed border-red-500/40 pointer-events-none"
                  style={{ bottom: `${Math.min((vThreshold / 2.0) * 100, 95)}%` }}
                >
                  <span className="absolute right-1 -top-3.5 text-[9px] font-mono text-red-400/70">
                    V_th ({vThreshold.toFixed(1)}V)
                  </span>
                </div>

                {/* SVG Curve */}
                <svg className="w-full h-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path
                    d={waveformData.points
                      .map((pt, i) => {
                        const x = (pt.t / 100) * 100;
                        const y = 100 - Math.min((pt.v / 2.0) * 100, 100);
                        return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                      })
                      .join(' ')}
                    fill="none"
                    stroke="#00FFC2"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono text-[#666] pt-1">
                <span>0 ms</span>
                <span className="text-[#666]">Refractory Period: 4ms</span>
                <span>100 ms</span>
              </div>
            </div>

            {/* Frameworks Explored */}
            <div className="pt-2 border-t border-[#1A1A1A] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="text-[#666]">EXPLORED FRAMEWORKS:</span>
              <div className="flex flex-wrap gap-1.5">
                {['snnTorch', 'Brian2', 'Lava', 'Norse', 'PyTorch SNNs'].map((fw) => (
                  <span key={fw} className="px-2 py-0.5 rounded bg-[#050505] text-[#00FFC2] border border-[#1A1A1A] text-[11px]">
                    {fw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
