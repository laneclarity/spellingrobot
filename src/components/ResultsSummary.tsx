/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TestSession } from '../types';
import { speakWord } from '../utils/speech';

interface ResultsSummaryProps {
  session: TestSession;
  onNavigateHome: () => void;
  onRestartPractice?: () => void;
}

export default function ResultsSummary({
  session,
  onNavigateHome,
  onRestartPractice
}: ResultsSummaryProps) {
  
  const handleShareCertificate = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto p-6 animate-fade-in select-none pb-24 text-left font-sans">
      
      {/* Upper navigation header info */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-black text-[#0b1c30]">{session.studentName}'s Results</h2>
          <p className="text-sm font-semibold text-slate-400 mt-1">Completed on {session.date}</p>
        </div>
        <button
          onClick={onNavigateHome}
          className="px-4 py-2 text-xs font-bold text-[#0058be] bg-[#eff4ff] hover:bg-[#dce9ff] rounded-full cursor-pointer transition-colors"
        >
          Exit Results
        </button>
      </div>

      {/* 1. Large total score trophy banner */}
      <section className="mb-6 bg-[#0058be] text-white p-6 rounded-[2rem] flex items-center justify-between shadow-md relative overflow-hidden">
        
        {/* Trophy symbol absolutely positioned */}
        <div className="absolute right-[-10px] top-1/2 -translate-y-1/2 opacity-20 pointer-events-none select-none">
          <span className="material-symbols-outlined text-[130px]" style={{ fontVariationSettings: "'FILL' 1" }}>emoji_events</span>
        </div>

        <div className="relative z-10 space-y-4">
          <div>
            <span className="text-[10px] tracking-wider uppercase font-black opacity-80 block mb-0.5">Total Score</span>
            <div className="flex items-baseline gap-1">
              <span className="text-5xl font-black">{session.score}</span>
              <span className="text-xl opacity-75">/ {session.totalWords}</span>
            </div>
          </div>

          <div className="bg-white/15 px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 border border-white/10">
            <span className="material-symbols-outlined text-sm font-bold animate-pulse" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
            <span className="text-xs font-black">Awesome job, {session.studentName}!</span>
          </div>
        </div>
      </section>

      {/* 2. Short Stats Grid */}
      <section className="grid grid-cols-2 gap-4 mb-8 select-none">
        {/* Time Card */}
        <div className="bg-[#eff4ff] p-4.5 rounded-2xl flex flex-col gap-2 shadow-soft text-left border border-[#e5eeff]">
          <span className="material-symbols-outlined text-emerald-600" style={{ fontVariationSettings: "'FILL' 1" }}>speed</span>
          <div>
            <span className="text-[10px] tracking-wider uppercase font-black text-slate-400 block mb-0.5">TIME</span>
            <span className="text-2xl font-black text-[#0b1c30] font-mono">{session.timeSpent}</span>
          </div>
        </div>

        {/* Streak card */}
        <div className="bg-[#eff4ff] p-4.5 rounded-2xl flex flex-col gap-2 shadow-soft text-left border border-[#e5eeff]">
          <span className="material-symbols-outlined text-amber-500" style={{ fontVariationSettings: "'FILL' 1" }}>trending_up</span>
          <div>
            <span className="text-[10px] tracking-wider uppercase font-black text-slate-400 block mb-0.5">STREAK</span>
            <span className="text-2xl font-black text-[#0b1c30] font-mono">{session.streak} Days</span>
          </div>
        </div>
      </section>

      {/* 3. Detailed Word Breakdown list */}
      <section className="space-y-4">
        <div className="flex justify-between items-end mb-2">
          <h3 className="text-xs tracking-wider uppercase font-black text-slate-500">Word Breakdown</h3>
          <span className="text-xs font-bold text-[#0058be] bg-[#eff4ff] px-3 py-1 rounded-full">{session.attempts.length} words checked</span>
        </div>

        <div className="space-y-3">
          {session.attempts.map((attempt, index) => {
            return (
              <div
                key={index}
                className={`p-4 bg-white rounded-2xl shadow-soft border-b-4 border border-solid flex items-center justify-between text-left ${
                  attempt.isCorrect 
                    ? 'border-b-emerald-500 border-slate-100' 
                    : 'border-b-amber-500 border-slate-100'
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  {attempt.isCorrect ? (
                    <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-xl font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-xl font-bold" style={{ fontVariationSettings: "'FILL' 1" }}>help</span>
                    </div>
                  )}

                  <div className="min-w-0 truncate">
                    {attempt.isCorrect ? (
                      <div>
                        <p className="font-extrabold text-[#0b1c30] text-lg leading-tight truncate">{attempt.word}</p>
                        <p className="text-[10px] font-black text-emerald-600 tracking-wider uppercase mt-0.5">Correct</p>
                      </div>
                    ) : (
                      <div>
                        {/* incorrect misspelled printed crossed-out */}
                        <p className="font-bold text-slate-400 text-base leading-tight truncate line-through decoration-rose-500/80">
                          {attempt.userTyped}
                        </p>
                        {/* correct suggestion next line */}
                        <p className="font-extrabold text-[#0b1c30] text-lg leading-tight truncate mt-0.5 border-l-2 border-amber-400 pl-1.5 focus:outline-none">
                          {attempt.correctWord}
                        </p>
                        <p className="text-[10px] font-black text-amber-600 tracking-wider uppercase mt-0.5">Galaxy Help Tip</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Speaker play option feedback */}
                <button
                  type="button"
                  onClick={() => speakWord(attempt.correctWord)}
                  className="w-10 h-10 rounded-full bg-slate-50 hover:bg-[#eff4ff] hover:text-[#0058be] text-slate-400 flex items-center justify-center cursor-pointer transition-colors shrink-0"
                  title="Spoken repeat word"
                >
                  <span className="material-symbols-outlined text-lg">volume_up</span>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Action downloads */}
      <div className="pt-8 space-y-3">
        <button
          onClick={handleShareCertificate}
          className="w-full py-4 bg-[#0058be] hover:bg-[#2170e4] text-white font-bold text-lg rounded-full shadow-[0_4px_0_0_#004395] active:shadow-none active:translate-y-1 transition-all cursor-pointer flex items-center justify-center gap-2.5"
        >
          <span className="material-symbols-outlined font-black">print</span>
          <span>Print Spell Certificate</span>
        </button>

        {onRestartPractice && (
          <button
            onClick={onRestartPractice}
            className="w-full py-4 text-[#0058be] hover:bg-slate-50 font-bold text-sm bg-transparent rounded-full text-center cursor-pointer border border-[#eff4ff] transition-colors"
          >
            Restart test session
          </button>
        )}
      </div>

    </div>
  );
}
