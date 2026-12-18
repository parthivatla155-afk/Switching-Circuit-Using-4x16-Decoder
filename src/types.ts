export type TabType = 'simulator' | 'truthtable' | 'vhdl' | 'hardware' | 'report' | 'viva';

export interface VivaQuestion {
  id: number;
  category: 'Basics' | 'Decoder' | 'VHDL & Simulation' | 'Hardware Realization' | 'Calculations';
  question: string;
  answer: string;
  tip?: string;
}

export const VIVA_QUESTIONS: VivaQuestion[] = [
  {
    id: 1,
    category: 'Basics',
    question: 'What is a combinational circuit? Give examples.',
    answer: 'A combinational circuit is a logic circuit whose output depends solely on the present combination of input variables at any given time, without any memory or feedback loops. Examples include adders, subtractors, multiplexers, demultiplexers, encoders, and decoders.',
    tip: 'Emphasize that unlike sequential circuits, combinational circuits have no memory or clock.'
  },
  {
    id: 2,
    category: 'Basics',
    question: 'How are the input numbers N1 and N2 represented from the 4 inputs A, B, C, D?',
    answer: 'The four inputs A, B, C, D are treated as two 2-bit unsigned binary numbers. A and B represent N1 (with A as MSB: N1 = 2A + B), and C and D represent N2 (with C as MSB: N2 = 2C + D). Each number ranges from 0 to 3, giving 16 total input combinations.',
    tip: 'Mention that MSB stands for Most Significant Bit.'
  },
  {
    id: 3,
    category: 'Decoder',
    question: 'What is a 4×16 decoder and how does it work?',
    answer: 'A 4×16 decoder has 4 input lines and 16 output lines (m0 through m15). For any given 4-bit binary input combination, exactly one corresponding output line goes HIGH (active) while all other 15 lines remain LOW. When an enable input is high, it decodes the minterms directly.',
    tip: 'Explain that a decoder generates all 16 minterms of 4 variables.'
  },
  {
    id: 4,
    category: 'Decoder',
    question: 'Why did you use a 4×16 decoder instead of simplifying with a Karnaugh map?',
    answer: 'While a K-map provides a minimized sum-of-products expression, using a 4×16 decoder allows us to map the truth table directly onto the circuit without any Boolean simplification. If the condition on the product changes (e.g., N1 × N2 ≤ 3), only the OR gate connections need to be updated while the decoder remains unchanged.',
    tip: 'Highlight modularity and ease of design modification.'
  },
  {
    id: 5,
    category: 'Calculations',
    question: 'For which input combinations is output F equal to 1?',
    answer: 'Output F is equal to 1 when the product N1 × N2 ≤ 2. This occurs for minterms 0, 1, 2, 3, 4, 5, 6, 8, 9, and 12 (total 10 combinations). For the remaining 6 combinations (7, 10, 11, 13, 14, 15), the product is greater than 2, so F = 0.',
    tip: 'Note that N1=0 or N2=0 always yields a product of 0, which is ≤ 2.'
  },
  {
    id: 6,
    category: 'VHDL & Simulation',
    question: 'What VHDL coding style is used for the decoder and the top-level circuit?',
    answer: 'The decoder entity (decoder_4x16.vhd) is written in dataflow style using a selected signal assignment (with-select) to set the 16-bit output. The top-level entity (switching_circuit.vhd) is written in structural style, instantiating the decoder and connecting its outputs to an OR gate.',
    tip: 'Be ready to explain dataflow vs structural vs behavioral VHDL styles.'
  },
  {
    id: 7,
    category: 'VHDL & Simulation',
    question: 'How does the testbench (tb_switching_circuit.vhd) verify the design?',
    answer: 'The testbench generates all 16 input combinations by toggling inputs A, B, C, and D like a 4-bit binary counter (D toggles every 10ns, A every 80ns) over 160ns. It calculates the expected product using integer multiplication and asserts a pass signal that stays high as long as F equals expected.',
    tip: 'Mention that the pass signal staying high confirms 100% agreement.'
  },
  {
    id: 8,
    category: 'Hardware Realization',
    question: 'What ICs are used if this circuit is implemented on a physical breadboard?',
    answer: 'On a breadboard, we use: (1) 74LS154 (a 4-to-16 line decoder with active-low outputs), (2) 74LS30 (an 8-input positive-NAND gate), and (3) 74LS04 (a hex inverter).',
    tip: 'Explain why active-low outputs change the gate requirements.'
  },
  {
    id: 9,
    category: 'Hardware Realization',
    question: 'Why does the hardware implementation use a NAND gate instead of an OR gate?',
    answer: 'Commercial decoder ICs like the 74LS154 have active-low outputs (selected minterm goes LOW to 0). Since F is 0 only for 6 minterms (7, 10, 11, 13, 14, 15), F is the AND of those six output pins. By De Morgan\'s Law, combining those six active-low zero-minterms through an 8-input NAND gate (74LS30) followed by an inverter (74LS04) is much more efficient than building a 10-input OR gate.',
    tip: 'This is a classic brilliant question in digital logic design labs!'
  },
  {
    id: 10,
    category: 'VHDL & Simulation',
    question: 'What tool was used for compilation and simulation in this project?',
    answer: 'The VHDL source code and testbench were compiled and simulated in Xilinx Vivado 2018.3, utilizing behavioural simulation waveforms and Open Elaborated Design for RTL schematics.',
    tip: 'Mention UG900 / UG937 Vivado documentation guidelines.'
  },
  {
    id: 11,
    category: 'Decoder',
    question: 'What is the role of the enable input in a decoder IC?',
    answer: 'The enable input controls the operation of the decoder. When enable is active (e.g., HIGH in our VHDL model), the decoder functions normally. When disabled, all decoder outputs are forced to 0 regardless of the select inputs, which is also useful for cascading multiple decoders to build larger decoders.',
    tip: 'Explain cascading decoders using enable pins.'
  },
  {
    id: 12,
    category: 'Decoder',
    question: 'How would you modify the circuit if the condition changed from N1 × N2 ≤ 2 to N1 × N2 ≤ 3?',
    answer: 'Because of the modular decoder architecture, the 4×16 decoder remains completely unchanged. We only need to update the OR gate connections to include the new minterms where the product equals 3 (minterms m7 and m13).',
    tip: 'Emphasize the primary advantage of decoder-based ROM/combinational design.'
  },
  {
    id: 13,
    category: 'VHDL & Simulation',
    question: 'What is the difference between dataflow, structural, and behavioral modeling in VHDL?',
    answer: 'Dataflow modeling uses concurrent signal assignments (like with-select or when-else) to describe how data flows between signals. Structural modeling uses component instantiation and port maps to wire lower-level blocks together (like schematic entry in text form). Behavioral modeling uses sequential statements (process, if-then, case) inside a process block.',
    tip: 'Give examples: decoder uses dataflow, top-level circuit uses structural.'
  },
  {
    id: 14,
    category: 'VHDL & Simulation',
    question: 'Why are IEEE packages std_logic_1164 and numeric_std included in the VHDL code?',
    answer: 'std_logic_1164 defines the standard multi-value logic types (like STD_LOGIC and STD_LOGIC_VECTOR) necessary for hardware modeling. numeric_std provides arithmetic functions and type conversions (such as unsigned and to_integer) used extensively in the testbench for expected product calculations.',
    tip: 'Avoid obsolete packages like std_logic_arith.'
  },
  {
    id: 15,
    category: 'Basics',
    question: 'What is propagation delay in combinational logic circuits?',
    answer: 'Propagation delay is the time elapsed between the application of an input change and the resulting stable change at the output of a logic circuit, caused by charging/discharging capacitances and gate switching times.',
    tip: 'Mention that decoders have gate delays which accumulate through the OR gate chain.'
  },
  {
    id: 16,
    category: 'Decoder',
    question: 'How can this decoder-based method be scaled for two 3-bit or 4-bit numbers?',
    answer: 'For two 3-bit numbers, the input requires 6 bits (6×64 decoder), and for two 4-bit numbers, 8 bits (8×256 decoder). Since single large decoder ICs may not exist, they are built by cascading smaller decoders (e.g., 4×16 decoders) using their enable inputs.',
    tip: 'Refer to Chapter 7 (Future Enhancements).'
  },
  {
    id: 17,
    category: 'Hardware Realization',
    question: 'What is an XDC file, and why is it needed when deploying to an FPGA like Basys 3?',
    answer: 'An XDC (Xilinx Design Constraints) file maps the abstract VHDL entity ports (A, B, C, D, F) to the physical pins on the FPGA board (such as specific slide switches and LED pins on the Basys 3 board).',
    tip: 'Pin assignment is crucial for physical hardware implementation.'
  },
  {
    id: 18,
    category: 'Hardware Realization',
    question: 'Explain De Morgan\'s Laws and how they apply to the active-low NAND realization in Appendix A.',
    answer: 'De Morgan\'s Law states that $\\overline{X + Y} = \\bar{X} \\cdot \\bar{Y}$ and $\\overline{X \\cdot Y} = \\bar{X} + \\bar{Y}$. In our hardware implementation, since the 74LS154 decoder outputs are active-low, combining the 6 zero-minterm outputs ($m_7, m_{10}, m_{11}, m_{13}, m_{14}, m_{15}$) through a 74LS30 NAND gate effectively performs the required logic inversion and ANDing.',
    tip: 'Demonstrates deep understanding of TTL logic optimization.'
  },
  {
    id: 19,
    category: 'VHDL & Simulation',
    question: 'Can a testbench file (tb_switching_circuit.vhd) be synthesized into physical hardware?',
    answer: 'No. Testbenches are written solely for simulation and verification purposes. They contain non-synthesizable constructs (like `after` delays without hardware equivalents, self-checking assertions, and lack of entity ports) and are ignored during FPGA synthesis.',
    tip: 'A classic fundamental viva question on simulation vs synthesis.'
  },
  {
    id: 20,
    category: 'VHDL & Simulation',
    question: 'How do you interpret the RTL schematic generated by Vivado for this switching circuit?',
    answer: 'The RTL schematic displays block U1 (the 4×16 decoder) with inputs A, B, C, D connected to select lines. The ten active minterm outputs feed into an OR gate. Because standard FPGAs or synthesis tools build multi-input gates hierarchically, Vivado draws the 10-input OR gate as a chain of nine 2-input LUTs or OR gates.',
    tip: 'Reference Chapter 5.3 and Figure 5.2 of the report.'
  }
];


export interface TruthTableRow {
  id: number;
  A: number;
  B: number;
  C: number;
  D: number;
  N1: number;
  N2: number;
  product: number;
  F: number;
  minterm: string;
  isShaded: boolean;
}

export const TRUTH_TABLE_DATA: TruthTableRow[] = [
  { id: 0, A: 0, B: 0, C: 0, D: 0, N1: 0, N2: 0, product: 0, F: 1, minterm: 'm0', isShaded: true },
  { id: 1, A: 0, B: 0, C: 0, D: 1, N1: 0, N2: 1, product: 0, F: 1, minterm: 'm1', isShaded: true },
  { id: 2, A: 0, B: 0, C: 1, D: 0, N1: 0, N2: 2, product: 0, F: 1, minterm: 'm2', isShaded: true },
  { id: 3, A: 0, B: 0, C: 1, D: 1, N1: 0, N2: 3, product: 0, F: 1, minterm: 'm3', isShaded: true },
  { id: 4, A: 0, B: 1, C: 0, D: 0, N1: 1, N2: 0, product: 0, F: 1, minterm: 'm4', isShaded: true },
  { id: 5, A: 0, B: 1, C: 0, D: 1, N1: 1, N2: 1, product: 1, F: 1, minterm: 'm5', isShaded: true },
  { id: 6, A: 0, B: 1, C: 1, D: 0, N1: 1, N2: 2, product: 2, F: 1, minterm: 'm6', isShaded: true },
  { id: 7, A: 0, B: 1, C: 1, D: 1, N1: 1, N2: 3, product: 3, F: 0, minterm: 'm7', isShaded: false },
  { id: 8, A: 1, B: 0, C: 0, D: 0, N1: 2, N2: 0, product: 0, F: 1, minterm: 'm8', isShaded: true },
  { id: 9, A: 1, B: 0, C: 0, D: 1, N1: 2, N2: 1, product: 2, F: 1, minterm: 'm9', isShaded: true },
  { id: 10, A: 1, B: 0, C: 1, D: 0, N1: 2, N2: 2, product: 4, F: 0, minterm: 'm10', isShaded: false },
  { id: 11, A: 1, B: 0, C: 1, D: 1, N1: 2, N2: 3, product: 6, F: 0, minterm: 'm11', isShaded: false },
  { id: 12, A: 1, B: 1, C: 0, D: 0, N1: 3, N2: 0, product: 0, F: 1, minterm: 'm12', isShaded: true },
  { id: 13, A: 1, B: 1, C: 0, D: 1, N1: 3, N2: 1, product: 3, F: 0, minterm: 'm13', isShaded: false },
  { id: 14, A: 1, B: 1, C: 1, D: 0, N1: 3, N2: 2, product: 6, F: 0, minterm: 'm14', isShaded: false },
  { id: 15, A: 1, B: 1, C: 1, D: 1, N1: 3, N2: 3, product: 9, F: 0, minterm: 'm15', isShaded: false },
];

export const KMAP_DATA = [
  // AB \ CD: 00, 01, 11, 10
  { ab: '00', abDec: 0, values: { '00': 1, '01': 1, '11': 1, '10': 1 } },
  { ab: '01', abDec: 1, values: { '00': 1, '01': 1, '11': 0, '10': 1 } },
  { ab: '11', abDec: 3, values: { '00': 1, '01': 0, '11': 0, '10': 0 } },
  { ab: '10', abDec: 2, values: { '00': 1, '01': 1, '11': 0, '10': 0 } },
];
