/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { ROBOT_CELEBRATE_LOGO } from '../data';

interface LevelCompleteProps {
  score: number;
  totalWords: number;
  accuracy: number;
  timeSpentString: string;
  onNextLevel: () => void;
  onViewResults: () => void;
}

export default function LevelComplete({
  score,
  totalWords,
  accuracy,
  timeSpentString,
  onNextLevel,
  onViewResults
}: LevelCompleteProps) {
  const [animatedAccuracy, setAnimatedAccuracy] = useState<number>(0);

  // Score count-up ticker animation
  useEffect(() => {
    let count = 0;
    const interval = setInterval(() => {
      if (count < accuracy) {
        count += 2;
        if (count >= accuracy) {
          setAnimatedAccuracy(accuracy);
          clearInterval(interval);
        } else {
          setAnimatedAccuracy(count);
        }
      } else {
        setAnimatedAccuracy(accuracy);
        clearInterval(interval);
      }
    }, 15);
    return () => clearInterval(interval);
  }, [accuracy]);

  return (
    <div className="w-full max-w-lg mx-auto p-6 animate-fade-in select-none pb-24 text-center">
      
      {/* Celebration background containers */}
      <div className="relative flex flex-col items-center">
        {/* Confetti geometric blurs in absolute styles */}
        <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
          <div className="absolute top-10 left-10 w-4 h-4 rounded-full bg-amber-400 opacity-60 animate-ping"></div>
          <div className="absolute top-40 right-10 w-5 h-5 bg-[#0058be] opacity-40 rotate-[15deg] rounded-sm animate-bounce" style={{ animationDelay: '0.4s' }}></div>
          <div className="absolute bottom-10 left-20 w-5 h-5 rounded-full bg-emerald-500 opacity-40 animate-pulse"></div>
        </div>

        {/* Celebrating Mascot layout */}
        <div className="w-44 h-44 mb-6">
          <img 
            src={ROBOT_CELEBRATE_LOGO} 
            alt="Celebrating robot character" 
            className="w-full h-full object-contain"
            style={{ animation: 'float-up 2.8s ease-in-out infinite' }}
          />
        </div>

        {/* Score greetings */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-[#0058be] mb-1">
          Great job!
        </h2>
        <p className="text-base text-slate-500 font-bold mb-8">
          You spelled <span className="text-[#0058be] font-black">{score}</span> out of <span className="font-extrabold text-[#0b1c30]">{totalWords}</span> check words correctly!
        </p>

        {/* Tactile Star rating component delay animations */}
        <div className="flex gap-4 items-center justify-center mb-10 select-none">
          <div className="star-1 animate-scale-up" style={{ animationDelay: '0.1s' }}>
            <span className="material-symbols-outlined text-[54px] text-amber-400" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
          </div>
          <div className="star-2 animate-scale-up transform scale-125" style={{ animationDelay: '0.3s' }}>
            <span className="material-symbols-outlined text-[72px] text-amber-500" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
          </div>
          <div className="star-3 animate-scale-up" style={{ animationDelay: '0.5s' }}>
            <span className="material-symbols-outlined text-[54px] text-amber-400" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
          </div>
        </div>

        {/* Stats Bento Box indicators */}
        <div className="grid grid-cols-2 gap-4 w-full mb-10 text-left">
          {/* Card A: Accuracy gauge */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
            <span className="text-[10px] tracking-wider uppercase font-black text-slate-400 block mb-1">ACCURACY</span>
            <span className="text-3xl font-extrabold text-[#0058be]">{animatedAccuracy}%</span>
            <div className="h-1.5 w-full bg-slate-100 rounded-full mt-2 overflow-hidden">
              <div 
                className="h-full bg-[#0058be] rounded-full transition-all duration-500" 
                style={{ width: `${accuracy}%` }}
              />
            </div>
          </div>

          {/* Card B: Time spent gauge */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
            <span className="text-[10px] tracking-wider uppercase font-black text-slate-400 block mb-1">TIME SPENT</span>
            <span className="text-3xl font-extrabold text-emerald-600">{timeSpentString}</span>
            <div className="h-1.5 w-full bg-slate-100 rounded-full mt-2 overflow-hidden">
              <div 
                className="h-full bg-emerald-500 rounded-full" 
                style={{ width: '70%' }}
              />
            </div>
          </div>
        </div>

        {/* Navigation Action controls */}
        <div className="flex flex-col gap-4 w-full max-w-xs">
          <button
            onClick={onNextLevel}
            className="w-full py-4 bg-[#0058be] hover:bg-[#2170e4] active:translate-y-1 text-white font-bold text-lg rounded-full shadow-[0_4px_0_0_#004395] active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined font-semibold">play_arrow</span>
            <span>Next Level</span>
          </button>
          
          <button
            onClick={onViewResults}
            className="w-full py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-base rounded-full cursor-pointer transition-colors"
          >
            View Full Results
          </button>
        </div>

      </div>

      <style>{`
        @keyframes float-up {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
      `}</style>
    </div>
  );
}
