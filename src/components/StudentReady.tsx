/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { WordList, StudentProfile } from '../types';
import { ROBOT_READY_MASCOT } from '../data';

interface StudentReadyProps {
  selectedStudent: StudentProfile;
  assignedList: WordList;
  onStartPractice: () => void;
}

export default function StudentReady({
  selectedStudent,
  assignedList,
  onStartPractice
}: StudentReadyProps) {
  return (
    <div className="w-full max-w-md mx-auto p-6 animate-fade-in select-none pb-24 text-center">
      
      {/* 1. Animated Mascot & Speech Bubble */}
      <div className="relative w-full aspect-square max-w-[280px] mx-auto mt-6 mb-4">
        {/* Float animating robot image */}
        <img 
          src={ROBOT_READY_MASCOT} 
          alt="Bouncing SpellingRobot Mascot" 
          className="w-full h-full object-contain"
          style={{ animation: 'float 3s ease-in-out infinite' }}
        />

        {/* Speech Bubble overlay */}
        <div className="absolute -top-4 -right-1 md:-right-4 bg-white p-4.5 rounded-[1.5rem] shadow-xl border-2 border-[#eff4ff] transform rotate-3 max-w-[12rem] text-left">
          <p className="text-base font-black text-[#0058be] leading-snug">
            Beep boop!<br />Ready to spell?
          </p>
          {/* speaking pointer trail */}
          <div className="absolute -bottom-2 left-6 w-4 h-4 bg-white border-b-2 border-r-2 border-[#eff4ff] transform rotate-45" />
        </div>
      </div>

      {/* 2. Primary Assigned homework test paper card */}
      <div className="bg-white rounded-[2rem] p-8 border-2 border-slate-50 shadow-[0_8px_0_0_#d3e4fe] flex flex-col items-center gap-6 text-center">
        
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-widest font-black text-slate-500 bg-[#e5eeff] rounded-full px-5 py-1.5 inline-block">
            Assigned Lesson
          </span>
          <h2 className="text-3xl font-black text-[#0b1c30] pt-1">
            {assignedList.title}
          </h2>
          <p className="text-sm font-bold text-slate-400 mt-1">
            {assignedList.words.length} vocabulary words to master!
          </p>
        </div>

        {/* Big Squishy blue start action */}
        <button
          onClick={onStartPractice}
          className="w-full max-w-[210px] py-4 bg-[#0058be] hover:bg-[#2170e4] hover:scale-[1.01] text-white rounded-full font-bold text-lg shadow-[0_4px_0_0_#004395] active:shadow-none active:translate-y-1 flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <span>Start Now</span>
          <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>play_circle</span>
        </button>
      </div>

      {/* 3. Kids stats Bento overview row */}
      <div className="grid grid-cols-2 gap-4 mt-10 text-left">
        {/* Block A: Points achieved */}
        <div className="bg-[#ffdf9f] text-[#6f5100] p-4.5 rounded-2xl flex flex-col gap-3 shadow-sm border border-[#f9bd22]/15">
          <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
          <div className="space-y-0.5">
            <h4 className="text-2xl font-black leading-tight">250</h4>
            <span className="text-xs font-bold uppercase tracking-wider opacity-95">Points Today</span>
          </div>
        </div>

        {/* Block B: Streak days */}
        <div className="bg-[#b3f6d7] text-[#005236] p-4.5 rounded-2xl flex flex-col gap-3 shadow-sm border border-emerald-400/10">
          <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
          <div className="space-y-0.5">
            <h4 className="text-2xl font-black leading-tight">3 Days</h4>
            <span className="text-xs font-bold uppercase tracking-wider opacity-95">Daily Streak</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
}
