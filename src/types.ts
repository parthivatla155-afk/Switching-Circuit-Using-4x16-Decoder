export type TabType = 'simulator' | 'truthtable' | 'vhdl' | 'hardware' | 'report';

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
