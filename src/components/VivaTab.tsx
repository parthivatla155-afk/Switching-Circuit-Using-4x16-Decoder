import React, { useState } from 'react';
import { VIVA_QUESTIONS, VivaQuestion } from '../types';
import { HelpCircle, Search, ChevronDown, ChevronUp, Lightbulb, Award, CheckCircle2 } from 'lucide-react';

export const VivaTab: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [expandedIds, setExpandedIds] = useState<number[]>([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]); // default all expanded or toggleable

  const categories = ['All', 'Basics', 'Decoder', 'VHDL & Simulation', 'Hardware Realization', 'Calculations'];

  const filteredQuestions = VIVA_QUESTIONS.filter((q) => {
    if (selectedCategory !== 'All' && q.category !== selectedCategory) return false;
    if (searchTerm) {
      const query = searchTerm.toLowerCase();
      return q.question.toLowerCase().includes(query) || q.answer.toLowerCase().includes(query);
    }
    return true;
  });

  const toggleExpand = (id: number) => {
    setExpandedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const expandAll = () => setExpandedIds(VIVA_QUESTIONS.map(q => q.id));
  const collapseAll = () => setExpandedIds([]);

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-900/40 via-purple-900/30 to-slate-900/60 border border-pink-500/20 rounded-2xl p-6 sm:p-8 shadow-xl backdrop-blur-sm">
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pink-500/15 border border-pink-500/30 text-pink-300 text-xs font-semibold mb-4">
            <Award className="w-3.5 h-3.5" />
            <span>Viva Voce Preparation Guide</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
            Expected External Viva Questions & Answers
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Master these high-yield conceptual and technical questions commonly asked by external examiners during your Digital Logic Design (EET1211) viva exam.
          </p>
        </div>
      </div>

      {/* Controls: Filter & Search */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow'
                    : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search & Expand toggles */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search viva questions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 w-52"
              />
            </div>
            <button
              onClick={expandedIds.length === VIVA_QUESTIONS.length ? collapseAll : expandAll}
              className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-300 hover:bg-slate-800 transition-colors whitespace-nowrap"
            >
              {expandedIds.length === VIVA_QUESTIONS.length ? 'Collapse All' : 'Expand All'}
            </button>
          </div>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {filteredQuestions.length === 0 ? (
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-12 text-center">
            <HelpCircle className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-400 text-sm">No viva questions match your search criteria.</p>
          </div>
        ) : (
          filteredQuestions.map((q) => {
            const isExpanded = expandedIds.includes(q.id);
            return (
              <div
                key={q.id}
                className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-lg transition-all hover:border-indigo-500/40"
              >
                <button
                  onClick={() => toggleExpand(q.id)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left focus:outline-none bg-slate-900/40 hover:bg-slate-800/40 transition-colors"
                >
                  <div className="flex items-start space-x-4 pr-4">
                    <span className="w-7 h-7 rounded-lg bg-indigo-600/20 border border-indigo-500/30 text-indigo-300 font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {q.id}
                    </span>
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 text-[10px] font-semibold uppercase tracking-wider mb-1.5">
                        {q.category}
                      </span>
                      <h3 className="text-base sm:text-lg font-semibold text-white">
                        {q.question}
                      </h3>
                    </div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 shrink-0">
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-6 pb-6 pt-2 border-t border-slate-800/80 bg-slate-950/40 space-y-4">
                    <div className="pl-11">
                      <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                        {q.answer}
                      </p>

                      {q.tip && (
                        <div className="mt-4 bg-indigo-950/40 border border-indigo-500/30 rounded-xl p-4 flex items-start space-x-3">
                          <Lightbulb className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                          <div>
                            <span className="text-xs font-bold text-indigo-300 uppercase tracking-wide block mb-1">
                              Examiner Tip & Key Takeaway
                            </span>
                            <p className="text-xs text-slate-300 leading-relaxed">
                              {q.tip}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
