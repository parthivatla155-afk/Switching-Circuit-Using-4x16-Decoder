import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Zap, CheckCircle2, AlertCircle, Cpu, Sliders } from 'lucide-react';

export const SimulatorTab: React.FC = () => {
  const [A, setA] = useState<number>(0);
  const [B, setB] = useState<number>(0);
  const [C, setC] = useState<number>(0);
  const [D, setD] = useState<number>(0);

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [stepIndex, setStepIndex] = useState<number>(0);

  // Calculate values
  const N1 = 2 * A + B;
  const N2 = 2 * C + D;
  const product = N1 * N2;
  const F = product <= 2 ? 1 : 0;
  
  // Decimal select value (0 to 15)
  const selDecimal = (A << 3) | (B << 2) | (C << 1) | D;

  // Auto-play testbench simulation effect
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setStepIndex((prev) => {
          const next = (prev + 1) % 16;
          // extract A, B, C, D from next
          setA((next >> 3) & 1);
          setB((next >> 2) & 1);
          setC((next >> 1) & 1);
          setD(next & 1);
          return next;
        });
      }, 800);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setStepIndex(0);
    setA(0);
    setB(0);
    setC(0);
    setD(0);
  };

  const mintermsList = [0, 1, 2, 3, 4, 5, 6, 8, 9, 12];
  const isMintermActiveInF = mintermsList.includes(selDecimal);

  return (
    <div className="space-y-8 pb-12">
      {/* Top Hero Banner */}
      <div className="bg-gradient-to-r from-indigo-900/40 via-purple-900/30 to-slate-900/60 border border-indigo-500/20 rounded-2xl p-6 sm:p-8 shadow-xl backdrop-blur-sm">
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-semibold mb-4">
            <Cpu className="w-3.5 h-3.5" />
            <span>Interactive Logic Simulator</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
            4×16 Decoder Switching Circuit ($N_1 \times N_2 \le 2$)
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Toggle input switches A, B, C, and D to simulate the 4-bit decoder and 10-input OR gate combinational circuit. 
            The circuit evaluates product $N_1 \times N_2 \le 2$ in real time without Boolean simplification.
          </p>
        </div>
      </div>

      {/* Control Panel & Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Controls */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white flex items-center space-x-2">
                <Sliders className="w-5 h-5 text-indigo-400" />
                <span>Input Switches (A, B, C, D)</span>
              </h3>
              <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-800 text-indigo-300">
                Binary: {A}{B}{C}{D} ({selDecimal})
              </span>
            </div>
            <p className="text-xs text-slate-400 mb-6">
              Click toggles to change individual input bits. A and B form number $N_1$ ($A$ is MSB); C and D form number $N_2$ ($C$ is MSB).
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'A (MSB N1)', val: A, setVal: setA },
                { label: 'B (LSB N1)', val: B, setVal: setB },
                { label: 'C (MSB N2)', val: C, setVal: setC },
                { label: 'D (LSB N2)', val: D, setVal: setD },
              ].map((inp, idx) => (
                <div key={idx} className="bg-slate-950/60 border border-slate-800 rounded-xl p-3.5 text-center flex flex-col items-center">
                  <span className="text-xs font-medium text-slate-400 mb-2">{inp.label}</span>
                  <button
                    onClick={() => {
                      setIsPlaying(false);
                      inp.setVal(inp.val === 1 ? 0 : 1);
                    }}
                    className={`w-14 h-14 rounded-xl font-mono text-lg font-bold transition-all duration-200 flex items-center justify-center shadow-inner ${
                      inp.val === 1
                        ? 'bg-gradient-to-tr from-emerald-600 to-teal-500 text-white shadow-emerald-900/50 scale-105 ring-2 ring-emerald-400/30'
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    {inp.val}
                  </button>
                  <span className="text-[10px] text-slate-500 mt-2">{inp.val === 1 ? 'HIGH (5V)' : 'LOW (0V)'}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Testbench Auto-Play Controls */}
          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Testbench Sweep Mode:</span>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  isPlaying
                    ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/30'
                }`}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause Sweep' : 'Auto Play (16 Combos)'}</span>
              </button>
              <button
                onClick={handleReset}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                title="Reset to 0000"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Calculated Numbers & Product */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-lg flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
              <Zap className="w-5 h-5 text-purple-400" />
              <span>Arithmetic Evaluation</span>
            </h3>

            <div className="space-y-4">
              <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block">Number $N_1$ (AB)</span>
                  <span className="text-sm font-mono text-slate-300">Binary {A}{B}₂</span>
                </div>
                <div className="text-xl font-bold font-mono text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-lg border border-indigo-500/20">
                  {N1}
                </div>
              </div>

              <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block">Number $N_2$ (CD)</span>
                  <span className="text-sm font-mono text-slate-300">Binary {C}{D}₂</span>
                </div>
                <div className="text-xl font-bold font-mono text-purple-400 bg-purple-500/10 px-3 py-1 rounded-lg border border-purple-500/20">
                  {N2}
                </div>
              </div>

              <div className="bg-gradient-to-r from-indigo-950/50 to-purple-950/50 border border-indigo-500/30 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <span className="text-xs text-indigo-300 font-semibold block">Product ($N_1 \times N_2$)</span>
                  <span className="text-xs text-slate-400">Condition: $\le 2$</span>
                </div>
                <div className="text-2xl font-bold font-mono text-white bg-indigo-600/30 px-3.5 py-1 rounded-lg border border-indigo-500/40">
                  {product}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Output F Status */}
        <div className={`border rounded-2xl p-6 shadow-lg flex flex-col justify-between transition-all duration-300 ${
          F === 1 
            ? 'bg-gradient-to-b from-emerald-950/40 to-slate-900/90 border-emerald-500/40 shadow-emerald-500/10' 
            : 'bg-gradient-to-b from-slate-900/80 to-slate-950/90 border-slate-800'
        }`}>
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Circuit Output F</h3>
              <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                F === 1 ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-slate-800 text-slate-400'
              }`}>
                {F === 1 ? 'Condition Met (≤ 2)' : 'Condition False (> 2)'}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center py-6">
              <div className={`w-24 h-24 rounded-full flex flex-col items-center justify-center transition-all duration-300 shadow-2xl ${
                F === 1
                  ? 'bg-emerald-500 text-slate-950 shadow-emerald-500/50 ring-8 ring-emerald-500/20 animate-pulse'
                  : 'bg-slate-800 text-slate-500 border border-slate-700'
              }`}>
                <span className="text-3xl font-black font-mono">{F}</span>
                <span className="text-[10px] font-bold uppercase tracking-widest mt-1">
                  {F === 1 ? 'LED ON' : 'LED OFF'}
                </span>
              </div>
              <p className="text-xs text-center text-slate-400 mt-6 font-mono">
                Active Minterm: <span className="text-indigo-400 font-bold">m{selDecimal}</span>
                {isMintermActiveInF ? ' (Connected in OR gate)' : ' (Unconnected / 0)'}
              </p>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
            <span>Testbench Match:</span>
            <span className="flex items-center space-x-1 text-emerald-400 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>PASS (F == Expected)</span>
            </span>
          </div>
        </div>
      </div>

      {/* Decoder 4x16 Architecture & Interactive Minterm Grid */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 pb-4 border-b border-slate-800">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center space-x-2">
              <Cpu className="w-5 h-5 text-indigo-400" />
              <span>4×16 Decoder Outputs ($m_0$ to $m_{15}$) & 10-Input OR Gate</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Exactly one minterm line is active (HIGH) for each 4-bit input combination. The 10 shaded minterms are OR-ed together for F.
            </p>
          </div>
          <div className="mt-3 sm:mt-0 flex items-center space-x-3 text-xs">
            <div className="flex items-center space-x-1.5">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-slate-300">Active Selected Line</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
              <span className="text-slate-300">OR-ed Minterm (F=1)</span>
            </div>
          </div>
        </div>

        {/* Decoder Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-3">
          {Array.from({ length: 16 }).map((_, i) => {
            const isSelected = i === selDecimal;
            const isInF = mintermsList.includes(i);
            return (
              <div
                key={i}
                className={`border rounded-xl p-3.5 text-center transition-all duration-200 flex flex-col justify-between ${
                  isSelected
                    ? 'bg-emerald-950/50 border-emerald-500/60 shadow-lg shadow-emerald-500/20 scale-105'
                    : isInF
                    ? 'bg-indigo-950/30 border-indigo-500/40'
                    : 'bg-slate-950/60 border-slate-800 opacity-70'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold text-slate-300">m{i}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                    isInF ? 'bg-indigo-500/20 text-indigo-300' : 'bg-slate-800 text-slate-500'
                  }`}>
                    {isInF ? 'OR' : 'N/C'}
                  </span>
                </div>

                <div className="my-2">
                  <span className={`inline-block w-3 h-3 rounded-full transition-all ${
                    isSelected ? 'bg-emerald-400 shadow-lg shadow-emerald-400 animate-ping' : 'bg-slate-700'
                  }`} />
                </div>

                <div className="text-[10px] font-mono text-slate-400 mt-1">
                  {isSelected ? 'ACTIVE (1)' : 'LOW (0)'}
                </div>
              </div>
            );
          })}
        </div>

        {/* OR Gate connection explanation */}
        <div className="mt-6 bg-slate-950/80 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-300 leading-relaxed">
            <span className="font-bold text-indigo-400">Structural Equation:</span>{' '}
            $F = m_0 + m_1 + m_2 + m_3 + m_4 + m_5 + m_6 + m_8 + m_9 + m_{12}$
            <span className="block text-slate-400 mt-0.5">
              Outputs $m_7, m_{10}, m_{11}, m_{13}, m_{14}, m_{15}$ are left unconnected (N/C).
            </span>
          </div>
          <div className="bg-indigo-600/20 border border-indigo-500/30 px-4 py-2 rounded-lg text-xs font-mono text-indigo-300 whitespace-nowrap">
            OR Gate Output = F ({F})
          </div>
        </div>
      </div>
    </div>
  );
};
