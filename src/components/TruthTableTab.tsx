import React, { useState } from 'react';
import { TRUTH_TABLE_DATA, KMAP_DATA } from '../types';
import { Table, Search, Sparkles, Grid } from 'lucide-react';

export const TruthTableTab: React.FC = () => {
  const [filterMode, setFilterMode] = useState<'all' | 'ones' | 'zeros'>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const filteredRows = TRUTH_TABLE_DATA.filter((row) => {
    if (filterMode === 'ones' && row.F !== 1) return false;
    if (filterMode === 'zeros' && row.F !== 0) return false;
    if (searchTerm) {
      const query = searchTerm.toLowerCase();
      const matchCombo = `${row.A}${row.B}${row.C}${row.D}`.includes(query);
      const matchMinterm = row.minterm.toLowerCase().includes(query);
      const matchN1 = row.N1.toString().includes(query);
      const matchN2 = row.N2.toString().includes(query);
      return matchCombo || matchMinterm || matchN1 || matchN2;
    }
    return true;
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-900/40 via-indigo-900/30 to-slate-900/60 border border-purple-500/20 rounded-2xl p-6 sm:p-8 shadow-xl backdrop-blur-sm">
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-4">
            <Table className="w-3.5 h-3.5" />
            <span>Complete Combinational Analysis</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
            Truth Table & Karnaugh Map (K-Map)
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Examine all 16 input combinations for $N_1 \times N_2 \le 2$. The shaded rows correspond to minterms 
            $\sum m(0, 1, 2, 3, 4, 5, 6, 8, 9, 12)$ where output $F = 1$.
          </p>
        </div>
      </div>

      {/* Truth Table Section */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center space-x-2">
              <Table className="w-5 h-5 text-indigo-400" />
              <span>Table 5.1: Complete Truth Table of Switching Circuit</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Showing 16 input states, $N_1, N_2$, product values, expected output $F$, and active decoder lines.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search bit/minterm..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 w-48"
              />
            </div>

            {/* Filter Buttons */}
            <div className="flex items-center space-x-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setFilterMode('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  filterMode === 'all' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                All (16)
              </button>
              <button
                onClick={() => setFilterMode('ones')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  filterMode === 'ones' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                F = 1 (10)
              </button>
              <button
                onClick={() => setFilterMode('zeros')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  filterMode === 'zeros' ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                F = 0 (6)
              </button>
            </div>
          </div>
        </div>

        {/* Table Container */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/60 text-xs text-slate-400 uppercase tracking-wider font-mono">
                <th className="py-3 px-4">A</th>
                <th className="py-3 px-4">B</th>
                <th className="py-3 px-4">C</th>
                <th className="py-3 px-4">D</th>
                <th className="py-3 px-4">N₁</th>
                <th className="py-3 px-4">N₂</th>
                <th className="py-3 px-4">N₁ × N₂</th>
                <th className="py-3 px-4 font-bold text-indigo-400">F</th>
                <th className="py-3 px-4">Decoder Line</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono text-sm">
              {filteredRows.map((row) => (
                <tr
                  key={row.id}
                  className={`transition-colors hover:bg-slate-800/40 ${
                    row.isShaded ? 'bg-indigo-950/20 font-semibold' : 'text-slate-400'
                  }`}
                >
                  <td className="py-3 px-4 text-slate-200">{row.A}</td>
                  <td className="py-3 px-4 text-slate-200">{row.B}</td>
                  <td className="py-3 px-4 text-slate-200">{row.C}</td>
                  <td className="py-3 px-4 text-slate-200">{row.D}</td>
                  <td className="py-3 px-4 text-slate-300">{row.N1}</td>
                  <td className="py-3 px-4 text-slate-300">{row.N2}</td>
                  <td className="py-3 px-4 text-slate-300">{row.product}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded text-xs font-bold ${
                      row.F === 1 
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
                        : 'bg-slate-800 text-slate-500'
                    }`}>
                      {row.F}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-indigo-300">{row.minterm}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* K-Map Section */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 pb-4 border-b border-slate-800">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center space-x-2">
              <Grid className="w-5 h-5 text-purple-400" />
              <span>Table 3.2: Karnaugh Map (K-Map) & Boolean Minimization</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Cross-check verification using K-Map grouping for $F(A,B,C,D)$.
            </p>
          </div>
          <div className="bg-purple-600/20 border border-purple-500/30 px-3.5 py-1.5 rounded-xl text-xs font-mono text-purple-300">
            $F = A'B' + C'D' + A'C'D + A'CD' + B'C'D$
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* KMap Table Grid */}
          <div className="overflow-x-auto">
            <table className="w-full text-center border-collapse font-mono">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/60 text-xs text-slate-400">
                  <th className="p-3 border-r border-slate-800">AB \ CD</th>
                  <th className="p-3">00</th>
                  <th className="p-3">01</th>
                  <th className="p-3">11</th>
                  <th className="p-3">10</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {KMAP_DATA.map((row) => (
                  <tr key={row.ab} className="hover:bg-slate-800/30">
                    <td className="p-3 bg-slate-950/40 border-r border-slate-800 font-bold text-indigo-300">
                      {row.ab}
                    </td>
                    {['00', '01', '11', '10'].map((cd) => {
                      const val = (row.values as any)[cd];
                      return (
                        <td
                          key={cd}
                          className={`p-4 text-lg font-bold transition-all ${
                            val === 1
                              ? 'bg-indigo-950/40 text-emerald-400 shadow-inner'
                              : 'text-slate-600 bg-slate-950/20'
                          }`}
                        >
                          {val}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* KMap Explanations */}
          <div className="space-y-4">
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
              <h4 className="text-sm font-semibold text-white mb-2 flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>Why Use Decoder Over Simplification?</span>
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                While the K-map gives a minimized sum-of-products expression with 5 product terms, 
                the 4×16 decoder approach maps the truth table directly without any Boolean simplification. 
                Any modification to the condition $N_1 \times N_2 \le 2$ requires only changing the OR gate connections.
              </p>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
              <h4 className="text-sm font-semibold text-white mb-2">Minterm Sum Expression</h4>
              <p className="text-xs font-mono text-indigo-300">
                $F(A,B,C,D) = \sum m(0, 1, 2, 3, 4, 5, 6, 8, 9, 12)$
              </p>
              <p className="text-xs text-slate-400 mt-1">
                6 unselected minterms ($m_7, m_{10}, m_{11}, m_{13}, m_{14}, m_{15}$) yield product &gt; 2, hence $F = 0$.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
