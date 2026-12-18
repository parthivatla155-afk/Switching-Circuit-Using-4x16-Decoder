import React, { useState } from 'react';
import { BookOpen, FileText, ChevronRight, Search, ExternalLink } from 'lucide-react';

export const ReportTab: React.FC = () => {
  const [activeChapter, setActiveChapter] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const chapters = [
    {
      no: 1,
      title: 'Introduction',
      content: `A switching circuit is a combinational circuit, which means its output depends only on the present values of its inputs and not on any earlier state. The output for every input combination can be written in a truth table and the circuit is then made from logic gates or from a larger block such as a decoder or a multiplexer. In this project we have designed a switching circuit with four inputs A, B, C and D and one output F.

Combinational circuits such as adders, multiplexers, comparators and decoders are used in almost every digital system. They have no memory, so the output changes as soon as the inputs change. With four inputs there are only 16 combinations, so the circuit used in this project can be tested completely.

The four inputs are treated as two 2-bit binary numbers. A and B give the number N1, with A as the more significant bit, and C and D give the number N2, with C as the more significant bit. The output F has to be 1 only when the product N1 × N2 is less than or equal to 2.

A decoder with n inputs makes exactly one of its 2^n output lines active for each input combination. A 4×16 decoder therefore gives all sixteen minterms of four variables, and any function of four variables can be built by OR-ing the decoder outputs that belong to the minterms of that function. This is the method used here.`
    },
    {
      no: 2,
      title: 'Problem Statement',
      content: `A switching circuit has four inputs A, B, C and D and one output F. A and B represent the first and second bits of a binary number N1, and C and D represent the first and second bits of a binary number N2. The output is to be 1 only if the product N1 × N2 is less than or equal to 2. A VHDL model of this circuit has to be written with a test bench, using a 4×16 decoder.

Here the first bit is the most significant bit, so N1 = 2A + B and N2 = 2C + D. Each number can have a value from 0 to 3, which gives 4 × 4 = 16 input combinations in all.

Constraints & Requirements:
• The circuit has four single-bit inputs (A, B, C, D) and one single-bit output (F).
• N1 and N2 are unsigned 2-bit numbers, so each lies between 0 and 3. A and C are the MSBs.
• F must be 1 for every combination with N1 × N2 ≤ 2 (including a product of 0).
• The circuit must be built around a 4×16 decoder with other gates used only to combine decoder outputs.
• The circuit is purely combinational (no clock, register or memory element).
• The model must be written in VHDL and come with a test bench covering all 16 input combinations.`
    },
    {
      no: 3,
      title: 'Methodology',
      content: `3.1 Finding the Minterms
Since N1 and N2 can each be 0, 1, 2 or 3, the product of the two can be written in a 4 × 4 table. The input ABCD, read as one 4-bit number, has the decimal value 4 × N1 + N2. The cells with product ≤ 2 correspond to minterms 0, 1, 2, 3 (N1 = 0), 4, 5, 6 (N1 = 1), 8, 9 (N1 = 2) and 12 (N1 = 3).
The function is written as:
F(A, B, C, D) = Σ m(0, 1, 2, 3, 4, 5, 6, 8, 9, 12)

3.2 Use of the Decoder
With its enable input held at 1, a 4×16 decoder makes line m_i high when the input equals i and keeps all other lines low. F is the OR of m0, m1, m2, m3, m4, m5, m6, m8, m9 and m12. The other six lines are left unconnected.

3.3 K-map Cross-Check
Grouping ones on the K-map gives:
F = A'B' + C'D' + A'C'D + A'CD' + B'C'D`
    },
    {
      no: 4,
      title: 'Implementation',
      content: `The VHDL design consists of three files using IEEE packages std_logic_1164 and numeric_std (VHDL-93):
1. decoder_4x16.vhd: A 4×16 decoder with an enable input, written in dataflow style using with-select.
2. switching_circuit.vhd: The top-level structural entity connecting A, B, C, D to the decoder and OR-ing required minterms.
3. tb_switching_circuit.vhd: Dataflow testbench where A, B, C, D toggle like a 4-bit counter (D every 10 ns, A every 80 ns) completing all 16 combinations in 160 ns.`
    },
    {
      no: 5,
      title: 'Results and Interpretation',
      content: `All 16 input combinations were applied to the circuit. The output F is high for input values 0 to 6, 8, 9 and 12, and low for 7, 10, 11, 13, 14 and 15. 
Eight of the ten F=1 cases involve either N1 = 0 or N2 = 0 (product = 0). The other two non-zero cases are N1 × N2 = 1 (input 5) and N1 × N2 = 2 (inputs 6 and 9).
The testbench pass signal remained high throughout the 160 ns simulation, confirming 100% agreement between the structural decoder circuit and expected integer multiplication.`
    },
    {
      no: 6,
      title: 'Conclusion',
      content: `A switching circuit giving F = 1 only when N1 × N2 ≤ 2 was designed and modeled in VHDL using a 4×16 decoder and an OR gate. The minterms were successfully mapped directly from the truth table without Boolean simplification. The simulation verified correct logic across all 16 input states. The same circuit can be realized in hardware with a 74LS154 decoder and standard TTL gates.`
    },
    {
      no: 7,
      title: 'Future Enhancement',
      content: `• Hardware testing on Basys 3 FPGA with slide switches and LEDs.
• Extension to longer numbers (3-bit or 4-bit) using bigger decoders built from cascading smaller decoders.
• Generic design using VHDL generics for bit-width and product limits.
• Breadboard realization using 74LS154, 74LS30 and 74LS04 ICs.`
    },
    {
      no: 8,
      title: 'References',
      content: `[1] M. M. Mano and M. D. Ciletti, Digital Design, 6th ed. Pearson, 2018.
[2] C. H. Roth Jr. and L. K. John, Digital Systems Design Using VHDL, 3rd ed. Cengage Learning, 2017.
[3] S. Brown and Z. Vranesic, Fundamentals of Digital Logic with VHDL Design, 3rd ed. McGraw-Hill, 2009.
[4] R. P. Jain, Modern Digital Electronics, 4th ed. Tata McGraw-Hill, 2010.
[5] J. Bhasker, A VHDL Primer, 3rd ed. Prentice Hall, 1999.`
    },
    {
      no: 9,
      title: 'Appendices',
      content: `A.1 Justification of the architecture: A 4×16 decoder produces all sixteen minterms, enabling direct truth table mapping without simplification.
A.2 ICs for hardware realization: 74LS154 (4-to-16 active-low decoder), 74LS30 (8-input NAND gate), and 74LS04 (hex inverter). By leveraging active-low outputs, the six zero-minterms (7, 10, 11, 13, 14, 15) are combined via a single 8-input NAND gate followed by an inverter.`
    }
  ];

  const filteredChapters = chapters.filter(c => 
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-900/40 via-indigo-900/30 to-slate-900/60 border border-amber-500/20 rounded-2xl p-6 sm:p-8 shadow-xl backdrop-blur-sm">
        <div className="max-w-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-4">
              <BookOpen className="w-3.5 h-3.5" />
              <span>External Project Report Reader</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
              Digital Logic Design (EET1211) Report
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Complete documentation submitted to Siksha 'O' Anusandhan Deemed to be University, Bhubaneswar.
            </p>
          </div>

          <a
            href="/public/assets/aistudio/DLD_Project_Report_Subham_bf34b05e.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs shadow-lg shadow-indigo-600/30 transition-all self-start"
          >
            <FileText className="w-4 h-4" />
            <span>Open Original PDF</span>
            <ExternalLink className="w-3.5 h-3.5 ml-1" />
          </a>
        </div>
      </div>

      {/* Chapters Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Chapter List Sidebar */}
        <div className="lg:col-span-1 space-y-3">
          <div className="relative mb-4">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search report..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 w-full"
            />
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-2 space-y-1 shadow-lg">
            {chapters.map((ch) => {
              const isActive = activeChapter === ch.no;
              return (
                <button
                  key={ch.no}
                  onClick={() => setActiveChapter(ch.no)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all text-left ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                  }`}
                >
                  <span className="truncate">
                    {ch.no}. {ch.title}
                  </span>
                  <ChevronRight className={`w-3.5 h-3.5 shrink-0 ml-2 ${isActive ? 'text-white' : 'text-slate-600'}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Chapter Content View */}
        <div className="lg:col-span-3">
          {chapters
            .filter((c) => c.no === activeChapter)
            .map((ch) => (
              <div key={ch.no} className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div className="flex items-center space-x-3">
                    <span className="w-8 h-8 rounded-lg bg-indigo-600/20 border border-indigo-500/30 text-indigo-300 font-bold flex items-center justify-center text-sm font-mono">
                      {ch.no}
                    </span>
                    <h3 className="text-xl font-bold text-white">{ch.title}</h3>
                  </div>
                  <span className="text-xs text-slate-500 font-mono">Chapter {ch.no} of 9</span>
                </div>

                <div className="prose prose-invert max-w-none text-slate-300 text-sm sm:text-base leading-relaxed whitespace-pre-line font-sans">
                  {ch.content}
                </div>

                <div className="pt-6 border-t border-slate-800 flex items-center justify-between">
                  <button
                    onClick={() => setActiveChapter(Math.max(1, activeChapter - 1))}
                    disabled={activeChapter === 1}
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    Previous Chapter
                  </button>
                  <button
                    onClick={() => setActiveChapter(Math.min(9, activeChapter + 1))}
                    disabled={activeChapter === 9}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    Next Chapter
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};
