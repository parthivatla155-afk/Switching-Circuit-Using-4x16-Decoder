import React, { useState } from 'react';
import { TabType } from './types';
import { Navbar } from './components/Navbar';
import { SimulatorTab } from './components/SimulatorTab';
import { TruthTableTab } from './components/TruthTableTab';
import { VhdCodeTab } from './components/VhdCodeTab';
import { HardwareTab } from './components/HardwareTab';
import { ReportTab } from './components/ReportTab';
import { VivaTab } from './components/VivaTab';

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>('simulator');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      <Navbar currentTab={currentTab} onTabChange={setCurrentTab} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {currentTab === 'simulator' && <SimulatorTab />}
        {currentTab === 'truthtable' && <TruthTableTab />}
        {currentTab === 'vhdl' && <VhdCodeTab />}
        {currentTab === 'hardware' && <HardwareTab />}
        {currentTab === 'report' && <ReportTab />}
        {currentTab === 'viva' && <VivaTab />}
      </main>

      <footer className="bg-slate-900/60 border-t border-slate-800/80 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500 space-y-1">
          <p>
            Switching Circuit Using 4×16 Decoder ($N_1 \times N_2 \le 2$) • Digital Logic Design Project (EET1211)
          </p>
          <p>
            Institute of Technical Education and Research (ITER), Siksha 'O' Anusandhan Deemed to be University, Bhubaneswar
          </p>
        </div>
      </footer>
    </div>
  );
}
