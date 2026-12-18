import React from 'react';
import { CircuitBoard, Cpu, CheckCircle2, Zap, Layers, Info } from 'lucide-react';

export const HardwareTab: React.FC = () => {
  const icList = [
    {
      ic: '74LS154',
      function: '4-to-16 line decoder, active-low outputs',
      qty: 1,
      remarks: 'Enable inputs G1 and G2 tied to ground. IC input A is LSB, so circuit input D goes to IC input A, C to B, B to C and A to IC input D.'
    },
    {
      ic: '74LS30',
      function: '8-input positive-NAND gate',
      qty: 1,
      remarks: 'Six inputs connected to decoder outputs 7, 10, 11, 13, 14 and 15. The two spare inputs are tied to +5V.'
    },
    {
      ic: '74LS04',
      function: 'Hex inverter',
      qty: 1,
      remarks: 'One inverter used on the output of the NAND gate to give final output F.'
    }
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900/40 via-teal-900/30 to-slate-900/60 border border-emerald-500/20 rounded-2xl p-6 sm:p-8 shadow-xl backdrop-blur-sm">
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold mb-4">
            <CircuitBoard className="w-3.5 h-3.5" />
            <span>Appendix A: Hardware Realization</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
            Breadboard Implementation Using Standard TTL ICs
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            While simulated in VHDL, the switching circuit can be wired on a physical breadboard using commercial TTL ICs 
            (74LS154 decoder, 74LS30 8-input NAND gate, and 74LS04 hex inverter).
          </p>
        </div>
      </div>

      {/* ICs Table Card */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center space-x-2">
              <Cpu className="w-5 h-5 text-emerald-400" />
              <span>Table A.1: ICs Used for Breadboard Realization</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Commercial decoder ICs feature active-low outputs, optimized with a NAND gate and inverter.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/60 text-xs text-slate-400 uppercase tracking-wider font-mono">
                <th className="py-3 px-4">IC Part</th>
                <th className="py-3 px-4">Function</th>
                <th className="py-3 px-4">Qty</th>
                <th className="py-3 px-4">Wiring Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-sm">
              {icList.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-4 px-4 font-mono font-bold text-emerald-400">{item.ic}</td>
                  <td className="py-4 px-4 text-slate-200">{item.function}</td>
                  <td className="py-4 px-4 font-mono text-slate-300">{item.qty}</td>
                  <td className="py-4 px-4 text-xs text-slate-400 leading-relaxed">{item.remarks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Active-Low vs Active-High Explanation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
            <Info className="w-5 h-5 text-indigo-400" />
            <span>Active-Low Optimization Strategy</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
            Because commercial decoder ICs like the <strong className="text-white">74LS154</strong> provide <strong className="text-emerald-400">active-low outputs</strong> (where the selected minterm line goes LOW to <code className="text-indigo-300">0</code>), 
            we can optimize hardware gates significantly:
          </p>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>F is 0 only for the 6 minterms: 7, 10, 11, 13, 14, and 15.</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Therefore, $F$ is the AND of those six output pins (using De Morgan's Law with a NAND gate).</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Using the 6 zero-minterms in place of the 10 one-minterms allows a single 8-input 74LS30 NAND gate followed by an inverter to complete the circuit!</span>
            </li>
          </ul>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
              <Zap className="w-5 h-5 text-purple-400" />
              <span>Future FPGA & Hardware Deployment</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
              The VHDL design can also be synthesized and downloaded directly to an FPGA development board such as the <strong className="text-white">Basys 3</strong>.
            </p>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 flex items-center justify-between">
                <span className="text-slate-400">Inputs (A, B, C, D)</span>
                <span className="font-mono text-indigo-300">Connected to 4 slide switches</span>
              </div>
              <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 flex items-center justify-between">
                <span className="text-slate-400">Output F</span>
                <span className="font-mono text-emerald-300">Connected to on-board LED</span>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-800 text-xs text-slate-400 text-center">
            Requires an XDC constraints file mapping FPGA pin numbers.
          </div>
        </div>
      </div>
    </div>
  );
};
