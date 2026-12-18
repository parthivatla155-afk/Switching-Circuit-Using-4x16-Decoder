import React, { useState } from 'react';
import { Code, Copy, Check, Terminal, FileCode, Monitor } from 'lucide-react';

export const VhdCodeTab: React.FC = () => {
  const [copiedFile, setCopiedFile] = useState<string | null>(null);
  const [activeFile, setActiveFile] = useState<'decoder' | 'circuit' | 'tb'>('decoder');

  const vhdlFiles = {
    decoder: {
      name: 'decoder_4x16.vhd',
      title: '4×16 Decoder with Enable (Dataflow Style)',
      desc: 'Sets exactly one bit of the 16-bit output high according to the 4-bit select input when enabled.',
      code: `-- ----------------------------------------------------------------------------------
-- 4 x 16 decoder with enable (active high outputs), dataflow style
-- DLD project : switching circuit (N1 x N2 <= 2)
----------------------------------------------------------------------------------
library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity decoder_4x16 is
 Port ( en  : in STD_LOGIC;
        sel : in STD_LOGIC_VECTOR (3 downto 0);
        y   : out STD_LOGIC_VECTOR (15 downto 0));
end decoder_4x16;

architecture dataflow of decoder_4x16 is
 signal d : STD_LOGIC_VECTOR (15 downto 0);
begin
 with sel select
   d <= "0000000000000001" when "0000",
        "0000000000000010" when "0001",
        "0000000000000100" when "0010",
        "0000000000001000" when "0011",
        "0000000000010000" when "0100",
        "0000000000100000" when "0101",
        "0000000001000000" when "0110",
        "0000000010000000" when "0111",
        "0000000100000000" when "1000",
        "0000001000000000" when "1001",
        "0000010000000000" when "1010",
        "0000100000000000" when "1011",
        "0001000000000000" when "1100",
        "0010000000000000" when "1101",
        "0100000000000000" when "1110",
        "1000000000000000" when "1111",
        "0000000000000000" when others;

 y <= d when en = '1' else "0000000000000000";
end dataflow;`
    },
    circuit: {
      name: 'switching_circuit.vhd',
      title: 'Top Level Entity (Structural Style)',
      desc: 'Joins A, B, C, D into a 4-bit vector, connects to the decoder, and ORs required minterm outputs to give F.',
      code: `-- ----------------------------------------------------------------------------------
-- Switching circuit : F = 1 when N1 x N2 <= 2
-- N1 = A B (A is MSB), N2 = C D (C is MSB)
-- Built from one 4x16 decoder and an OR gate
-- Minterms where N1*N2 <= 2 : 0,1,2,3,4,5,6,8,9,12
----------------------------------------------------------------------------------
library IEEE;
use IEEE.STD_LOGIC_1164.ALL;

entity switching_circuit is
 Port ( A : in STD_LOGIC;
        B : in STD_LOGIC;
        C : in STD_LOGIC;
        D : in STD_LOGIC;
        F : out STD_LOGIC);
end switching_circuit;

architecture structural of switching_circuit is
 signal sel : STD_LOGIC_VECTOR (3 downto 0);
 signal m   : STD_LOGIC_VECTOR (15 downto 0);
begin
 sel <= A & B & C & D;

 U1 : entity work.decoder_4x16
   port map (en => '1', sel => sel, y => m);

 F <= m(0) or m(1) or m(2) or m(3) or m(4) or
      m(5) or m(6) or m(8) or m(9) or m(12);
end structural;`
    },
    tb: {
      name: 'tb_switching_circuit.vhd',
      title: 'Testbench (Dataflow Style)',
      desc: 'Applies all 16 input combinations via counter toggles (160ns total), compares F with expected product calculation, and maintains pass signal.',
      code: `-- ----------------------------------------------------------------------------------
-- Test bench for switching_circuit, dataflow style
-- A, B, C, D toggle like a 4-bit counter (D every 10 ns, A every 80 ns), so all
-- 16 combinations appear in 160 ns. "expected" is worked out from N1 x N2 and
-- "pass" stays 1 as long as F equals it.
----------------------------------------------------------------------------------
library IEEE;
use IEEE.STD_LOGIC_1164.ALL;
use IEEE.NUMERIC_STD.ALL;

entity tb_switching_circuit is
end tb_switching_circuit;

architecture sim of tb_switching_circuit is
 signal A, B, C, D : STD_LOGIC := '0';
 signal F          : STD_LOGIC;
 signal N1, N2     : STD_LOGIC_VECTOR (1 downto 0) := "00";
 signal expected   : STD_LOGIC;
 signal pass       : STD_LOGIC;
begin
 uut : entity work.switching_circuit
   port map (A => A, B => B, C => C, D => D, F => F);

 D <= not D after 10 ns;
 C <= not C after 20 ns;
 B <= not B after 40 ns;
 A <= not A after 80 ns;

 N1 <= A & B;
 N2 <= C & D;

 expected <= '1' when to_integer(unsigned(N1)) * to_integer(unsigned(N2)) <= 2
             else '0';

 pass <= '1' when F = expected else '0';
end sim;`
    }
  };

  const handleCopy = (code: string, fileName: string) => {
    navigator.clipboard.writeText(code);
    setCopiedFile(fileName);
    setTimeout(() => setCopiedFile(null), 2000);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900/40 via-indigo-900/30 to-slate-900/60 border border-blue-500/20 rounded-2xl p-6 sm:p-8 shadow-xl backdrop-blur-sm">
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs font-semibold mb-4">
            <FileCode className="w-3.5 h-3.5" />
            <span>VHDL Design & Vivado Simulation</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
            VHDL Source Code & Testbench
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Written in VHDL-93 using IEEE libraries (<code className="text-indigo-300">std_logic_1164</code> and <code className="text-indigo-300">numeric_std</code>). 
            Compiled and simulated successfully in Xilinx Vivado 2018.3.
          </p>
        </div>
      </div>

      {/* Code Viewer Container */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
          <div>
            <h3 className="text-xl font-bold text-white flex items-center space-x-2">
              <Code className="w-5 h-5 text-indigo-400" />
              <span>Project Source Files</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Select a file below to review its VHDL architecture and copy code.
            </p>
          </div>

          {/* File Switcher Tabs */}
          <div className="flex items-center space-x-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
            {[
              { id: 'decoder' as const, label: 'decoder_4x16.vhd' },
              { id: 'circuit' as const, label: 'switching_circuit.vhd' },
              { id: 'tb' as const, label: 'tb_switching_circuit.vhd' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFile(f.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-all ${
                  activeFile === f.id
                    ? 'bg-indigo-600 text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Active File Details */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
          <div className="bg-slate-900/90 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-white flex items-center space-x-2">
                <FileCode className="w-4 h-4 text-indigo-400" />
                <span>{vhdlFiles[activeFile].name}</span>
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">{vhdlFiles[activeFile].desc}</p>
            </div>
            <button
              onClick={() => handleCopy(vhdlFiles[activeFile].code, vhdlFiles[activeFile].name)}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/30 text-indigo-300 text-xs font-medium transition-colors"
            >
              {copiedFile === vhdlFiles[activeFile].name ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>

          <div className="p-6 overflow-x-auto max-h-[500px] scrollbar-thin scrollbar-thumb-slate-700">
            <pre className="text-xs font-mono text-slate-300 leading-relaxed">
              <code>{vhdlFiles[activeFile].code}</code>
            </pre>
          </div>
        </div>
      </div>

      {/* Vivado Simulation Flow Guide */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center space-x-2">
          <Monitor className="w-5 h-5 text-purple-400" />
          <span>Vivado 2018.3 Simulation & Schematic Flow</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest block mb-2">Step 1: Project Setup</span>
            <p className="text-xs text-slate-300 leading-relaxed">
              Start Vivado 2018.3, create a new RTL project, and add <code className="text-indigo-300">decoder_4x16.vhd</code> and <code className="text-indigo-300">switching_circuit.vhd</code> as design sources, and <code className="text-indigo-300">tb_switching_circuit.vhd</code> as simulation source.
            </p>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
            <span className="text-xs font-bold text-purple-400 uppercase tracking-widest block mb-2">Step 2: Behavioral Simulation</span>
            <p className="text-xs text-slate-300 leading-relaxed">
              Click <strong className="text-white">Run Simulation</strong> &gt; <strong className="text-white">Run Behavioral Simulation</strong>. Enter <code className="text-purple-300">160 ns</code> in the run time box and click Run. Use Zoom Fit to inspect all 16 input combinations.
            </p>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-5">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest block mb-2">Step 3: RTL Schematic</span>
            <p className="text-xs text-slate-300 leading-relaxed">
              Under RTL Analysis in Flow Navigator, click <strong className="text-white">Open Elaborated Design</strong>. Inspect the 4×16 decoder block U1 and the chain of 2-input OR gates generating output F.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
